import type { EngineeringRecord } from "@/types";

// Sourced from each repository's README and docs. Keep claims traceable to the repo.
export const caseStudies: Readonly<Record<string, EngineeringRecord>> = {
  shipshape: {
    plainWords:
      "An AI can write a whole app, but a lot of what it writes does not run. Shipshape builds and starts every generated app inside a locked-down box, gives itself three tries to fix any error, and keeps the last working version if it cannot.",
    problem:
      "Generated code is only useful if it actually runs. Shipshape treats execution as the source of truth: a project counts as working only after it passes validation, compilation, and startup in an isolated sandbox, and a failed build must never leave the project in a broken state.",
    decisions: [
      {
        title: "Bounded self-repair",
        decision:
          "Failed build checks feed a repair loop capped at three attempts. Every attempt is logged as a run event, and the project falls back to the last known-good version.",
        evidence: "src/modules/repair/repair-loop.ts",
      },
      {
        title: "Race-free publishing",
        decision:
          "A version is published in one transaction that marks the run completed only if it is not already in a terminal state. If a cancel wins the race, zero rows update and nothing is published.",
        evidence: "publishVersionIfActive in src/lib/db/prisma-adapter.ts",
      },
      {
        title: "Cancellation and crash recovery across instances",
        decision:
          "Cancels are written to the database, and the instance running the job polls the row and aborts in-flight model calls. Any reader that finds a run older than the stale threshold marks it RUN_TIMEOUT, so a dead instance cannot wedge a project.",
        evidence: "src/server/jobs/orchestrator.ts, run-lifecycle.ts",
      },
      {
        title: "Sandbox and path safety",
        decision:
          "The Docker sandbox drops capabilities, caps memory, CPU, and PIDs, runs as non-root, and binds only to localhost. Generated file paths are rejected on traversal, absolute paths, null bytes, and sensitive names, and credential-shaped strings are scrubbed from exports.",
        evidence: "src/modules/sandbox/, src/server/security/safe-paths.ts",
      },
    ],
    harness: "Agent skills are committed with the repository: a frontend design skill under .claude/skills and Clerk integration skills under .agents/skills, with the Clerk skills pinned by hash in skills-lock.json.",
    verification:
      "CI runs on every PR: lint, typecheck, unit tests, migrations applied to a fresh Postgres with a schema-drift check and database integration tests, the production build, and a Docker image build that checks a misconfigured container exits. A weekly job runs the full Docker and Playwright end-to-end slice.",
    operations: "Liveness (/api/health) and readiness (/api/ready, with a database check and timeout) probes, JSON logs with secret redaction, and fail-fast environment validation that exits a misconfigured instance. Stale runs from a crashed instance are reaped automatically, and CI builds the Docker image and checks that a misconfigured container exits while a configured one passes its health check.",
    limits: [
      "The preview iframe shares the app origin. It is safe today because previews come from Shipshape's own escaped renderer, but arbitrary generated JavaScript would need a dedicated preview origin.",
      "The active-run check is not atomic, so two generate requests in the same instant can both start (bounded by the rate limit). A partial unique index is the planned fix.",
      "There is no global script CSP yet; a nonce-based policy is planned, starting in report-only mode.",
    ],
  },
  fellow: {
    plainWords:
      "When several people use the same board, their changes can collide or get lost. Fellow makes an out-of-date save fail loudly instead of overwriting, keeps cards in a stable order, and makes sure every live update still arrives even if a server crashes.",
    problem:
      "A multi-tenant task board has to stay correct when several people edit at once, when live updates must reach every app instance without losing events, and when tenant boundaries have to hold for realtime delivery as well as for reads.",
    decisions: [
      {
        title: "Live updates that survive crashes",
        decision:
          "Every mutation writes its audit entry and an outbox event in the same transaction. A relay worker publishes them through pg_notify to a per-instance SSE broker, using FOR UPDATE SKIP LOCKED, exponential backoff, and dead-lettering. Clients replay missed events from Last-Event-ID.",
        evidence: "tests/realtime/ and a 2-replica docker compose stack",
      },
      {
        title: "Two people editing the same task",
        decision:
          "Each task carries a version and updates are compare-and-swap, so a stale write gets 409 Conflict instead of silently overwriting.",
        evidence: "tests/concurrency/concurrency.test.ts",
      },
      {
        title: "Two people dropping cards into the same slot",
        decision:
          "A per-column row lock, server-derived neighbours, and fractional indexing with automatic rebalancing.",
        evidence: "tests/concurrency/ordering.test.ts (fails if the lock is removed)",
      },
      {
        title: "Tenant isolation, including realtime",
        decision:
          "One central policy module, and a single canReceive() shared by live delivery and replay. Foreign resources return 404 rather than 403 so existence is not leaked.",
        evidence: "tests/security/tenant-isolation.test.ts",
      },
    ],
    verification:
      "Tests run against a real Postgres, not mocks. The concurrency and relay tests are mutation-checked: removing the column lock or SKIP LOCKED makes them fail. CI also applies migrations twice to prove they are idempotent.",
    operations: "Configuration is validated with Zod at boot, and in production an invalid config exits the process instead of serving 500s. Migrations run in order under a Postgres advisory lock, and editing an applied migration is detected by checksum and refused. Health has separate liveness and readiness endpoints (readiness reports database latency, bus state, outbox backlog, and dead letters), every response carries an x-request-id, the worker shuts down gracefully on SIGTERM, and delivered events are pruned after the 7-day replay window.",
    limits: [
      "Postgres is the message bus. That is fine up to thousands of events per second; beyond that the bus module would be swapped for Redis Streams or NATS.",
      "Stateless JWT sessions cannot be revoked before they expire (7 days). A token_version check or short-lived access tokens would fix it.",
      "Fixed-window rate limits allow a burst of up to twice the limit at window edges.",
      "End-to-end browser tests for the drag-and-drop flow are not written yet.",
      "Replay orders events by an insert-time sequence number, so an event that commits after a higher-numbered one can be missed by a client that reconnects in that window. Replaying from a small margin and de-duplicating by event id would close it.",
    ],
  },
  latch: {
    plainWords:
      "A backend with nothing hidden behind a framework: every database question is written by hand, and a request has to pass several independent checks, so one mistake does not expose anyone's data.",
    problem:
      "Show how a backend looks when SQL is not hidden behind an ORM, with authentication, authorization, and tenant isolation enforced in layers so that no single check is the only thing standing between a request and the data.",
    decisions: [
      {
        title: "No ORM",
        decision:
          "Every query is parameterized. Dynamic identifiers such as sort columns go through an allow-list, and injection tests assert this against real payloads.",
        evidence: "pg.Pool with positional parameters; injection tests",
      },
      {
        title: "Row-level security as a backstop, not the primary check",
        decision:
          "Policies apply to the runtime role, and every read and write carries the user's identity in a transaction-scoped setting. A superuser or BYPASSRLS connection would silently skip RLS, so the compose stack and the live demo run the API as a NOBYPASSRLS role while migrations use a separate admin role.",
        evidence: "FORCE ROW LEVEL SECURITY; readAs() and the write paths in src/services/task.service.ts; split admin and app database roles; tests/security/row-level-security.test.ts",
      },
      {
        title: "Opaque sessions over JWTs",
        decision:
          "Server-side sessions can be revoked instantly on logout or deactivation, at the cost of one indexed lookup per request. Only the SHA-256 digest is stored, so a database leak yields no usable tokens.",
        evidence: "Argon2id passwords; constant-time dummy verify against account enumeration",
      },
      {
        title: "Lost updates and migrations",
        decision:
          "Updates carry a version and a stale write gets 409. Migrations are a release step, not app startup, so replicas never race. In production the process refuses to boot with insecure cookies, wildcard CORS, or placeholder secrets.",
        evidence: "version column; fail-fast production config",
      },
    ],
    spec: {
      "file": "Latch.md",
      "lines": 1320,
      "guardrails": [
        "Define the security model first, before the features that depend on it.",
        "Every protected endpoint authenticates and authorizes, and every SQL query handles user-controlled values safely.",
        "Use maintained authentication primitives instead of inventing cryptography, and never treat frontend restrictions as security."
      ]
    },
    verification:
      "Tests run against a real PostgreSQL with no database mocks: unit, integration (transactions, constraints, concurrency, SQL injection), security (authn, authz, RLS), and an end-to-end workflow. Statement coverage is about 77%, strongest on the security-critical paths. CI repeats this with a Postgres service container, runs npm audit, and builds the image.",
    operations: "Prometheus metrics, liveness and readiness probes, structured logs with request IDs and redaction, graceful shutdown, and a session reaper. The Docker image is multi-stage and non-root, and in production the process refuses to boot with insecure cookies, wildcard CORS, or placeholder secrets.",
    limits: [
      "Rate limiting is in-memory per instance; scaling out needs a shared store such as Redis.",
      "No email verification, password reset, or MFA yet.",
      "Cookies are SameSite=Lax; CSRF tokens are needed before serving a cross-site browser client.",
      "The test suite connects as a superuser, so most tests do not exercise RLS. A CI job that runs the suite as the restricted role is planned; a few tests need context-aware helpers first.",
      "The policies honour a session setting that the migration runner uses to bypass them. It is not yet restricted to the admin role, so a compromised runtime role could set it.",
    ],
  },
  overlook: {
    plainWords:
      "Many public data sources (planes, ships, earthquakes) fail, slow down, or disagree. OverLook puts them on one map without letting one broken source take everything down, and it labels any data that is simulated.",
    problem:
      "Public signals such as aircraft, ships, satellites, earthquakes, weather, and cameras arrive from providers that fail, rate-limit, and differ in trust. OverLook has to put them on one map without letting one provider take the workspace down or presenting simulated data as real.",
    decisions: [
      {
        title: "Two storage engines behind one contract",
        decision:
          "SignalStore has an in-memory and a PostGIS implementation. One 17-case contract suite runs against both, covering antimeridian bounding boxes, pagination stability, and timeline bucketing, so they stay interchangeable and development needs no database.",
        evidence: "test_store_contract.py",
      },
      {
        title: "Exactly-once ingestion across replicas",
        decision:
          "A session-level Postgres advisory lock elects one leader. If it crashes, Postgres drops the lock and a standby takes over on its next poll, with no lease timers.",
        evidence: "coordination tests, including the crash case",
      },
      {
        title: "Failure containment per provider",
        decision:
          "Each provider has its own circuit breaker, exponential backoff with jitter, and fetch timeout. A rate-limited provider counts as a failed run, and its cached payload is not re-ingested as if it were fresh.",
        evidence: "per-provider circuit breakers",
      },
      {
        title: "Data honesty",
        decision:
          "Sources without a live integration are registered as simulated, and a test asserts every record they emit is labelled so. Correlations are versioned rules with measured distance and time delta, and confidence never exceeds observational association.",
        evidence: "tests asserting isSimulated and dataStatus=simulated",
      },
    ],
    spec: {
      "file": "Overlook.md",
      "lines": 1213,
      "guardrails": [
        "Verify the first data sources before building a dashboard around unverified assumptions.",
        "The first slice is a working map, a validated shared signal schema, deterministic simulated records, and at least two verified real-data adapters.",
        "A section lists the risks that could invalidate the result."
      ]
    },
    verification:
      "pytest covers the backend with the in-memory store, and a PostGIS suite adds the contract and coordination tests; CI checks parity between the two engines.",
    operations: "JSON logs with a propagated request ID, Prometheus metrics labelled by route template to bound cardinality, and liveness and readiness probes (readiness checks the schema, not just the socket). Alert rules cover error ratio, p95 latency, open circuits, and a missing ingestion leader, and containers run as non-root.",
    limits: [
      "Four of the seven signal categories are curated samples pending licensed or catalog integrations.",
      "Rate limiting is per replica; a global limit belongs at the edge or in Redis.",
      "Correlation rules are deliberately simple and show co-occurrence, not causation.",
    ],
  },
  memora: {
    plainWords:
      "A notes app should never lose, leak, or silently rewrite your notes. Memora rejects out-of-date saves, shares notes through links nobody can guess, and treats AI as a suggestion you approve.",
    problem:
      "Notes are only useful if they cannot be silently lost, leaked, or rewritten. Memora has to keep editing safe under concurrent saves, keep guest sharing from exposing anything beyond one note, and keep AI assistance optional and reviewable so a provider outage or a wrong suggestion never damages a note.",
    decisions: [
      {
        title: "Stale saves are rejected, not merged",
        decision:
          "Every update checks the note's version, and a stale one returns 409 Conflict. Each update creates a revision, so a note can be rolled back to a previous snapshot, which itself creates a new revision.",
        evidence: "tests/integration/notes-crud-concurrency.test.ts",
      },
      {
        title: "AI suggestions tied to a note version, never applied silently",
        decision:
          "Title, summary, and action-item suggestions record the version they were generated from, and the UI warns when the note has changed since. Only approved action items become tasks, with deduplication. AI is an optional layer, so core notes, search, and sharing work without it.",
        evidence: "tests/integration/ai-workflows.test.ts; docs/ai-processing.md",
      },
      {
        title: "Guest links that cannot leak",
        decision:
          "Share tokens are 256-bit random values and only their SHA-256 hash is stored, so a database dump yields no usable links. View, comment, and edit permissions are enforced (guest edits also check the version), a revoked link fails immediately, and an expired link returns 410.",
        evidence: "tests/integration/sharing-guest-access.test.ts; docs/sharing-security.md",
      },
      {
        title: "Search that respects ownership",
        decision:
          "Search uses PostgreSQL full-text search with relevance ranking and highlighted excerpts, scoped to the user so it never reveals titles or excerpts of notes they cannot access.",
        evidence: "tests/integration/search.test.ts; tests/security/authorization.test.ts",
      },
    ],
    spec: {
      "file": "Memora.md",
      "lines": 1379,
      "guardrails": [
        "Do not automatically replace note content with AI output.",
        "Do not force recipients to create accounts when using explicitly permitted guest links.",
        "Do not expose unrelated private data through sharing, search, task creation, or AI processing."
      ]
    },
    verification:
      "Unit, integration, security, and Playwright end-to-end suites. The security suite states each requirement as a test: one user cannot read or modify another's notes, a guest link reveals nothing about the owner's other data, a view-only link cannot comment or edit, and folder and tag IDs cannot bypass ownership checks.",
  },
  trim: {
    plainWords:
      "Computers get small decimals slightly wrong, which is not acceptable for money. Trim calculates spend exactly, uses plain written rules before any AI, and counts a saving only when there is proof.",
    problem:
      "A spend tool is only trustworthy if its numbers are exact and its savings are real. Trim has to avoid floating-point drift in money, tell apart seats that are unused from seats whose activity is unknown, and never report a projected saving as realized.",
    decisions: [
      {
        title: "Exact money",
        decision:
          "Amounts are stored as DECIMAL and computed with Decimal.js. Monthly, quarterly, and annual plans normalize to run rates, usage costs include base fee and overage, and currency conversion uses an explicit benchmark rate.",
        evidence: "src/lib/financial/financial.test.ts (includes the 0.1 + 0.2 case)",
      },
      {
        title: "Savings are claimed only with proof",
        decision:
          "Realized savings are recorded only by an authorized role, against a baseline, with an evidence reference. Seat savings respect minimum contract commitments, and unknown activity is distinguished from unused licenses.",
        evidence: "src/lib/recommendations/recommendations.test.ts",
      },
      {
        title: "Deterministic rules before any AI",
        decision:
          "Duplicate subscriptions and unused seats are found by a deterministic rules engine that states its assumptions. An AI provider is optional, and a mock provider lets every workflow run locally.",
        evidence: "src/lib/recommendations/; AI_PROVIDER=mock in README",
      },
      {
        title: "Reconciliation that is safe to re-run",
        decision:
          "Invoices are compared with contractual plan amounts to flag unexpected price increases, and discrepancies are persisted idempotently with a DETECTED status.",
        evidence: "src/lib/reconciliation/reconciliation.test.ts",
      },
      {
        title: "Organization isolation",
        decision:
          "A user from one organization cannot read another's subscriptions, invoices, or recommendations, and authentication is rejected when the user does not belong to the specified organization.",
        evidence: "src/lib/auth/isolation.test.ts",
      },
    ],
    spec: {
      "file": "Trim.md",
      "lines": 1782,
      "guardrails": [
        "Do not invent contract terms, prices, exchange rates, usage metrics, or savings; mark unavailable information as unknown and make assumptions visible.",
        "Use deterministic rules for money and seat calculations, and AI only where its output can be validated against evidence.",
        "Verify that recommendations can be reproduced from persisted evidence."
      ]
    },
    verification:
      "Vitest suites sit beside the code for financial math, ingestion, reconciliation, recommendations, RBAC, and organization isolation, and run against a separate test database.",
  },
  stockroom: {
    plainWords:
      "If two customers buy the last item at the same moment, one of them must be told no. Stockroom records every stock change as a ledger entry and locks the stock while reserving it, so it cannot oversell.",
    problem:
      "Inventory spreadsheets drift because stock can be overwritten and two orders can claim the same last unit. Stockroom has to make every stock change traceable and make overselling impossible even when orders arrive at the same moment.",
    decisions: [
      {
        title: "Append-only ledger",
        decision:
          "Stock changes exist only as ledger movements, never as direct overwrites, and available stock is on-hand minus reserved. Adjustments require a reason and cannot make stock negative.",
        evidence: "tests/integration/inventory-ledger.test.ts",
      },
      {
        title: "Reservations that cannot oversell",
        decision:
          "Checkout reserves stock atomically with row locks (SELECT ... FOR UPDATE), so concurrent orders cannot exceed what is available. Cancellation releases a reservation exactly once, and shipment deducts on-hand and reserved exactly once.",
        evidence: "tests/concurrency/concurrency.test.ts",
      },
      {
        title: "Idempotency on every external edge",
        decision:
          "Repeating a stock receipt with the same idempotency key does not double-count. Payment webhooks must carry a valid HMAC signature, and repeated provider events are deduplicated.",
        evidence: "tests/integration/inventory-ledger.test.ts, payments.test.ts, security.test.ts",
      },
      {
        title: "Reconciliation instead of silent fixes",
        decision:
          "Reports check stock and payments against their ledgers. A discrepancy produces an auditable compensating correction rather than an overwrite.",
        evidence: "tests/integration/reconciliation.test.ts",
      },
    ],
    spec: {
      "file": "Stockroom.md",
      "lines": 1820,
      "guardrails": [
        "No direct balance overwrites in place of inventory movements.",
        "A successful request submission is not proof that a payment, refund, or shipment completed.",
        "Every payment result comes from an authoritative provider result or a clearly identified test adapter."
      ]
    },
    verification:
      "Unit tests for the state machines, arithmetic, roles, and inventory invariants; integration tests for catalog, orders, payments, multi-tenancy, and the ledger; a dedicated concurrency suite; a security suite; and an end-to-end workflow test.",
    limits: [
      "Payments run in a documented simulated provider mode; no live payment gateway is connected.",
    ],
  },
  windward: {
    plainWords:
      "A forecast should be judged by what was known when the decision was made, not by information that arrived later. Windward replays the forecast available at the deadline and measures how far off it was.",
    problem:
      "A supplier deciding at the day-ahead deadline can only use the wind forecast that existed at that moment. Judging forecasts with later data flatters them, so Windward has to replay what was actually available at the cutoff and measure it against real outturn.",
    decisions: [
      {
        title: "Replay without hindsight",
        decision:
          "For each settlement period it selects the latest forecast published before the cutoff and excludes anything published after. Cutoff times are parsed in London time for both day-ahead and same-day modes.",
        evidence: "test_select_latest_eligible_forecast_among_multiple, test_exclude_post_cutoff_publications",
      },
      {
        title: "Missing data is not zero error",
        decision:
          "A period with no matching actual is reported as unmatched, not as a zero error, and coverage is reported alongside MAE, RMSE, and bias. Malformed source rows are excluded, and duplicate actuals are handled deterministically.",
        evidence: "test_unmatched_period_is_none_not_zero, test_coverage_calculation, test_duplicate_actuals_deterministic_handling",
      },
      {
        title: "Explicit API failure states",
        decision:
          "Invalid dates and cutoff times return 422, an upstream failure returns 502, and an empty dataset returns an explicit no-data state instead of a misleading empty chart.",
        evidence: "backend/tests/test_api.py",
      },
    ],
    verification:
      "pytest covers the analysis logic and the API, with the Elexon calls mocked so results are deterministic.",
    limits: [
      "The frontend is checked only by build and lint; it has no automated tests.",
      "There is no committed environment template, so API addresses must be set from the Compose configuration.",
      "Evaluation is confined to January 2026, so the daylight-saving paths are not reachable and have no automated test yet. The missing-actual listing also compares the UTC date, which would skip the first hour of a summer delivery day if the scope were widened.",
    ],
  },
  sortwise: {
    plainWords:
      "In a regulated quality process, every step has to be provable. Sortwise keeps the original complaint unchanged, applies written risk rules, and will not close a case until the fix is verified.",
    problem:
      "In a regulated quality process, a complaint record has to be provable: the original text must not change, risk must be assessed consistently, and a case must not be closed until the corrective action behind it is verified. Sortwise models that workflow end to end as a portfolio project.",
    decisions: [
      {
        title: "Original evidence is preserved",
        decision:
          "The complaint's original text is stored with a SHA-256 content hash. Extracted product, lot, and citations are produced deterministically without an external API, and missing safety-critical fields are flagged.",
        evidence: "tests/complaint-lifecycle.test.ts",
      },
      {
        title: "Risk triage with explicit rules",
        decision:
          "Fatality or cardiac-arrest reports get CRITICAL priority and a 24-hour SLA, sterile-barrier breaches and contamination get HIGH, and missing lot information under injury conditions raises uncertainty and risk.",
        evidence: "5-factor risk model; priority tests in tests/complaint-lifecycle.test.ts",
      },
      {
        title: "Duplicates are flagged, never deleted",
        decision:
          "Identical batch and symptoms score as a likely duplicate, while the same symptom on different products stays separate.",
        evidence: "duplicate-detection tests",
      },
      {
        title: "Closure is gated by role and evidence",
        decision:
          "A reviewer cannot close a case without the Quality Approver role and a documented rationale. If CAPA is required, closure is blocked until it is complete. CAPA needs implementation evidence to be marked implemented and documented effectiveness results to be verified effective.",
        evidence: "closure and CAPA tests in tests/complaint-lifecycle.test.ts",
      },
      {
        title: "Untrusted complaint text",
        decision:
          "Complaint text is checked for prompt-injection attempts and script tags are sanitized while the genuine narrative is kept.",
        evidence: "prompt-injection and sanitization tests",
      },
    ],
    spec: {
      "file": "Sortwise.md",
      "lines": 1844,
      "guardrails": [
        "Build the full complaint lifecycle before any AI dashboard.",
        "AI stays advisory and backed by source records, with deterministic rules wherever behavior must be reproducible.",
        "When a regulatory requirement is not yet verified, record the dependency instead of presenting the feature as compliant."
      ]
    },
    verification:
      "Lifecycle tests cover the closure and CAPA rules, and API integration tests run against PostgreSQL to check seeded data, traceability from complaint to investigation, 5 Whys, and CAPA, and that audit events exist for material quality actions.",
    limits: [
      "Field extraction is rule-based and deterministic; it does not use a language model.",
    ],
  },
  penny: {
    plainWords:
      "Bank statements are messy, and importing the same one twice can double-count money. Penny recognises repeated uploads and keeps every amount exact.",
    problem:
      "Personal finance data arrives as messy CSV statements from different banks, and re-importing the same file or adding accounts can double-count money. Penny has to make imports safe to repeat and keep every figure exact.",
    decisions: [
      {
        title: "Imports that can be repeated",
        decision:
          "A file hash catches re-uploaded statements and a row hash catches repeated transactions. The row hash ignores whitespace and casing but changes when the account, date, or amount differs.",
        evidence: "hashing tests; full import test that deduplicates a repeated upload",
      },
      {
        title: "Exact money in every currency",
        decision:
          "Amounts are handled in minor units with decimal arithmetic, so JPY (0 decimals), USD (2), and BHD (3) stay exact. Adding two different currencies without conversion throws.",
        evidence: "money tests, including the 0.1 + 0.2 case",
      },
      {
        title: "Bank formats and hostile files",
        decision:
          "Chase, Bank of America, and Monzo CSV formats are detected and parsed, including separate debit and credit columns. Rows with missing or invalid fields are marked INVALID, and spreadsheet formula characters are neutralized with a leading quote.",
        evidence: "CSV parsing and sanitization tests",
      },
      {
        title: "Forecasts that must add up",
        decision:
          "The cash-flow forecast has to satisfy its fundamental identity, and multi-account totals do not double-count internal transfers.",
        evidence: "forecast identity and multi-account aggregation tests",
      },
    ],
    spec: {
      "file": "Penny.md",
      "lines": 1463,
      "guardrails": [
        "Build the smallest complete slice first: import, normalize and deduplicate, calculate, then summarize.",
        "The canonical ledger holds the recorded facts and the calculation engine produces the numbers.",
        "Preserve source provenance throughout."
      ]
    },
    verification:
      "Unit tests for parsing, hashing, money, and forecasting, plus an end-to-end ingestion test that imports a statement, rejects the repeated upload, and checks the analytics.",
    limits: [
      "The transaction API still accepts an amount as a JSON number before converting it to a decimal; accepting a decimal string would be stricter.",
    ],
  },
  bloom: {
    plainWords:
      "An investing app deals with money and regulated advice. Bloom does the goal maths exactly, labels every simulated number, and keeps the regulated features switched off until they are cleared.",
    problem:
      "A goal-based investing app handles money math and regulated behavior. Bloom has to compute the monthly SIP a goal needs with exact arithmetic, label every simulated figure, and keep features that India's rules restrict switched off until they are cleared.",
    decisions: [
      {
        title: "Goal math you can audit",
        decision:
          "Future value is computed for lump sums and for annuities at the end or start of each period, targets are adjusted for inflation, real returns use the Fisher relation, and annual rates convert to monthly compounding. The required SIP returns 0 when savings already exceed the target, and negative inputs are rejected.",
        evidence: "financial-calculations tests; docs/financial-calculations.md",
      },
      {
        title: "Regulated features fail closed",
        decision:
          "Personalized securities advice and live brokerage execution are enforced as disabled on the server. Requests for personalized stock tips are intercepted with a SEBI explanation, and prompt-injection attempts cannot override the compliance gates.",
        evidence: "compliance tests; docs/regulatory-register.md",
      },
      {
        title: "Simulated data is always labelled",
        decision:
          "Simulated instruments carry isSimulated=true, and live AMFI NAV quotes carry isSimulated=false, so a user can tell them apart.",
        evidence: "data-source tests; docs/data-sources.md",
      },
      {
        title: "Sandbox orders and consent",
        decision:
          "Order previews show the statutory Indian fees, live execution through the brokerage adapter is blocked, and duplicate sandbox submissions are stopped by an idempotency key. Consent supports initiation, sync, and revocation.",
        evidence: "order and consent tests",
      },
    ],
    spec: {
      "file": "Bloom.md",
      "lines": 926,
      "guardrails": [
        "Do not use mock data to conceal missing functionality.",
        "Do not invent integrations, financial figures, market conditions, regulatory approval, or successful operations.",
        "When a dependency is unavailable, implement an adapter boundary, a failure state, and documentation."
      ]
    },
    verification:
      "Tests check each formula against exact expected values, reproducibility of scenario projections, and every regulatory gate.",
    limits: [
      "Live brokerage execution and personalized securities advice are disabled pending regulatory clearance; orders run only in a sandbox.",
    ],
  },
  teamly: {
    plainWords:
      "In a team tool the real risk is who is allowed to do what. Teamly writes the permission rules down and tests all of them, not just a few.",
    problem:
      "In a team task tool, most of the real risk is authorization: who may change a role, edit a task, or learn that another workspace exists. Teamly makes those rules explicit and tests the whole matrix instead of spot-checking.",
    decisions: [
      {
        title: "A role matrix that is tested end to end",
        decision:
          "Owner, Admin, Member, and Viewer permissions are enforced centrally. Only Owners update or delete a workspace, Admins cannot modify Owners or other Admins, and Viewers cannot create, edit, or delete tasks. A Member can edit a task only if they created it or are assigned to it.",
        evidence: "tests/unit/authorization.test.ts",
      },
      {
        title: "The last owner cannot be removed",
        decision:
          "Demoting, removing, or leaving as the sole Owner is blocked in every path, so a workspace is never orphaned.",
        evidence: "sole-owner cases in tests/unit/authorization.test.ts",
      },
      {
        title: "Strict input contracts",
        decision:
          "Request schemas reject invalid emails, short or number-less passwords, bad task statuses, priorities, and dates, and unrecognized extra fields.",
        evidence: "tests/unit/validation.test.ts",
      },
      {
        title: "Errors that do not leak",
        decision:
          "Known errors return a standard JSON shape, and unhandled errors become a generic 500 without stack traces or secrets. Cross-workspace lookups return 404 so private data cannot be discovered.",
        evidence: "tests/unit/errors.test.ts; tests/security/security-matrix.test.ts",
      },
    ],
    spec: {
      "file": "Teamly.md",
      "lines": 847,
      "guardrails": [
        "Do not claim completion because the app compiles or the UI looks right.",
        "Validate every protected route, write operation, role transition, and resource relationship.",
        "Show that unauthorized users cannot access or change protected data."
      ]
    },
    verification:
      "Unit tests for authorization, validation, and errors; a security matrix suite; integration tests for authentication, workspaces, and the task workflow; and an end-to-end user journey. Authorization is documented in docs/authorization-matrix.md.",
  },
  stride: {
    plainWords:
      "Performance reviews affect people's careers. Stride ties feedback to evidence, uses AI only to summarise it, and leaves every judgement to a human.",
    problem:
      "Performance tools often reduce people to a score or treat missing data as failure. Stride keeps coaching tied to evidence, uses AI only to summarize it, and keeps humans in charge of every judgment.",
    decisions: [
      {
        title: "Missing evidence is a gap, not a fault",
        decision:
          "Missing evidence is framed as an opportunity gap rather than personal inability. Equivalent technical evidence is judged with consistent competency support regardless of how it is narrated.",
        evidence: "evidence and goal tests",
      },
      {
        title: "AI summarizes, humans decide",
        decision:
          "AI output is grounded in verified citations, feedback is summarized into structured themes without fabricated praise or criticism, and every suggestion carries an advisory disclaimer and requires human review.",
        evidence: "AI governance tests; docs/ai-governance.md",
      },
      {
        title: "Untrusted text is sanitized before it reaches a model",
        decision:
          "System-prompt override directives are stripped, chat delimiters and system tags are redacted, and very long inputs are truncated to prevent token exhaustion, while genuine technical observations are preserved.",
        evidence: "prompt sanitization tests",
      },
      {
        title: "Reviews are immutable and access is role-scoped",
        decision:
          "Finalizing a review creates an immutable ReviewVersion snapshot. An employee can acknowledge with clarification without implying agreement. Employees, managers, and HR see what their role allows, peers cannot see private records, and manager-only coaching notes are hidden from the employee.",
        evidence: "review and access tests; docs/privacy-and-access.md",
      },
    ],
    spec: {
      "file": "Stride.md",
      "lines": 1755,
      "guardrails": [
        "Build the smallest complete slice first, from expectations and goals through evidence, feedback, and review.",
        "Keep AI advisory and require accountable human decisions for consequential employment outcomes.",
        "Treat missing context as uncertainty, not blame."
      ]
    },
    verification:
      "Tests cover AI grounding and sanitization, goal and progress calculation, evidence verification, the review lifecycle, and the access rules for each role.",
  },
};
