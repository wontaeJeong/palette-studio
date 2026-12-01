"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { randomUUID } = require("node:crypto");

const claimPrefix = ".palette-studio-writer-";
const temporaryPrefix = ".palette-studio-tmp-";
const ownerPattern = /^(\d+)-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function requireDirectory(dir) {
  if (!fs.lstatSync(dir).isDirectory()) throw Error("Expected a directory, not a symbolic link: " + dir);
}

function isAlive(pid) {
  try { process.kill(pid, 0); }
  catch (error) {
    if (error.code === "ESRCH") return false;
    if (error.code !== "EPERM") throw error;
  }
  return true;
}

function unlinkIfPresent(name) {
  try { fs.unlinkSync(name); }
  catch (error) { if (error.code !== "ENOENT") throw error; }
}

function* ownerFiles(dir, prefix) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.name.startsWith(prefix)) continue;
    const owner = ownerPattern.exec(entry.name.slice(prefix.length));
    if (!owner) continue;
    if (!entry.isFile()) throw Error("Invalid generator bookkeeping file: " + entry.name);
    yield { name: entry.name, pid: Number(owner[1]) };
  }
}

function withOutputLock(output, callback) {
  requireDirectory(output);
  const claim = claimPrefix + process.pid + "-" + randomUUID();
  const claimPath = path.join(output, claim);
  // Publish a unique claim before checking competitors. A writer already in
  // its callback remains visible until it finishes. Recovery can only unlink
  // the dead writer's unique name, never a successor's claim.
  fs.closeSync(fs.openSync(claimPath, "wx", 0o600));
  try {
    for (const { name, pid } of ownerFiles(output, claimPrefix)) {
      if (name === claim) continue;
      if (isAlive(pid)) throw Error("Output has another writer (PID " + pid + "): " + output);
      unlinkIfPresent(path.join(output, name));
    }
    return callback();
  } finally {
    unlinkIfPresent(claimPath);
  }
}

function atomicWriteFile(target, bytes) {
  const dir = path.dirname(target);
  requireDirectory(dir);
  const previous = fs.lstatSync(target, { throwIfNoEntry: false });
  if (previous && !previous.isFile()) throw Error("Expected a regular output file: " + target);
  for (const { name, pid } of ownerFiles(dir, temporaryPrefix)) {
    if (!isAlive(pid)) unlinkIfPresent(path.join(dir, name));
  }
  const temporary = path.join(dir, temporaryPrefix + process.pid + "-" + randomUUID());
  const fd = fs.openSync(temporary, "wx", previous ? previous.mode & 0o777 : 0o666);
  try {
    try {
      fs.writeFileSync(fd, bytes);
      fs.fsyncSync(fd);
    } finally {
      fs.closeSync(fd);
    }
    fs.renameSync(temporary, target);
  } finally {
    unlinkIfPresent(temporary);
  }
}

module.exports = { withOutputLock, atomicWriteFile };
