"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const { atomicWriteFile } = require("./handoff-io.cjs");
const digest = bytes => createHash("sha256").update(bytes).digest("hex");

// Only follow the user-selected output root. Generated paths below it must
// remain ordinary files/directories, including during obsolete-file cleanup.
function outputPath(root, name) {
  const parts = name.split("/");
  if (parts.some(part => !part || part === "." || part === ".." || part.includes("\\")))
    throw Error("Invalid generated path: " + name);
  let current = root;
  for (const part of parts) {
    current = path.join(current, part);
    if (fs.lstatSync(current, { throwIfNoEntry: false })?.isSymbolicLink())
      throw Error("Generated path is a symbolic link: " + current);
  }
  return current;
}

function reconcile(output, files, optional, checking, allowedNames, readLegacy) {
  const journal = outputPath(output, ".palette-studio-files.json");
  let history;
  const lastRecord = fs.existsSync(journal) ? fs.readFileSync(journal, "utf8") : null;
  if (lastRecord !== null) {
    const stored = JSON.parse(lastRecord);
    if (stored.version !== 1 || !stored.files || typeof stored.files !== "object" || Array.isArray(stored.files))
      throw Error("Invalid handoff file inventory");
    history = new Map(Object.entries(stored.files));
    for (const [name, hashes] of history) {
      if (!allowedNames.has(name) || !Array.isArray(hashes) || !hashes.length ||
          hashes.some(hash => typeof hash !== "string" || !/^[0-9a-f]{64}$/.test(hash)))
        throw Error("Invalid handoff file inventory entry: " + name);
    }
  } else {
    history = new Map([...readLegacy()].map(([name, bytes]) => [name, [digest(bytes)]]));
  }
  const removals = [];
  for (const [name, expected] of history) {
    if (files.has(name)) continue;
    const target = outputPath(output, name);
    if (!fs.existsSync(target)) continue;
    if (checking) throw Error("Unexpected generated output: " + target);
    const actual = fs.readFileSync(target);
    if (!expected.includes(digest(actual)))
      throw Error("Conflicting file at a retired output path; move or review it before regenerating: " + target);
    removals.push(target);
  }

  const changes = [];
  for (const [name, bytes] of files) {
    const target = outputPath(output, name);
    if (fs.existsSync(target) && fs.readFileSync(target).equals(bytes)) continue;
    if (checking) throw Error("Generated output drift (missing or changed): " + target);
    changes.push([target, bytes]);
  }
  // Validate everything before touching the previous handoff. Only unlink
  // individual verified outputs; directories may also contain project assets.
  const complete = new Map(history);
  for (const [name, bytes] of optional) {
    const hash = digest(bytes);
    const previous = history.get(name) || [];
    if (checking && lastRecord !== null && !previous.includes(hash))
      throw Error("Generated output inventory drift: " + name);
    history.set(name, [...new Set([...previous, hash])]);
    complete.set(name, [hash]);
  }
  if (checking) return;
  const serialize = entries => JSON.stringify({
    version: 1, files: Object.fromEntries([...entries].sort(([a], [b]) => a.localeCompare(b))),
  }, null, 2) + "\n";
  // During a partial publication, either the old or new bytes can still be
  // on disk. Retain both digests until all renames have succeeded.
  const pending = serialize(history);
  if (lastRecord !== pending) atomicWriteFile(journal, pending);
  for (const target of removals) fs.unlinkSync(target);
  for (const [target, bytes] of changes) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    atomicWriteFile(target, bytes);
  }
  const finished = serialize(complete);
  if (finished !== pending) atomicWriteFile(journal, finished);
}

module.exports = { reconcile, outputPath, digest };
