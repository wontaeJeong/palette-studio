"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { once } = require("node:events");
const { spawn } = require("node:child_process");
const { withOutputLock, atomicWriteFile } = require("./handoff-io.cjs");

function directory(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "palette-handoff-io-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test("a live writer excludes another writer; a killed writer allows a retry", { timeout: 10000 }, async (t) => {
  const dir = directory(t);
  const modulePath = require.resolve("./handoff-io.cjs");
  const worker = spawn(process.execPath, ["-e", `
    const { withOutputLock } = require(process.argv[1]);
    withOutputLock(process.argv[2], () => {
      require("node:fs").writeSync(1, "locked");
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0);
    });
  `, modulePath, dir], { stdio: ["ignore", "pipe", "inherit"] });
  t.after(() => worker.kill("SIGKILL"));
  const exited = once(worker, "exit");
  await Promise.race([
    once(worker.stdout, "data"),
    exited.then(() => { throw Error("Writer exited before acquiring the lock"); }),
  ]);
  let entered = false;
  assert.throws(() => withOutputLock(dir, () => { entered = true; }), /writer|lock/i);
  assert.equal(entered, false);
  worker.kill("SIGKILL");
  await exited;
  assert.equal(withOutputLock(dir, () => "regenerated"), "regenerated");
  assert.deepEqual(fs.readdirSync(dir), []);
});

test("a failed callback releases its lock without touching project files", (t) => {
  const dir = directory(t);
  fs.writeFileSync(path.join(dir, "notes.md"), "mine");
  assert.throws(() => withOutputLock(dir, () => { throw Error("generation failed"); }), /generation failed/);
  withOutputLock(dir, () => assert.equal(fs.readFileSync(path.join(dir, "notes.md"), "utf8"), "mine"));
  assert.deepEqual(fs.readdirSync(dir), ["notes.md"]);
});

test("atomic replacement publishes new bytes and preserves existing readers", (t) => {
  const dir = directory(t);
  const target = path.join(dir, "profile.json");
  fs.writeFileSync(target, "old");
  const original = fs.openSync(target, "r");
  try {
    atomicWriteFile(target, Buffer.from("complete"));
    assert.equal(fs.readFileSync(original, "utf8"), "old");
    assert.equal(fs.readFileSync(target, "utf8"), "complete");
    assert.deepEqual(fs.readdirSync(dir), ["profile.json"]);
  } finally {
    fs.closeSync(original);
  }
  assert.throws(() => atomicWriteFile(target, {}));
  assert.equal(fs.readFileSync(target, "utf8"), "complete");
  assert.deepEqual(fs.readdirSync(dir), ["profile.json"]);
});

test("symbolic links at the output root and destination are left untouched", (t) => {
  const dir = directory(t);
  const rootLink = path.join(dir, "linked");
  const real = path.join(dir, "real");
  fs.mkdirSync(real);
  fs.symlinkSync(real, rootLink, "dir");
  assert.throws(() => withOutputLock(rootLink, () => assert.fail("followed linked output")), /symbolic|directory/i);
  assert.throws(() => atomicWriteFile(path.join(rootLink, "profile.json"), "new"), /symbolic|directory/i);
  const outside = path.join(real, "file");
  fs.writeFileSync(outside, "project");
  const link = path.join(dir, "profile.json");
  fs.symlinkSync(outside, link);
  assert.throws(() => atomicWriteFile(link, "new"), /symbolic|regular/i);
  assert(fs.lstatSync(link).isSymbolicLink());
  assert.equal(fs.readFileSync(outside, "utf8"), "project");
});

test("a retry replaces an interrupted write without leaving temporary exports", { timeout: 10000 }, async (t) => {
  const dir = directory(t);
  const target = path.join(dir, "design-profile.json");
  fs.writeFileSync(target, '{"revision":1}');
  const worker = spawn(process.execPath, ["-e", `
    const fs = require("node:fs");
    const { withOutputLock, atomicWriteFile } = require(process.argv[1]);
    fs.fsyncSync = () => {
      fs.writeSync(1, "staged");
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0);
    };
    withOutputLock(process.argv[2], () => atomicWriteFile(process.argv[3], '{"revision":2}'));
  `, require.resolve("./handoff-io.cjs"), dir, target], { stdio: ["ignore", "pipe", "inherit"] });
  t.after(() => worker.kill("SIGKILL"));
  const exited = once(worker, "exit");
  await Promise.race([once(worker.stdout, "data"), exited.then(() => { throw Error("Writer exited before staging"); })]);
  worker.kill("SIGKILL");
  await exited;
  assert.deepEqual(JSON.parse(fs.readFileSync(target)), { revision: 1 });
  withOutputLock(dir, () => atomicWriteFile(target, '{"revision":2}'));
  assert.deepEqual(JSON.parse(fs.readFileSync(target)), { revision: 2 });
  assert.deepEqual(fs.readdirSync(dir), ["design-profile.json"]);
});
