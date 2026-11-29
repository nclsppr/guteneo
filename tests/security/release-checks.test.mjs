import assert from "node:assert/strict";
import test from "node:test";
import { fullValidationJobs } from "../../scripts/ci/validation-proof.mjs";
import {
  requireMainRun,
  requireSuccessfulJobs,
} from "../../scripts/ci/release-checks.mjs";

const sourceCommit = "a".repeat(40);
const context = {
  repository: "nclsppr/guteneo",
  repositoryId: 123,
  runId: 456,
  runAttempt: 2,
  sourceCommit,
};
const repository = { id: context.repositoryId, full_name: context.repository };
const run = {
  id: context.runId,
  run_attempt: context.runAttempt,
  repository,
  head_repository: repository,
  head_sha: sourceCommit,
  head_branch: "main",
  event: "push",
  name: "Guteneo checks",
  path: ".github/workflows/ci.yml",
  status: "completed",
  conclusion: "success",
};
const jobs = fullValidationJobs.map((name, index) => ({
  id: index + 1,
  run_id: run.id,
  name,
  status: "completed",
  conclusion: "success",
}));

test("only the successful exact same-repository main push CI is trusted", () => {
  requireMainRun(run, context);
  for (const fields of [
    { event: "pull_request" },
    { head_branch: "feature" },
    { conclusion: "failure" },
    { status: "in_progress" },
    { name: "Different workflow" },
    { path: ".github/workflows/other.yml" },
    { head_sha: "b".repeat(40) },
    { run_attempt: 1 },
    { repository: { ...repository, id: 999 } },
    { head_repository: { ...repository, id: 999 } },
  ])
    assert.throws(
      () => requireMainRun({ ...run, ...fields }, context),
      /SUCCESSFUL_MAIN_RUN_REQUIRED/,
    );
});

test("required successful aggregate checks and every other job remain mandatory", () => {
  requireSuccessfulJobs(jobs, run.id);
  for (const conclusion of ["failure", "cancelled", "skipped", null])
    assert.throws(
      () =>
        requireSuccessfulJobs(
          [...jobs, { ...jobs[0], id: 99, name: "browser", conclusion }],
          run.id,
        ),
      /ALL_MAIN_JOBS_MUST_SUCCEED/,
    );
  assert.throws(
    () =>
      requireSuccessfulJobs(
        jobs.filter(({ name }) => name !== "verify"),
        run.id,
      ),
    /ALL_MAIN_JOBS_MUST_SUCCEED/,
  );
  assert.throws(
    () => requireSuccessfulJobs([...jobs, jobs[0]], run.id),
    /ALL_MAIN_JOBS_MUST_SUCCEED/,
  );
  assert.throws(
    () =>
      requireSuccessfulJobs(
        jobs.map((job) => ({ ...job, run_id: 999 })),
        run.id,
      ),
    /ALL_MAIN_JOBS_MUST_SUCCEED/,
  );
});

test("full release qualification requires every canonical job exactly once", () => {
  assert.equal(jobs.length, 24);
  assert.equal(requireSuccessfulJobs(jobs, run.id), "full");
  assert.equal(requireSuccessfulJobs([...jobs].reverse(), run.id), "full");
  for (const omitted of fullValidationJobs)
    assert.throws(
      () =>
        requireSuccessfulJobs(
          jobs.filter((job) => job.name !== omitted),
          run.id,
        ),
      /ALL_MAIN_JOBS_MUST_SUCCEED/,
      omitted,
    );
  for (const invalid of [
    jobs.filter((job) => ["scanner", "verify"].includes(job.name)),
    [...jobs, { ...jobs[0], id: 99, name: "foreign" }],
    jobs.map((job, index) => (index === 0 ? { ...job, name: "foreign" } : job)),
    jobs.map((job, index) =>
      index === 0 ? { ...job, name: jobs[1].name } : job,
    ),
  ])
    assert.throws(
      () => requireSuccessfulJobs(invalid, run.id),
      /ALL_MAIN_JOBS_MUST_SUCCEED/,
    );
});

test("application release accepts only the canonical successful reused-proof gate shape", () => {
  const required = new Set([
    "qualification",
    "dependencies",
    "scanner",
    "verify",
  ]);
  const names = [
    ...required,
    "pdf-validator",
    "checks",
    "vitest",
    "security",
    "build",
    "browser",
    "distribution-e2e",
    "engineering",
  ];
  const jobs = names.map((name, index) => ({
    id: index + 1,
    run_id: run.id,
    name,
    status: "completed",
    conclusion: required.has(name) ? "success" : "skipped",
  }));
  assert.equal(requireSuccessfulJobs(jobs, run.id), "reused");
  const expanded = fullValidationJobs.map((name, index) => ({
    id: index + 1,
    run_id: run.id,
    name,
    status: "completed",
    conclusion: required.has(name) ? "success" : "skipped",
  }));
  assert.equal(requireSuccessfulJobs(expanded, run.id), "reused");
  for (const name of required) {
    assert.throws(() =>
      requireSuccessfulJobs(
        jobs.map((job) =>
          job.name === name ? { ...job, conclusion: "skipped" } : job,
        ),
        run.id,
      ),
    );
  }
  for (const conclusion of ["failure", "cancelled", "timed_out", null])
    assert.throws(() =>
      requireSuccessfulJobs(
        jobs.map((job) =>
          job.name === "browser" ? { ...job, conclusion } : job,
        ),
        run.id,
      ),
    );
  assert.throws(() => requireSuccessfulJobs(jobs.slice(1), run.id));
  assert.throws(() =>
    requireSuccessfulJobs(
      [...jobs, { ...jobs[0], id: 99, name: "foreign" }],
      run.id,
    ),
  );
});
