import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fullValidationJobs } from "../../scripts/ci/validation-proof.mjs";
import { migrationPlan } from "../../scripts/migrate-remote.mjs";
import {
  applicationReleaseContext,
  createD1Client,
  manualContext,
  migrateReviewedSchema,
  qualifyManualRelease,
  requireLedger,
  requireReviewedPlan,
  requireSchema,
  requireSchemaReceipt,
} from "../../scripts/ci/manual-application-release.mjs";

const context = {
  repository: "nclsppr/guteneo",
  repositoryId: 123,
  runId: 456,
  runAttempt: 2,
  sourceCommit: "a".repeat(40),
};
const repository = { id: context.repositoryId, full_name: context.repository };
const run = {
  id: context.runId,
  run_attempt: context.runAttempt,
  repository,
  head_repository: repository,
  head_sha: context.sourceCommit,
  head_branch: "main",
  event: "push",
  name: "Guteneo checks",
  path: ".github/workflows/ci.yml",
  status: "completed",
  conclusion: "success",
};
const jobs = fullValidationJobs.map((name, index) => ({
  id: index + 1,
  run_id: context.runId,
  name,
  status: "completed",
  conclusion: "success",
}));
function github(changes = {}) {
  let reads = 0;
  let refReads = 0;
  return async (path) => {
    if (path === "git/ref/heads/main")
      return {
        object: { sha: changes.mainRefs?.[refReads++] ?? context.sourceCommit },
      };
    if (path === `actions/runs/${context.runId}`)
      return changes.runs?.[reads++] ?? changes.run ?? run;
    if (path.includes("/jobs?"))
      return {
        total_count: (changes.jobs ?? jobs).length,
        jobs: changes.jobs ?? jobs,
      };
    throw new Error("Unexpected fixture read");
  };
}
test("application release accepts only exact current main canonical complete successful CI", async () => {
  const proof = await qualifyManualRelease(context, github());
  assert.equal(proof.validationMode, "full");
  for (const change of [
    { mainRefs: ["b".repeat(40)] },
    { mainRefs: [context.sourceCommit, "b".repeat(40)] },
    { run: { ...run, event: "pull_request" } },
    { run: { ...run, run_attempt: 1 } },
    { jobs: jobs.slice(1) },
    {
      jobs: jobs.map((job) =>
        job.name === "verify" ? { ...job, conclusion: "failure" } : job,
      ),
    },
    { runs: [run, { ...run, status: "in_progress" }] },
    { runs: [run, { ...run, run_attempt: run.run_attempt + 1 }] },
  ])
    await assert.rejects(qualifyManualRelease(context, github(change)));
});
const releaseEnv = {
  GITHUB_ACTIONS: "true",
  GITHUB_EVENT_NAME: "workflow_dispatch",
  GITHUB_REF: "refs/heads/main",
  GITHUB_REPOSITORY: context.repository,
  GITHUB_REPOSITORY_ID: "123",
  GITHUB_SHA: context.sourceCommit,
  GH_TOKEN: "fixture",
  MANUAL_RELEASE_EVIDENCE_DIR: "/tmp/evidence",
};
test("manual input cannot select a foreign workflow event, checkout or injected numeric id", () => {
  const env = releaseEnv;
  const event = {
    inputs: {
      source_commit: context.sourceCommit,
      ci_run_id: "456",
      ci_run_attempt: "2",
    },
  };
  assert.deepEqual(manualContext(env, event), context);
  assert.deepEqual(applicationReleaseContext(env, event), context);
  for (const changes of [
    { GITHUB_EVENT_NAME: "pull_request" },
    { GITHUB_EVENT_NAME: "workflow_run" },
    { GITHUB_REF: "refs/heads/feature" },
    { GITHUB_SHA: "b".repeat(40) },
  ])
    assert.throws(() => manualContext({ ...env, ...changes }, event));
  for (const value of ["456;echo secret", "0456", "1e3", "9007199254740992"])
    assert.throws(() =>
      manualContext(env, { inputs: { ...event.inputs, ci_run_id: value } }),
    );
});

test("automatic publication qualifies the triggering main push and its full or reused gate inventory", async () => {
  const env = {
    ...releaseEnv,
    GITHUB_EVENT_NAME: "workflow_run",
    GITHUB_SHA: "b".repeat(40),
  };
  const event = { action: "completed", repository, workflow_run: run };
  const selected = applicationReleaseContext(env, event);
  assert.deepEqual(selected, context);
  assert.equal(
    (await qualifyManualRelease(selected, github())).validationMode,
    "full",
  );
  const reusedJobs = jobs.map((job) =>
    ["dependencies", "qualification", "scanner", "verify"].includes(job.name)
      ? job
      : { ...job, conclusion: "skipped" },
  );
  assert.equal(
    (await qualifyManualRelease(selected, github({ jobs: reusedJobs })))
      .validationMode,
    "reused",
  );
  await assert.rejects(
    qualifyManualRelease(
      selected,
      github({ run: { ...run, head_sha: env.GITHUB_SHA } }),
    ),
  );
});

test("automatic publication rejects untrusted or incomplete upstream events before requesting credentials", () => {
  const env = { ...releaseEnv, GITHUB_EVENT_NAME: "workflow_run" };
  const event = { action: "completed", repository, workflow_run: run };
  for (const changes of [
    { GITHUB_ACTIONS: "false" },
    { GITHUB_EVENT_NAME: "pull_request_target" },
    { GITHUB_REPOSITORY: "unrelated/guteneo" },
    { GITHUB_REPOSITORY_ID: "234" },
    { GITHUB_REF: "refs/heads/other" },
  ])
    assert.throws(() =>
      applicationReleaseContext({ ...env, ...changes }, event),
    );
  assert.throws(() =>
    applicationReleaseContext(env, { ...event, action: "requested" }),
  );
  assert.throws(() =>
    applicationReleaseContext(env, {
      ...event,
      repository: { ...repository, full_name: "unrelated/guteneo" },
    }),
  );
  for (const changes of [
    { event: "pull_request" },
    { repository: { ...repository, id: 789 } },
    { head_repository: { ...repository, id: 789 } },
    { head_branch: "feature" },
    { head_sha: "invalid" },
    { name: "Other checks" },
    { path: ".github/workflows/other.yml" },
    { status: "in_progress" },
    { conclusion: "cancelled" },
    { id: "456" },
    { run_attempt: 0 },
  ])
    assert.throws(() =>
      applicationReleaseContext(env, {
        ...event,
        workflow_run: { ...run, ...changes },
      }),
    );
});

const plan = await migrationPlan();
// Give each ledger prefix its own synthetic object set. A final schema alone
// cannot establish which revisions of a replaced view exist partway through.
const schema = Object.fromEntries(
  plan.slice(79).map((_, offset) => [
    80 + offset,
    [
      {
        type: "table",
        name: "audit_log",
        sql: "CREATE TABLE audit_log(id TEXT)",
      },
      {
        type: "view",
        name: "dispatch_price",
        sql: `CREATE VIEW dispatch_price AS SELECT ${offset}`,
      },
    ],
  ]),
);
function d1Fixture({
  applied = 80,
  drift = false,
  quick = "ok",
  failIntegrityAfterWrite = false,
  foreignKeys = [],
  loseResponse = false,
} = {}) {
  const calls = [];
  let count = applied;
  const request = async (operation, batch) => {
    calls.push({ operation, batch });
    if (operation === "bookmark") return "00000001-00000002-bookmark";
    if (batch.at(-1)?.sql.startsWith("INSERT INTO d1_migrations(")) {
      assert.deepEqual(batch, plan[count].batch);
      count++;
      if (loseResponse) throw new Error("MANUAL_RELEASE_D1_RESPONSE_UNKNOWN");
      return batch.map(() => ({ success: true, results: [] }));
    }
    return batch.map(({ sql }) => ({
      success: true,
      results: sql.startsWith("SELECT name FROM d1_migrations")
        ? plan.slice(0, count).map(({ name }) => ({ name }))
        : sql.startsWith("SELECT type,name,sql")
          ? schema[count].map((row) =>
              drift && row.name === "audit_log"
                ? { ...row, sql: "CREATE TABLE audit_log(id INTEGER)" }
                : row,
            )
          : sql === "PRAGMA foreign_keys"
            ? [{ foreign_keys: 1 }]
            : sql === "PRAGMA ignore_check_constraints"
              ? [{ ignore_check_constraints: 0 }]
              : sql === "PRAGMA quick_check"
                ? [
                    {
                      quick_check:
                        failIntegrityAfterWrite && count > applied
                          ? "corrupt"
                          : quick,
                    },
                  ]
                : sql === "PRAGMA foreign_key_check"
                  ? foreignKeys
                  : assert.fail("Unexpected SQL"),
    }));
  };
  return { request, calls, count: () => count };
}
test("source boundary permits exactly the reviewed migrations and exact ledger prefix", () => {
  requireReviewedPlan(plan);
  assert.equal(
    requireLedger(
      plan.slice(0, 80).map(({ name }) => ({ name })),
      plan,
    ),
    80,
  );
  for (const altered of [
    plan.slice(0, 81),
    [
      ...plan,
      { name: `${String(plan.length + 1).padStart(4, "0")}_unreviewed.sql` },
    ],
    plan.map((entry, index) =>
      index === 80 ? { ...entry, sourceSha256: "0".repeat(64) } : entry,
    ),
    plan.map((entry, index) =>
      index === 83
        ? {
            ...entry,
            batch: [
              { sql: "DELETE FROM organizations;" },
              ...entry.batch.slice(1),
            ],
          }
        : entry,
    ),
    plan.map((entry, index) =>
      index === 81
        ? {
            ...entry,
            batch: [{ sql: "DELETE FROM pdf_validations;" }, entry.batch[1]],
          }
        : entry,
    ),
  ])
    assert.throws(() => requireReviewedPlan(altered));
  for (const rows of [
    plan.slice(0, 79),
    [...plan.slice(0, 80), plan[81]],
    [...plan, plan[81]],
  ])
    assert.throws(() =>
      requireLedger(
        rows.map(({ name }) => ({ name })),
        plan,
      ),
    );
  assert.throws(
    () =>
      requireSchema(
        [{ type: "table", name: "other", sql: "CREATE TABLE other(id TEXT)" }],
        schema,
        82,
      ),
    /SCHEMA_MISMATCH/,
  );
});
test("schema first applies each missing migration and ledger row in one batch then independently reads integrity", async () => {
  for (const applied of [80, 81, 82, 84, plan.length]) {
    const fixture = d1Fixture({ applied });
    const evidence = [];
    let checks = 0;
    const proof = await migrateReviewedSchema({
      plan,
      expectedSchema: schema,
      request: fixture.request,
      ensureCurrent: async () => {
        checks++;
      },
      record: async (value) => evidence.push(structuredClone(value)),
    });
    assert.equal(proof.status, "schema-verified");
    assert.equal(proof.after.applied, plan.length);
    assert.equal(fixture.count(), plan.length);
    assert.equal(proof.migrations.length, plan.length - applied);
    const writes = fixture.calls.filter(({ batch }) =>
      batch?.at(-1).sql.startsWith("INSERT INTO d1_migrations("),
    );
    assert.equal(writes.length, plan.length - applied);
    assert.deepEqual(proof.preMigrationIntegrity, {
      quickCheck: "ok",
      foreignKeyViolations: 0,
    });
    assert.equal(proof.quickCheck, "ok");
    assert.equal(proof.foreignKeyViolations, 0);
    assert.equal(checks, 2 + plan.length - applied);
    assert.equal(
      evidence[0].preMigrationBookmark,
      "00000001-00000002-bookmark",
    );
    assert.equal(
      evidence.filter((entry) => entry.status === "migration-in-flight").length,
      plan.length - applied,
    );
  }
});
test("unknown mutation outcome stops without retry; schema drift and integrity failure never verify", async () => {
  const fixture = d1Fixture({ loseResponse: true });
  await assert.rejects(
    migrateReviewedSchema({
      plan,
      expectedSchema: schema,
      request: fixture.request,
      ensureCurrent: async () => {},
    }),
    /RESPONSE_UNKNOWN/,
  );
  assert.equal(fixture.count(), 81);
  assert.equal(
    fixture.calls.filter(({ batch }) =>
      batch?.some(({ sql }) => sql.includes("CREATE INDEX")),
    ).length,
    1,
  );
  for (const change of [
    { drift: true },
    { quick: "corrupt" },
    { foreignKeys: [{ table: "audit_log", rowid: 1 }] },
  ]) {
    const failed = d1Fixture(change);
    await assert.rejects(
      migrateReviewedSchema({
        plan,
        expectedSchema: schema,
        request: failed.request,
        ensureCurrent: async () => {},
      }),
    );
    assert.equal(failed.count(), 80);
  }
});
test("post-migration integrity failure retains the attempted work and withholds schema verification", async () => {
  const fixture = d1Fixture({
    applied: plan.length - 1,
    failIntegrityAfterWrite: true,
  });
  const recorded = [];
  await assert.rejects(
    migrateReviewedSchema({
      plan,
      expectedSchema: schema,
      request: fixture.request,
      ensureCurrent: async () => {},
      record: async (entry) => recorded.push(structuredClone(entry)),
    }),
    /GLOBAL_INTEGRITY_REQUIRED/,
  );
  assert.equal(fixture.count(), plan.length);
  assert.deepEqual(
    recorded.at(-1).migrations.map(({ name }) => name),
    [plan.at(-1).name],
  );
  assert.ok(recorded.every(({ status }) => status !== "schema-verified"));
});
test("source advancement before a mutation stops with no schema write", async () => {
  const fixture = d1Fixture();
  let checks = 0;
  await assert.rejects(
    migrateReviewedSchema({
      plan,
      expectedSchema: schema,
      request: fixture.request,
      ensureCurrent: async () => {
        if (++checks === 2) throw new Error("MANUAL_RELEASE_MAIN_ADVANCED");
      },
    }),
    /MAIN_ADVANCED/,
  );
  assert.equal(fixture.count(), 80);
});
test("Cloudflare client fails closed on missing credentials, refusal, malformed response and redirect", async () => {
  assert.throws(() => createD1Client(""), /D1_CREDENTIAL_REQUIRED/);
  for (const response of [
    new Response("private error body", { status: 403 }),
    Response.json({ success: false, errors: [{ message: "private" }] }),
    Response.json({ success: true, result: [] }),
  ])
    await assert.rejects(
      createD1Client("synthetic-token", async (url, options) => {
        assert.match(
          url,
          /^https:\/\/api\.cloudflare\.com\/client\/v4\/accounts\/39ac9fada6cba44d9ecf09d467609e69\/d1\/database\/f86235fa-58c1-404f-a9a6-e2d657315854\//,
        );
        assert.equal(options.redirect, "error");
        return response;
      })("query", [{ sql: "SELECT 1" }]),
      /^Error: MANUAL_RELEASE_D1_(REQUEST_REFUSED|QUERY_FAILED)$/,
    );
});
test("publication consumes only matching successful same-dispatch schema evidence", () => {
  const qualification = {
    workflowRunId: 500,
    workflowRunAttempt: 1,
    version: "1.2.3",
  };
  const evidence = {
    ...context,
    ...qualification,
    status: "schema-verified",
    preMigrationIntegrity: { quickCheck: "ok", foreignKeyViolations: 0 },
    after: { applied: plan.length, schemaSha256: "a".repeat(64) },
    quickCheck: "ok",
    foreignKeyViolations: 0,
  };
  requireSchemaReceipt(evidence, context, qualification);
  for (const change of [
    { status: "migration-in-flight" },
    { sourceCommit: "b".repeat(40) },
    { workflowRunAttempt: 2 },
    { runAttempt: 1 },
    { version: "1.2.2" },
    { after: { applied: 81 } },
    { preMigrationIntegrity: undefined },
    { quickCheck: "resource_limit" },
  ])
    assert.throws(
      () =>
        requireSchemaReceipt(
          { ...evidence, ...change },
          context,
          qualification,
        ),
      /SAME_RUN_SCHEMA_PROOF_REQUIRED/,
    );
});
test("a single read-only publisher gates and serializes D1 and Wrangler for verified main", async () => {
  const workflows = new URL("../../.github/workflows/", import.meta.url);
  const workflow = await readFile(
    new URL("manual-application-release.yml", workflows),
    "utf8",
  );
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(
    workflow,
    /workflow_run:\s+workflows: \[Guteneo checks\]\s+branches: \[main\]\s+types: \[completed\]/,
  );
  assert.match(workflow, /github\.event\.workflow_run\.event == 'push'/);
  assert.match(
    workflow,
    /github\.event\.workflow_run\.conclusion == 'success'/,
  );
  assert.match(
    workflow,
    /group: guteneo-production-application\s+cancel-in-progress: false/,
  );
  assert.doesNotMatch(
    workflow,
    /pull_request_target|contents: write|actions: write|CLOUDFLARE_SCANNER_API_TOKEN|actions\/download-artifact/,
  );
  assert.match(workflow, /ref: main/);
  const schema = workflow.indexOf("manual-application-release.mjs schema");
  const publish = workflow.indexOf("manual-application-release.mjs publish");
  assert.ok(
    schema > workflow.indexOf("manual-application-release.mjs qualify") &&
      publish > schema,
  );
  assert.match(
    workflow.slice(schema, publish),
    /secrets\.CLOUDFLARE_D1_MIGRATION_API_TOKEN/,
  );
  assert.doesNotMatch(
    workflow.slice(schema, publish),
    /secrets\.CLOUDFLARE_APP_RELEASE_API_TOKEN/,
  );
  assert.match(
    workflow.slice(publish),
    /secrets\.CLOUDFLARE_APP_RELEASE_API_TOKEN/,
  );
  assert.doesNotMatch(
    workflow.slice(publish),
    /secrets\.CLOUDFLARE_D1_MIGRATION_API_TOKEN/,
  );
  await assert.rejects(readFile(new URL("dependency-release.yml", workflows)), {
    code: "ENOENT",
  });
});