# GitHub Issues — Chaos Engineering for AI Systems

Paste these into GitHub Issues after creating the repo.
Label setup: `mvp`, `backend`, `frontend`, `research`, `devops`

---

## Issue #1 — Project Setup & Repository Structure

**Label:** `mvp`, `devops`
**Milestone:** MVP

### Task
Initialize the repository with the full project structure, base Docker Compose setup, and working "hello world" endpoints for both frontend and backend.

### Acceptance Criteria
- [ ] `docker compose up` starts both frontend and backend without errors
- [ ] Frontend loads at `localhost:3000`
- [ ] Backend health check responds at `localhost:8000/health`
- [ ] `README.md` is up to date with setup instructions

---

## Issue #2 — Chaos Scenario: API Timeout

**Label:** `mvp`, `backend`
**Milestone:** MVP

### Task
Implement the `api_timeout` chaos scenario. When triggered, the scenario intercepts calls to the LLM API and introduces configurable delays or hard failures.

### Acceptance Criteria
- [ ] Scenario can be triggered via `POST /experiments/run` with `scenario: "api_timeout"`
- [ ] Configurable delay duration (ms) and failure probability (0–1)
- [ ] Response includes: requests_total, failures, avg_response_time_ms, recovery_time_ms
- [ ] Unit tests cover timeout injection logic

---

## Issue #3 — Chaos Scenario: Context Corruption

**Label:** `mvp`, `backend`
**Milestone:** MVP

### Task
Implement the `context_corruption` scenario. When active, irrelevant or misleading chunks are injected into the vector database retrieval results before they reach the LLM.

### Acceptance Criteria
- [ ] Scenario injects N configurable noise documents into retrieval context
- [ ] Hallucination rate is computed by comparing answers against a ground-truth set
- [ ] Results include: hallucination_rate, answer_quality_delta
- [ ] Works with ChromaDB as the vector store

---

## Issue #4 — Chaos Scenario: Rate Limit Simulation

**Label:** `mvp`, `backend`
**Milestone:** MVP

### Task
Implement the `rate_limit` scenario. Enforces artificial token or request-per-minute caps on the LLM client to observe retry logic and degradation behavior.

### Acceptance Criteria
- [ ] Configurable RPM and TPM caps
- [ ] Measures how the system behaves when limits are hit (retry, fail, degrade)
- [ ] Captures: requests_throttled, retry_count, success_after_retry
- [ ] Scenario resets cleanly after the experiment ends

---

## Issue #5 — Robustness Score Algorithm

**Label:** `mvp`, `backend`, `research`
**Milestone:** MVP

### Task
Design and implement the Robustness Score — a single composite metric that summarizes system health across all chaos scenarios.

### Acceptance Criteria
- [ ] Score is normalized 0–100
- [ ] Weighted across: failure_rate, recovery_time, hallucination_rate
- [ ] Weights are configurable per experiment
- [ ] Score is returned in the experiment result payload
- [ ] Algorithm is documented in `/docs/scoring.md`

---

## Issue #6 — Dashboard: Experiment Runner UI

**Label:** `mvp`, `frontend`
**Milestone:** MVP

### Task
Build the main dashboard page where users can select a chaos scenario, configure parameters, run the experiment, and see results.

### Acceptance Criteria
- [ ] Dropdown/card UI to select scenario
- [ ] Parameter inputs (e.g. delay, failure probability)
- [ ] "Run Experiment" button triggers `POST /experiments/run`
- [ ] Results panel shows: Robustness Score, Recovery Time, Failure Rate
- [ ] Loading and error states are handled

---

## Issue #7 — Architecture Diagram

**Label:** `research`
**Milestone:** MVP

### Task
Create a clean architecture diagram showing how the Chaos Orchestrator, Scenario Engine, LLM APIs, and Vector DB interact. Add to `README.md`.

### Acceptance Criteria
- [ ] Diagram covers all MVP components
- [ ] Saved as `/docs/architecture.png` (or equivalent)
- [ ] Embedded in `README.md`
