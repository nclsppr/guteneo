import { fullValidationJobs } from "./validation-proof.mjs";

const repository = "nclsppr/guteneo";
const sha = /^[a-f0-9]{40}$/;
const id = (value) => Number.isSafeInteger(value) && value > 0;
function demand(condition, code) {
  if (!condition) throw new Error(`MANUAL_RELEASE_${code}`);
}

/** A privileged workflow_run never consumes code or artifacts from a PR run. */
export function requireMainRun(run, context) {
  demand(
    context.repository === repository &&
      id(context.repositoryId) &&
      id(context.runId) &&
      id(context.runAttempt) &&
      sha.test(context.sourceCommit ?? "") &&
      run?.id === context.runId &&
      run.run_attempt === context.runAttempt &&
      run.repository?.id === context.repositoryId &&
      run.repository.full_name === repository &&
      run.head_repository?.id === context.repositoryId &&
      run.head_repository.full_name === repository &&
      run.head_sha === context.sourceCommit &&
      run.head_branch === "main" &&
      run.event === "push" &&
      run.name === "Guteneo checks" &&
      run.path === ".github/workflows/ci.yml" &&
      run.status === "completed" &&
      run.conclusion === "success",
    "SUCCESSFUL_MAIN_RUN_REQUIRED",
  );
}

export function requireSuccessfulJobs(jobs, runId) {
  const required = ["qualification", "dependencies", "scanner", "verify"];
  const collapsed = [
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
  const exactReuse = (names) =>
    jobs.length === names.length &&
    new Set(jobs.map((job) => job.name)).size === names.length &&
    jobs.every(
      (job) =>
        names.includes(job.name) &&
        job.conclusion ===
          (required.includes(job.name) ? "success" : "skipped"),
    );
  const exactFull = () =>
    jobs.length === fullValidationJobs.length &&
    new Set(jobs.map((job) => job.name)).size === fullValidationJobs.length &&
    jobs.every(
      (job) =>
        fullValidationJobs.includes(job.name) && job.conclusion === "success",
    );
  demand(
    Array.isArray(jobs) &&
      jobs.length > 0 &&
      new Set(jobs.map((job) => job.id)).size === jobs.length &&
      jobs.every(
        (job) =>
          id(job.id) && job.run_id === runId && job.status === "completed",
      ) &&
      ["verify", "scanner"].every(
        (name) => jobs.filter((job) => job.name === name).length === 1,
      ) &&
      (exactFull() || exactReuse(collapsed) || exactReuse(fullValidationJobs)),
    "ALL_MAIN_JOBS_MUST_SUCCEED",
  );
  // The canonical same-main workflow's required verify gate independently checks
  // the sealed full proof; arbitrary skipped/failed or foreign jobs stay closed.
  return exactFull() ? "full" : "reused";
}
