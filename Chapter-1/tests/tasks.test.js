import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { addTask, completeTask, loadTasks } from "../src/tasks.js";

const TEST_FILE = "./tests/temp-tasks.json";

test("adds and completes a task", async () => {
  await fs.rm(TEST_FILE, { force: true });

  const added = await addTask("Test task", TEST_FILE);
  assert.equal(added.id, 1);
  assert.equal(added.completed, false);

  const completed = await completeTask(1, TEST_FILE);
  assert.equal(completed.completed, true);

  const all = await loadTasks(TEST_FILE);
  assert.equal(all.length, 1);

  await fs.rm(TEST_FILE, { force: true });
});

test("rejects empty title and unknown ID", async () => {
  await fs.rm(TEST_FILE, { force: true });

  await assert.rejects(() => addTask("   ", TEST_FILE), /cannot be empty/);
  await assert.rejects(() => completeTask(99, TEST_FILE), /not found/);

  await fs.rm(TEST_FILE, { force: true });
});
