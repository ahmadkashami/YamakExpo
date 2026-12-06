# Yamak rebuild plan

## B5.8-C.0 — Source checkpoint disposition, 2026-12-06

B5.8-A is **Completed — Owner Accepted at Source Level**. B5.8-B.1 through B5.8-B.5
investigations are completed/documented; B.5 findings are finally accepted. Runtime UAT remains
**BLOCKED / DEFERRED: DU-01–DU-08 all BLOCKED (0 PASS / 0 FAIL / 0 NOT VERIFIED / 8 BLOCKED)**.
No confirmed product defect; runtime verification/acceptance and final feature acceptance are
not established. Original B5.7-C acceptance remains valid within its documented scope, including
TC-04 NOT VERIFIED; B56-09 remains NOT VERIFIED. No existing mechanism is established to satisfy
all additional approved production-protection requirements. Environment investigations are closed
until new concrete evidence becomes available; do not create B5.8-B.6 or restart discovery.
Dedicated offline VM provisioning and optional fail-closed API configuration remain DEFERRED.

B5.8-C.0 preserves the four existing B5.8-A source files and these two canonical documents in
one scoped source-checkpoint commit on **feature/b5.8-delete-car**, based on main
fc12b6fcf49c724ffddad1ede3575c7932e966a2. Only this development branch is authorized for a
normal non-force push to the existing Expo origin. Main is preserved; no merge, PR, deployment
or final publication/acceptance. **B5.8-C final closure/acceptance remains PENDING**; this checkpoint
does not complete B5.8-C or the feature. Detailed historical evidence remains in workspace-root
B5.8-B_MANUAL_UAT_REPORT.md (external to the Expo Git repository).

Runtime UAT may resume only under a bounded task after concrete production-fallback/external
egress protection is evidenced, with preserved local Backend/Metro connectivity, installed and
loaded B5.8-A identity, effective loopback API URL, fresh actual HTTP-process database proof of
yamak_integration_test, reconciled native test authentication, recorded relevant baseline and
explicit task-owned fixture/token cleanup. Configuration or prior functional PASS alone is not
isolation proof. No waiver or further environment work is authorized by this checkpoint.

Owner delegation continues: routine technical decisions, bounded implementation, evidence-based
acceptance, approved non-production verification, documentation and scoped Git closure may proceed
through ChatGPT's reviewed task instructions without repetitive owner confirmation. Safety,
production protection, data integrity and explicit task boundaries remain binding. Next: preserve
this source checkpoint and STOP; await the next bounded project task. No runtime UAT or feature
implementation in B5.8-C.0. Earlier checkpoint/next-step wording below is historical where superseded.

## B5.8-B.5 accepted-environment comparison — 2026-12-06

Comparison complete. **Recommendation: defer runtime acceptance because required protection
cannot currently be established.** Original B5.7-C owner instructions recovered: actual app
loopback target and actual HTTP/writer integration DB before writes; secure session/task-only
cleanup. Accepted report proves those gates and 4 PASS/1 NOT VERIFIED, not whole-network denial.
No B5.7-C requirement/evidence of universal production unreachability or IPv4/IPv6/native traffic
exclusion found; do not retroactively impose later controls or withdraw historical acceptance.
Original B5.8-B §2 explicitly requires fallback cannot be reached; B.2 ER-03 requires concrete
pre-launch protection; B.3 adds full external/alternate-path IPv4/IPv6 coverage. These approved
requirements remain in force. Current local config/router alone do not satisfy them; no sufficient
non-VM reuse mechanism evidenced. B.4 design accepted, but VM provisioning and optional fail-closed
configuration implementation DEFERRED; they are implementation choices, not mandated architecture.
Historical captures removed per B5.7-C cleanup; current proof JSON overwritten by later service
activity, not original PID21168 proof. Full reconstruction/source evidence and comparison matrix
appended to workspace-root B5.8-B_MANUAL_UAT_REPORT.md. Next: retain deferred/BLOCKED acceptance
until a concrete approved protection mechanism/evidence is supplied under a bounded task; no
further environment investigation automatically. No HTTP/Android/DB/token/source/environment
operation here; baseline accepted 0 cars/3 users/13 tokens, 48 revoked, not rechecked. B5.8-A
source accepted; eight DU cases BLOCKED/no defect; B5.8-C unstarted; delegation/history retained.

## B5.8-B.4 dedicated environment design — 2026-12-06

Design complete; runtime acceptance remains deferred. B.3 accepted/closed, no repeated network
investigation. Compare full offline VM versus fail-closed API mode: shared config permits
production fallback/absolute URLs; current business API modules share http-client, but native
images/Maps, browser intents and tooling bypass it. API-only protection cannot satisfy complete
egress isolation. Recommend A alone: dedicated offline Windows VM containing emulator/ADB,
Metro, guarded Backend and separate sanitized yamak_integration_test; no external VM adapter,
proxy/tunnel/host-internet bridge during testing. No product source changes required. Requires
administrator VM/acceleration feasibility, cached tools/APK/dependencies, approved sanitized DB
provisioning and concrete network/restoration evidence; not established available. Source DB
baseline remains accepted 0 cars/3 users/13 tokens (48 revoked), not queried or copied here.
Future optional B scope: src/api/config.ts, http-client.ts only if needed, .env.example and
08-environment-and-config.md; explicit test mode/exact loopback URL/final URL validation before
auth dispatch, production behavior preserved. Not selected as isolation substitute; no code edit.
Full source references, comparison, exact requirements and 10-step evidence workflow appended to
workspace-root B5.8-B_MANUAL_UAT_REPORT.md. Next bounded task: administrator feasibility and
concrete provisioning plan for one offline test VM; no repeated old firewall investigation.
No provisioning/HTTP/Android/DB/token/build/test performed. Delegation and B5.8-A source acceptance
preserved; eight DU cases BLOCKED/no defect, B5.8-C unstarted. No runtime readiness claim.

## B5.8-B.3 isolation checkpoint — 2026-12-06

**BLOCKED — ALTERNATIVE TEST ENVIRONMENT REQUIRED.** One bounded capability review; no network
change or app launch/reconnect. Wi-Fi/mobile-only offline isolation insufficient: wlan0 AND
eth0 have IPv4/IPv6 external routes; Ethernet control service unavailable. Supported per-package
network deny discovered but requires shared disabled chain3 activation; complete pre-existing
chain deny inventory/unrelated effects and app-UID loopback preservation unproven, so not applied.
Host adapter/firewall-profile inspection denied. No previous iptables operation retried, root,
escalation, broad firewall change or dependency/build/install. No protection installed/restoration
needed. Reverse mappings 8000/8081 observed only; connectivity/runtime/session/HTTP-DB gates blocked.
B5.8-B.2 accepted: token 48 revoked, baseline 0 cars/3 users/13 tokens IDs 22,23,26–29,36–42;
no DB operation or repeated cleanup in B.3. No functional UAT; eight historical BLOCKED cases
and no-defect finding unchanged; four B5.8-A source changes preserved. Full evidence and proposal
in workspace-root B5.8-B_MANUAL_UAT_REPORT.md. Next bounded task: dedicated host-managed isolated
Android environment with external IPv4/IPv6 deny, only local Backend/Metro forwarding, app-UID
verification and exact restoration. This is a proposal requiring concrete infrastructure/setup
scope; do not assume availability or launch present client. Delegation remains; B5.8-C unstarted.

## Owner delegation policy and B5.8-B.2 recovery — 2026-12-06

Owner delegates routine technical decisions, bounded implementation, evidence-based acceptance,
approved non-production verification, documentation and scoped Git closure through ChatGPT's
reviewed task instructions without repetitive owner approval. Safety, production protection,
data integrity and task scope restrictions remain applicable. This recovery task expressly
prohibits functional UAT and Git publication; delegation does not override those boundaries.

ER-01–ER-06 approved. **PARTIALLY RECOVERED — REMAINING SAFETY GATES.** Exact token 48 identity,
AppUser-4 synthetic account and guarded yamak_integration_test verified; only token 48 revoked
at 17:39:48 UTC. Full other-token/car/user row comparisons unchanged; independent 17:39:58 read
confirmed 0 cars / 3 users / 13 tokens, IDs 22,23,26,27,28,29,36,37,38,39,40,41,42.
Production egress gate not established: Android shell unprivileged, no su, non-debuggable user
image, iptables access denied; background netpolicy is insufficient. No rule/settings changed,
so no restoration needed. No app launch/reconnect or SecureStore change; native cleanup,
loaded B5.8-A/API and fresh correlated HTTP-process isolation remain unverified. Existing
process/infrastructure/artifacts preserved; no rebuild requirement established or build/install.
Full ER matrix/evidence in workspace-root B5.8-B_MANUAL_UAT_REPORT.md. Next: establish a concrete
narrow production-egress facility before runtime/session recovery; report any required tooling
scope expansion before changing environment. Do not repeat completed token revocation.
B5.8-A source accepted; B5.8-B retains historical 8 BLOCKED/no defect; NOT READY for runtime UAT.
B5.8-C unstarted; no functional UAT or Git closure. Earlier checkpoints remain history.

## B5.8-B.1 reconciliation — 2026-12-06

**PARTIALLY RECONCILED (read-only).** B5.8-A Completed — Owner Accepted at Source Level;
B5.8-B remains BLOCKED, 8 BLOCKED cases, no confirmed product defect. Token 48 matches the
existing B5.8-B issuer (AppUser 4/mobile/one hour), created 17:01:36 UTC, last used 17:16:04;
captures support a prior Android attempt but no issuance/provisioning ACK conclusively links it.
Disposability/native-session provenance unresolved. Guarded CLI baseline 17:32:01 UTC remains
0 cars including deleted / 3 users / 14 tokens; complete older token baseline is unavailable,
so token 48 is not proven the only difference. Production default remains in API config;
.env loopback and historical serving proof do not establish current runtime/egress isolation.
Installed dev package identity confirmed read-only; B5.8-A loaded bundle not verified; no rebuild
requirement established. Exact artifact inventory and approval-only recovery scope appended to
workspace-root B5.8-B_MANUAL_UAT_REPORT.md. All artifacts/tokens/session preserved. No HTTP,
launch/UAT, DB/auth change, build/install or cleanup. Next: owner review conditional token-48 /
matching-session recovery, reversible egress guard and fresh runtime/HTTP isolation verification
scope before authorizing execution. B5.8-C/publication remains unstarted; prior limitations stand.

## B5.8-B runtime UAT — 2026-12-06 (supersedes authorization-pending status)

Owner accepted B5.8-A at source level and authorized controlled non-production B5.8-B UAT.
Actual result: **BLOCKED — 0 PASS / 0 FAIL / 0 NOT VERIFIED / 8 BLOCKED**.
Guarded CLI SELECT DATABASE() confirmed yamak_integration_test; current HTTP-process isolation,
runtime API/fallback exclusion and native session were not established. Unexpected pre-existing
mobile token 48 (AppUser 4, b58b-delete-car-uat-20261206) and B5.8-B_setup captures/tooling were
found. No provenance or runtime PASS inferred. Global cars 0 including soft-deleted; users 3,
tokens 14. This run created no fixture/token/session and made no DB mutation. Token 48, unknown
native session and existing infrastructure/artifacts preserved; authentication cleanup unresolved.
Full DU-01–DU-08 evidence: workspace-root B5.8-B_MANUAL_UAT_REPORT.md. No confirmed product defect.
Next: owner reconcile prior activity/token/session provenance and exact cleanup/resume baseline,
then repeat safety gate before UAT. No overall B5.8 acceptance/publication or B5.8-C.
B5.7-C TC-04 and B56-09 remain NOT VERIFIED. Earlier status below is historical where superseded;
DU-04 results must follow actual evidence, never an expected NOT VERIFIED prediction.

## 0. MASTER SOURCE OF TRUTH HIERARCHY

> ⚠️ **Read this section first. When any two documents disagree, apply this order.**

| Rank | Source | Authoritative for |
|---|---|---|
| 0 | **Explicit user decision in the current task** | Outranks every document, including this one. |
| 1 | `PROJECT_CONTEXT.md` | **Verified current implementation state** of `YamakExpoNew` — what exists, what is verified, what is TODO, and every recorded decision. |
| 2 | `REBUILD-PLAN.md` (this file) | **Current execution strategy** — what gets built next, in which order, and under which rules. |
| 3 | Legacy `yamak-mobile` repository | **Functional / business reference** — screens, flows, API contracts, validation, rules, assets/content, required native capabilities. |
| 4 | `docs/rebuild/01`–`11` legacy analysis | **Supporting reference** — reverse-engineered evidence about legacy behavior. Describes the OLD app; not a build instruction. |
| 5 | Current Expo / React Native official documentation | **Technical implementation authority** — how to build/configure on the current platform. |

**Conflict rule:** when documents conflict, **explicit user decisions plus current verified `PROJECT_CONTEXT.md` win.**

**`docs/rebuild/12-rebuild-order.md` is HISTORICAL / SUPERSEDED, not an execution authority.** It has
now been cleaned: it carries a strong `HISTORICAL / SUPERSEDED EXECUTION ORDER — NON-CURRENT` banner,
its old phase tables are relabeled as historical snapshots, and its stale `NEXT TASK` / `CURRENT
NEXT PHASE` / `C2 blocked` markers have been corrected. Its `CURRENT ORDER` block and its §3/§4
rules are also relabeled historical. **Read it as history only — never sequence work from it.** The
current plan lives in this file (§5–§6) and in `PROJECT_CONTEXT.md`.

### 0.2 Documentation role index (authority)

> Every root file under `docs/rebuild/` plus `PROJECT_CONTEXT.md` has one role. When two files
> disagree, the source-of-truth hierarchy in §0 wins.

| File | Role | Authority |
|---|---|---|
| `PROJECT_CONTEXT.md` (repo root) | Living record of verified implementation state + decisions | **Rank 1** — current state |
| `REBUILD-PLAN.md` (this file) | Current execution strategy + roadmap + next step | **Rank 2** — plan |
| `docs/rebuild/01-project-inventory.md` … `10-user-flows.md` | Legacy functional reference (endpoints, models, rules, flows) | Legacy reference only — never architecture |
| `docs/rebuild/11-rebuild-backlog.md` | Supporting task ledger (status snapshot) | **Not** a sequencing authority |
| `docs/rebuild/12-rebuild-order.md` | Historical execution order (A–G letters) | **Historical / superseded** — non-current |
| `docs/rebuild/13-SCREEN-BY-SCREEN-REBUILD-PLAN.md` | Per-screen requirements + step detail | Screen requirements current; phase/status/order markers historical |
| `docs/rebuild/14-REBUILD-READINESS-REPORT.md` | Point-in-time readiness snapshot (2026-10) | Historical snapshot — non-current |
| `docs/rebuild/EXPO-MIGRATION.md` | One-time migration record (CLI → Expo) | Historical record — migration complete |
| `docs/rebuild/PROJECT-STRUCTURE-LEARNING.md` | Educational folder-layout guide | Current structure reference |
| `docs/rebuild/SECRETS-MIGRATION-CHECKLIST.md` | Secret/key location inventory | Operational — security rules binding |
| `docs/rebuild/YAMAK-MOBILE-REBUILD-SPEC.md` | Product spec + feature list | Current product requirements |
| `docs/rebuild/yamak-rebuild-notion-import.csv` | Notion import snapshot (format-sensitive) | Non-authoritative snapshot — do not rewrite |
| `docs/rebuild/approve-ui/**`, `docs/rebuild/new-ui/**` | Design references / prototypes | Protected — do not modify |

### 0.3 Current execution plan (single source of truth)

- **Current roadmap:** `REBUILD-PLAN.md` §5 (Phase B feature numbering B1…B11).
- **Single next step:** `REBUILD-PLAN.md` §6 (**B5.8-C.0 source checkpoint, then STOP**).
  B5.8-A is source accepted; B5.8-B runtime UAT remains deferred with eight BLOCKED cases.
  B5.8-B.1–B.5 investigations are closed; VM and optional fail-closed configuration deferred.
  B5.8-C final closure remains pending. B5.7 acceptance and TC-04/B56-09 limitations stand.
- **Verified state:** `PROJECT_CONTEXT.md` (CURRENT MASTER STATUS).
- **Task ledger:** `11-rebuild-backlog.md` (supporting).
- **Historical order:** `12-rebuild-order.md` (non-current).

- **ACTIVE rebuild:** `D:\AALYASSIN\Projects\work\YamakProject\YamakExpoNew`
- **SUPERSEDED rebuild:** `D:\AALYASSIN\Projects\work\YamakProject\YamakMobileNew`
  (React Native CLI. Retained temporarily for rollback/migration review. **Not** the active target. Do not delete without explicit approval.)
- **LEGACY functional reference:** `D:\AALYASSIN\Projects\work\YamakProject\yamak-mobile`

`YamakExpoNew` is the **only** active rebuild project.

| Repository | GitHub | Role |
|---|---|---|
| Mobile | `ahmadkashami/YamakExpo` | ACTIVE rebuild (`YamakExpoNew`) |
| Backend | `ahmadkashami/yamak-backend` | API — mobile v1 namespace + dashboard |
| Dashboard | `ahmadkashami/yamak-dashboard` | Admin dashboard |
| Legacy | `ahmadkashami/yamak-mobile` | **READ-ONLY** functional reference |

---

## 2. CURRENT ARCHITECTURE — AUTHORITATIVE

This is what is implemented **today**. Nothing below is optional or "recommended" — it is the
current, already-shipped foundation.

| Concern | Current (AUTHORITATIVE) |
|---|---|
| Platform | **Expo** (SDK 57 line, `expo@~57.0.25`) — managed workflow + Continuous Native Generation |
| UI runtime | **React Native** `0.86.3` |
| Language | **TypeScript** (`~6.0.3`) |
| **Navigation** | **Expo Router** (`~57.0.23`) — file-based routing in `src/app/`, `typedRoutes: true` |
| State | **React Context** where already chosen (`src/auth/auth-context.tsx`, `src/location/location-context.tsx`) + hook-local state. No global store library. |
| Session storage | **expo-secure-store** (`SecureStore`) — keys `yamak_access_token`, `yamak_auth_user` |
| HTTP client | **`fetch`-based shared client** — `src/api/http-client.ts` (Bearer token read directly from SecureStore) |
| Error handling | `src/api/api-error.ts` — typed `ApiError` + message sanitizer |
| Requests | `src/api/requests.ts` + `src/hooks/use-create-request.ts` → `POST /api/mobile/v1/requests` (Bearer + `Idempotency-Key`) |
| Maps | **`react-native-maps` (`1.28.2`)** via `PROVIDER_GOOGLE`, driven by the `react-native-maps` config plugin (intentional controlled override; Expo Go cannot render marker/basemap layers — recorded, not a code defect) |
| Location | **`expo-location`** behind the single shared `UserLocationProvider` |
| Splash | `expo-splash-screen`, held by the auth-ready gate |
| Static config | `app.json` |
| Dynamic config | `app.config.ts` — re-emits `app.json` (spread) and adds the env-driven Maps plugin |
| Env | `.env` (gitignored) + `.env.example`; `EXPO_PUBLIC_*` for client-visible values |
| Application IDs | `android.package = com.yamak.assist`, `ios.bundleIdentifier = com.yamak.assist` |
| Icons/animation | `@expo/vector-icons` (via Expo), `react-native-svg`, `Animated` (no new deps without approval) |

### 2.1 Explicitly NOT part of the current architecture

These were legacy/CLI choices. They are **NOT** required, NOT to be introduced, and must not be
recreated "for fidelity":

- ❌ React Native CLI / bare RN project creation
- ❌ `NavigationContainer`, `createStackNavigator`, `createDrawerNavigator`, `createBottomTabNavigator` as the required architecture
- ❌ `DrawerNavigator` package architecture
- ❌ Zustand (legacy used it; the rebuild does not)
- ❌ Axios (legacy used it; the rebuild uses `fetch`)
- ❌ `react-native-config` (superseded by `app.config.ts` + `.env`)
- ❌ `ScreenNames.ts` route-name constants
- ❌ Android flavor plumbing (`com.yamak.mobapp` / `mobstaging` / `mobdev`) as a current requirement
- ❌ Release signing with the debug keystore
- ❌ Manually created/edited `ios/` or `android/` directories

These may appear **only** under headings marked **Historical CLI plan / Legacy implementation /
Superseded decision**.

---

## 3. THE MOST IMPORTANT RULE — LEGACY IS THE BEHAVIORAL SOURCE OF TRUTH

### Legacy `yamak-mobile` **IS** source of truth for:

- functionality and business behavior
- screens and screen composition
- user flows and navigation *behavior*
- API contracts (endpoints, params, envelopes, envelopes' quirks)
- validation rules
- assets, branding, and content/copy
- required native capabilities (Maps, notifications, chat, social sign-in)

### Legacy `yamak-mobile` is **NOT** source of truth for:

- package versions
- navigation implementation
- state-management library choice
- old React Native architecture
- deprecated native configuration
- obsolete workarounds (e.g. hardcoded localhost IPs, debug-keystore release builds, committed API keys)

> **Current Expo / React Native official documentation is the technical authority.**

**The goal is FUNCTIONAL PARITY with legacy Yamak — not identical architecture.**

---

## 4. CURRENT IMPLEMENTATION STATUS — VERIFIED 2026-11-03

> Only what is proven is recorded. Anything not listed here is NOT implemented.
> Mobile baseline: branch `main`, HEAD **`a6ec5ac7be61e54f790221fe9438d9d73108a5b2`** (decision-closure starting HEAD).
> (Previous recorded baseline `253dc04` — `feat(requests): add mobile service request workflow` — is
> superseded by the roadmap-alignment commit; the feature commits `50e9c67` (B1) and `253dc04`
> (B2.3) remain part of HEAD.)

### 4.1 FOUNDATION — DONE

| Item | Status |
|---|---|
| Expo migration complete (`YamakMobileNew` → `YamakExpoNew`) | ✅ DONE — see `EXPO-MIGRATION.md` |
| Expo Router active (file-based routes, typed routes) | ✅ DONE |
| Theme foundation implemented (`src/theme/*`: colors, spacing, radius, typography, interaction) | ✅ DONE |
| API client implemented (`src/api/http-client.ts`, `config.ts`, `api-error.ts`, feature modules) | ✅ DONE |
| SecureStore auth persistence implemented (`src/auth/auth-storage.ts`) | ✅ DONE |
| Auth restore loading gate (splash held until session status resolves) | ✅ DONE |
| App identifiers set (`com.yamak.assist` both platforms) | ✅ DONE |
| Dynamic config with env-driven Google Maps keys (`app.config.ts`) | ✅ DONE |

### 4.2 AUTH + AUTHENTICATED SHELL — DONE, PHASE A CLOSED

| Item | Status |
|---|---|
| Register screen | ✅ DONE |
| Email OTP UI + verification | ✅ DONE |
| Session persistence | ✅ DONE (SecureStore) |
| Session / auth gate for `(app)` + startup + `/register` | ✅ DONE (A1) |
| Email OTP → authenticated app transition (no dead end) | ✅ DONE (A2) |
| Home route inside the authenticated shell | ✅ DONE (A3) |
| Profile Hub tab (`SCREEN-016`) + logout | ✅ DONE (A4) |
| Bottom-tabs layout | ✅ DONE (A5) |
| First-launch onboarding gate (backend-managed) | ✅ DONE (A6) |
| Drawer / side menu | ✅ DONE (A7) |
| **Phase A (A1–A7)** | ✅ **CLOSED** |

### 4.3 HOME — DONE (mounted)

| Item | Status |
|---|---|
| Services section implemented (`GET /services`) | ✅ DONE |
| Adds carousel implemented (`GET /adds`) | ✅ DONE |
| Location-aware vehicles implemented (`GET /vehicles` + shared location provider) | ✅ DONE |
| Approved Home design work exists | ✅ DONE — `docs/rebuild/approve-ui/home/`, `ViewMap.tsx` radar card implemented |
| Mounted by the authenticated Home screen | ✅ DONE (Phase A / A3) |

### 4.4 MAP — COMPLETE

| Item | Status |
|---|---|
| Approved Map implementation complete | ✅ DONE |
| Native Development Build verified | ✅ DONE (Android dev build running) |
| Google basemap verified | ✅ DONE |
| Location context implemented | ✅ DONE |
| Custom user marker verified | ✅ DONE |
| Custom vehicle markers verified | ✅ DONE |
| Haversine distance implemented | ✅ DONE (client-side km; backend Euclidean `distance` never rendered) |
| Recenter / Layers / Traffic implemented | ✅ DONE |
| Marker → Vehicle Details implemented | ✅ DONE |
| Commit checkpoint | `143bc8d feat(map): complete approved map UI and native verification` |

### 4.5 ALL VEHICLES — DONE (B1 CLOSED)

| Item | Status |
|---|---|
| Route `/vehicles` + list screen + pagination | ✅ DONE (B1.1–B1.8) |
| Home → All Vehicles → Vehicle Details navigation | ✅ DONE |
| Runtime + small-screen verification | ✅ DONE |
| Commit | `50e9c67 feat(vehicles): apply approved all vehicles UI` |
| Known non-blocking caveat | On the load-more **failure** path a single fling can emit two identical `page=2` GETs (no duplicate rows, no user-visible effect). Unchanged pre-existing guard behaviour. |

### 4.6 VEHICLE DETAILS + REQUEST WORKFLOW — PARTIAL (Phase B2, IN PROGRESS)

| Item | Status |
|---|---|
| Detail screen `/vehicle/[id]` (approved UI) | ✅ DONE |
| Services + contact (Call / WhatsApp) + Share + Other Vehicles | ✅ DONE |
| Multi-service selection on Vehicle Details | ✅ DONE (B2.3) |
| Authenticated create request — `POST /api/mobile/v1/requests` | ✅ DONE (B2.3, commit `253dc04`) |
| Idempotency: UUID v4 key, payload fingerprint, replay, 409 on same-key/different-payload | ✅ DONE (B2.3 + B2.4C backend `86cab6e`) |
| Runtime verification (submission, DB proof, rapid-tap, retry, replay, 409) | ✅ DONE (B2.4 / B2.4C) |
| **Customer coordinates in the request** | ❌ **NOT IMPLEMENTED** — now mandatory (REQ-DEC-003) → B2.5B–D |
| **Channel (`app` / `whatsapp` / `phone`)** | ❌ **NOT IMPLEMENTED** → B2.5B–D |
| **Tracked lifecycle statuses** | ❌ **NOT IMPLEMENTED** (today the server sets `active`) → B2.5A–D |
| **Status history** | ❌ **NOT IMPLEMENTED** → B2.5B–D |
| **WhatsApp / phone → tracked request** | ❌ **NOT IMPLEMENTED** (today they only hand off externally) → B2.5A–D |
| **My Requests (list + details)** | B3.3 data layer + B3.4 list + B3.5 details **IMPLEMENTED / PUSHED**; B3.6 real-backend + Android verification **COMPLETE / PASS WITH DOCUMENTED LIMITATIONS**; B3.7 review **COMPLETE / FINDINGS** and accepted medium fixes **B7-01 / B7-02 / B7-05 COMPLETE**; B3.8 design review **COMPLETE / PARTIAL REFERENCES**; B3.9 approved UI **COMPLETED (D1–D9 OWNER APPROVED)**; B3.10 **COMPLETED / PASS WITH DOCUMENTED LIMITATIONS** |
| **Dashboard request tracking** | ❌ **NOT IMPLEMENTED** → B2.5E |
| **Provider lifecycle actions** | ❌ **FUTURE** (deliberately out of the MVP queue) |

### 4.7 Everything else

Not listed above is **not implemented**. Do not infer features from the legacy app, from
`docs/rebuild/new-ui/`, or from screenshots.

---

## 5. CURRENT EXECUTION PLAN

### 5.0 At a glance

| Phase | Status |
|---|---|
| **A** — Authenticated app shell (A1–A7) | ✅ **CLOSED** |
| **B** — Core features | 🔄 **IN PROGRESS** — **B5.8-A source accepted; B5.8-C.0 source checkpoint; runtime UAT deferred (8 BLOCKED); B5.8-C final closure pending** |
| **C–G** (old phase letters) | **SUPERSEDED** — replaced by the Phase B feature numbering in §5.2 (see §5.6) |

#### Historical checkpoint — 2026-12-06 (B5.8-A; superseded by B5.8-C.0)

B5.8 Delete Car analysis was owner-accepted on 2026-12-06 with all eight decisions DC-01…DC-08
approved. B5.8-A (frontend-only implementation) is complete and source-level reviewed; runtime
UAT has not been executed. The separate 2026-12-06 B5.7 closure checkpoint below is retained as
history.

| Scope | Current status |
|---|---|
| B5.1–B5.6 | Completed/accepted within their approved scopes; B56-09 remains NOT VERIFIED. |
| B5.7 analysis / B5.7-A | Completed; API foundation pushed at `162454d31cb63f04f28dd634eaee789655a420bf`. |
| B5.7-B Add Car implementation | Implemented / static verified; owner-accepted through B5.7-C. |
| B5.7-C manual UAT (executed 2026-11-29) | Completed: 4 PASS / 0 FAIL / 1 NOT VERIFIED / 0 BLOCKED; no confirmed defect. |
| B5.7 owner acceptance (2026-12-06) | Completed — Owner Accepted with Documented Limitation; Git closure authorized. |
| B5.8 Delete Car analysis | Completed and owner-accepted 2026-12-06 (read-only; no Backend change). |
| B5.8-A Delete Car implementation | **Implemented / static reviewed — awaiting owner review and runtime UAT.** |
| B5.8-B runtime UAT | Not started (requires separate authorization). |
| B5.8-C documentation / Git closure | Not started. |
| Edit Car, Car Details, final My Cars design, B6 | Not started / design not approved. |

Approved decisions: DC-01 reuse `DELETE /api/mobile/v1/user-cars/{id}` with no Backend change;
DC-02 native `Alert.alert`; DC-03 trash-icon action; DC-04 neutral 404 + refresh; DC-05
`Car deleted.`; DC-06 serialize Add/Save and Delete; DC-07 accept soft-delete retention with no
in-app restore; DC-08 preserve the existing empty state.

B5.8-A modified exactly four files: `src/api/user-cars.ts` (typed `DeleteMyCarResponse` +
`deleteMyCar` over existing `apiDelete`), `src/api/index.ts` (barrel exports),
`src/hooks/use-my-cars.ts` (`refreshAfterCreate` → `refreshAfterMutation`, behavior unchanged), and
`src/app/(app)/my-cars.tsx` (accessible trash action, exact confirmation copy, shared synchronous
mutation guard, truthful 401/403/404/network handling, success/neutral notices, post-delete
coalesced refresh, confirmed-deleted filtering, and delete-specific pending states). Source-level
review verifies the route/ID, no pre-confirmation or post-cancel request, Add/Delete serialization,
and unchanged Add Car validation. `git diff --check` passes; only the four authorized files differ.

Runtime verification remains outstanding: no build, lint, automated test, HTTP request, database
access or UAT was performed. B5.8-B must cover DU-01 confirmation gating, DU-02 confirmed delete,
DU-03 last-car empty state, DU-04 pending/duplicate protection (likely NOT VERIFIED, matching the
B5.7-C TC-04 evidence limitation), DU-05 stale/404 handling, DU-06 refresh-failure separation,
DU-07 Add Car regression, and DU-08 accessibility. B5.7-C TC-04 remains NOT VERIFIED; B56-09
remains NOT VERIFIED. The final visual My Cars design remains unapproved; Edit/Details and B6 are
not started. Git publication is deferred to B5.8-C.

#### Historical checkpoint — 2026-12-06 (B5.7 closure; superseded by B5.8-A)

B5.7-C owner acceptance and final scoped Git closure (historical record). The 2026-11-29 checkpoint
below is retained as history.

| Scope | Current status |
|---|---|
| B5.1–B5.6 | Completed/accepted within their approved scopes; B56-09 remains NOT VERIFIED. |
| B5.7 analysis / B5.7-A | Completed; API foundation pushed at `162454d31cb63f04f28dd634eaee789655a420bf`. |
| B5.7-B Add Car implementation | Implemented / static verified; owner-accepted through B5.7-C. |
| B5.7-C manual UAT (executed 2026-11-29) | Completed: 4 PASS / 0 FAIL / 1 NOT VERIFIED / 0 BLOCKED; no confirmed defect. |
| B5.7 owner acceptance (2026-12-06) | Completed — Owner Accepted with Documented Limitation; Git closure authorized. |
| Delete/Edit/Details UI, final My Cars design, B6 | Not started / design not approved. |

| UAT case | Result |
|---|---|
| TC-01 — Cancel and reopen | PASS |
| TC-02 — Form validation without creation POST | PASS |
| TC-03 — Exactly one UI-created car | PASS |
| TC-04 — Pending and duplicate submission protection | NOT VERIFIED |
| TC-05 — List refresh, ownership and server defaults | PASS |

TC-04 remains NOT VERIFIED because delivery of a second touch while the first request was
pending could not be conclusively established. That is an evidence limitation — neither a
PASS nor a confirmed defect. The earlier B56-09 NOT VERIFIED limitation is preserved.

Cleanup evidence (previously reported; not repeated in this closure): test car ID 3
physically removed; original zero-car baseline restored including soft-deleted records;
temporary token ID 47 revoked; existing tokens 41 and 42 preserved; test SecureStore
credentials cleared; application restarted unauthenticated; temporary test artifacts
removed; existing services and required environment infrastructure preserved.

Final closure: only `src/app/(app)/my-cars.tsx`, `src/hooks/use-my-cars.ts`,
`PROJECT_CONTEXT.md` and `docs/rebuild/REBUILD-PLAN.md` are committed with
`feat(b5): add car creation flow with validation and refresh` and pushed non-force to
`origin/main`; the external `B5.7-C_MANUAL_UAT_REPORT.md` remains outside Git. No product
code was changed in this closure; Backend/Legacy and `src/app/register.tsx` are untouched.
The closure commit SHA is recorded in the final closure report. Next: await the next
owner-authorized scope; do not start Delete/Edit/Details, final design work or B6.

#### Historical checkpoint — 2026-11-29 (B5.7-B; superseded by the 2026-12-06 acceptance)

Synced with the supplied `YAMAK_LIVE_PROJECT_PLAN_2026-11-09 (3).md` latest B5.7-B
checkpoint and the local canonical context/report. The attachment is a reference snapshot;
its historical task prompts and Git policy do not authorize actions in this documentation task.

| Scope | Current status |
|---|---|
| B5.1–B5.5 | Completed within their approved scopes. |
| B5.6 | Completed — PASS WITH DOCUMENTED LIMITATIONS; 9 PASS / 0 FAIL / 1 NOT VERIFIED / 0 BLOCKED. B56-09 remains NOT VERIFIED. |
| B5.7 analysis | Completed; external read-only analysis report retained. |
| B5.7-A | Implemented / static verified and pushed at `162454d31cb63f04f28dd634eaee789655a420bf`. |
| B5.7-B | Implemented / static verified locally; four permitted files unstaged, no commit/push. Runtime NOT TESTED; owner review pending. |
| Delete/Edit/Details UI, final My Cars design, B6 | Not started / design not approved. |

B5.7-B static evidence: focused ESLint and diff check passed; TypeScript has only the known
unrelated `/explore` TS2322 baseline. No Android acceptance follows from static checks.
Next gate: owner reviews the existing diff and `B5.7-B_FINAL_REPORT.md`, then separately
authorizes bounded manual UAT, including any test session/car writes and verified cleanup.
Git closure also needs separate authorization. No runtime, code, staging, commit or push
is authorized by this synchronization. Older status tables and dated entries below are
historical where they conflict with this checkpoint or the latest canonical context.

### 5.1 PHASE A — AUTHENTICATED APP SHELL — **CLOSED** (historical, do not re-open)

| # | Task | State |
|---|---|---|
| A1 | Session gate for the `(app)` group | ✅ DONE |
| A2 | Email OTP → authenticated app transition | ✅ DONE |
| A3 | Home tab | ✅ DONE |
| A4 | Profile Hub tab (`SCREEN-016`) + logout | ✅ DONE |
| A5 | Bottom-tabs layout | ✅ DONE |
| A6 | First-launch onboarding gate (backend-managed) | ✅ DONE |
| A7 | Drawer / side-menu (approved UI) | ✅ DONE |

> Retained only as the closure record. Phase A work must not be re-scoped or rebuilt.

### 5.2 PHASE B — FEATURE WORK — **CURRENT**

#### B1 — All Vehicles — ✅ **CLOSED**
Commit `50e9c67`. See §4.5.

#### B2 — Vehicle Details + **tracked request workflow** — historical status snapshot

| Step | Scope | State |
|---|---|---|
| B2.1–B2.2 | Security / eligibility / idempotency foundation, v2 contract work | ✅ DONE |
| B2.3 | Mobile multi-service selection + authenticated create request | ✅ DONE (`253dc04`) |
| B2.4 | Actual mobile runtime verification | ✅ DONE (PASS with recorded scope limits) |
| B2.4C | Idempotency conflict → HTTP 409 repair + re-verification | ✅ DONE (backend `86cab6e`) |
| **B2.5** | Code review / learning gate | ✅ **COMPLETE (review only — triggered the requirements loop below)** |
| **B2.5A** | **Request Lifecycle + Channel Analysis** | ✅ **COMPLETE / DECISIONS APPROVED** |
| B2.5B | Backend Request Model Extension (vehicle, channel, coordinates, history, fixed reason catalog + multi-select transition reasons) | **Historical: NOT STARTED at this checkpoint; not the current next step** |
| B2.5C | Canonical contract update (evolves the single canonical v1 endpoint; no Request v2 API) | ⏳ Blocked on B2.5B |
| B2.5D | Mobile integration update (location-gated create for all channels) | ⏳ Blocked on B2.5C |
| B2.5E | Dashboard request tracking | ⏳ Blocked on B2.5C |
| B2.5F | Request-tracking runtime verification | ⏳ Blocked on B2.5D + B2.5E |
| B2.6 | Design review | ⏳ Blocked on B2.5F |
| B2.7 | Approved UI implementation | ⏳ Blocked on B2.6 |
| B2.8 | Final verification + commit | ⏳ Blocked on B2.7 |

**Why B2 grew:** B2.5's review surfaced a genuine **requirements change** (not a past defect):
every YAMAK-initiated contact must become a **tracked request**, and every tracked request needs
customer coordinates. B2.3/B2.4 were correct **for the contract that existed then** ("location not
required"); that contract is now **SUPERSEDED**. The re-scoped sequence above is the approved way
to absorb the change without pretending the earlier work was wrong.

##### B2.5A — Request Lifecycle + Channel Analysis — ✅ COMPLETE / DECISIONS APPROVED

Analysis verdict supplied by the approved closure brief: **B2.5A ANALYSIS PASS — READY FOR BUSINESS DECISIONS**.
Decisions closed 2026-11-04; authoritative record and full reason catalog:
`PROJECT_CONTEXT.md` §B2.5A DECISION CLOSURE. No implementation in this closure.

##### B2.5B–B2.5F — delivery sequence

- **B2.5B — Backend Request Model Extension.** Add vehicle_id, channel, latitude/longitude;
  replace active for new rows; historical compatibility/backfill; status-history structure;
  fixed reason catalog + multi-select history-reason relationship; model/casts/relationships,
  indexes/constraints, migration safety and tests. Excludes Mobile API payload implementation,
  location UI, handoff code, Dashboard/My Requests UI, provider auth and notifications.
  **A migration is created only when explicitly approved in that task** — see
  the global migration rule.
- **B2.5C — Canonical contract update.** `POST /api/mobile/v1/requests` accepts the channel and the
  mandatory coordinates, validates them, keeps atomic create/replay, and extends the fingerprint so
  channel joins user + vehicle + driver + sorted services in fingerprint v2. Latitude/longitude
  are persisted but excluded from attempt identity: GPS jitter must not create retry duplicates.
  Dedicated Mobile Request Resource replaces conceptual dependence on Dashboard serialization.
  This **evolves the existing canonical v1 endpoint only**. It must not introduce, activate or
  maintain a separate `POST /api/mobile/v2/requests` contract. The current disabled v2 POST route
  (404) is legacy scaffolding; its removal belongs to a later explicitly approved consolidation.
- **B2.5D — Mobile integration update.** All three channels create a tracked request **before** any
  external handoff; refresh through the single shared UserLocationProvider before each new request.
  No stale memory reuse or fake coordinates. No valid location means no request. Failed external
  handoff retains contact_initiated, shows an error, creates no automatic duplicate/status/history event.
- **B2.5E — Dashboard request tracking.** Admin can list and inspect tracked requests: channel,
  customer, provider/driver, vehicle, company/branch, services, status, coordinates, history, fixed
  selected reasons and timestamps (admin authorization). One controlled domain/service path enforces
  allowed transitions, reason validation and history persistence; no arbitrary request->update(status).
- **B2.5F — Runtime verification.** Prove each channel end-to-end, DB truth, location blocking,
  privacy, and dashboard visibility. No code review substitutes for runtime proof.

#### B3 - My Requests - **B3.3 + B3.4 + B3.5 + B3.6 COMPLETE; B3.7 REVIEW + MEDIUM FIXES COMPLETE; B3.8 DESIGN REVIEW COMPLETE; B3.9 APPROVED UI COMPLETED; B3.10 COMPLETED / PASS WITH DOCUMENTED LIMITATIONS**

New official Phase B feature: the authenticated user can see **their own** tracked requests
(app, WhatsApp, and phone), with a list and a details view. Provisional plan (titles may be
refined in B3.1 analysis; **the order is fixed**):

| Step | Scope |
|---|---|
| B3.1 | Legacy "my requests" analysis + current read-contract inventory (owner-scoped reads only) |
| B3.2 | Read-contract decision: list/detail, pagination, status vocabulary, channel field |
| B3.3 | Data layer: API module + hook (typed, owner-scoped, no global store) |
| B3.4 | Functional **My Requests list** screen + real entry point |
| B3.5 | Functional **request details** screen (status, channel, services, timestamps, location shown only as allowed) |
| B3.6 | Runtime verification (all three channels visible, correct ownership filtering) — **COMPLETE / PASS WITH DOCUMENTED LIMITATIONS** |
| B3.7 | Code review / learning gate — **COMPLETE / FINDINGS**; accepted medium findings **B7-01 / B7-02 / B7-05 FIXED** |
| B3.8 | Design review (design source must be approved before UI work) — **COMPLETE / NO DEDICATED APPROVED REFERENCE** |
| B3.9 | Approved UI implementation — **COMPLETED / D1–D9 OWNER APPROVED, O1–O3 DEFERRED** |
| B3.10 | Final verification + commit — **COMPLETED / PASS WITH DOCUMENTED LIMITATIONS**: authenticated on-device acceptance executed with owner-approved temporary tokens (IDs 4/5); list, details, pagination, 401/404 and Owner A/B isolation PASS; no product defect; TalkBack gestures, spinner frames and long-text wrapping NOT VERIFIED at runtime |

**B3.3 / B3.4 / B3.5 closure:** B3.3 owner-scoped v1 reads and the Expo API/hook layer were
implemented, committed and pushed in the backend and Expo repositories respectively; POST creation
was preserved unchanged. B3.4 added the protected `src/app/(app)/my-requests.tsx` list route and a
single Profile Hub entry, with no Drawer/tab redesign and no detail-hook call from the list. B3.5
added the protected `src/app/(app)/my-requests/[id].tsx` detail route, connected list rows to it via
typed Expo Router navigation, and reused `useMyRequestDetails()` exclusively. Only the approved
customer detail allowlist is rendered; internal actor/reason/transition/idempotency/admin fields are
never referenced, coordinates are shown only when actually returned, and no status controls or
phone/WhatsApp launch actions exist. Shared labels/date/service/vehicle formatting lives in
`src/utils/my-request-display.ts`.

Runtime verification on an Android emulator with a **local mock stub** of the B3.3 read contract
observed: protected deep-link redirect to `/login`, Profile Hub entry navigation, list loading,
non-empty, empty, error + Retry, pull-to-refresh and Previous/Next pagination; three rapid Next
taps produced exactly one page-2 request. B3.5 verification covered list-to-details navigation for
`Request #901`, `GET /api/mobile/v1/requests/901 auth=present` in the mock log, loading, success,
missing-field fallbacks without fabricated coordinates, HTTP 404, generic error + Retry,
pull-to-refresh, back navigation, public timeline and absence of injected sensitive fields in UI
dumps. A 401 response invoked the existing sign-out/redirect flow. No production endpoint or real
request record was used. Pre-existing, unrelated check findings (the `app-tabs.web.tsx` TypeScript
route error and two `react-hooks/set-state-in-effect` ESLint findings in `use-my-requests.ts`) are
recorded, not hidden.

**B3.6 real-backend and Android runtime verification is COMPLETE / PASS.** The approved local target
was `127.0.0.1:3306/yamak_integration_test` with `APP_ENV=local`; PHPUnit stayed isolated on
`yamak_test_disposable`. Two minimum-privilege local principals were provisioned for fixture writing
and API verification, least-privilege enforcement re-passed, the approved synthetic manifest contained
89 rows, and the real Laravel API passed 47/47 checks. A local Expo dev build on `emulator-5554`
verified owner-scoped list/detail, all three channels and six statuses, pagination, A/B isolation,
cross-owner not-found, and error/retry against the real local API. Empty-state UI was **NOT VERIFIED**
and 403 was **UNVERIFIED by design**; the earlier environment/audit reports remain historical. See
`B3.6_FINAL_RUNTIME_ACCEPTANCE_REPORT.md` in the workspace root for full evidence and limitations.

**B3.6-E environment recovery audit (read-only):** the immediate config blocker is confirmed, and
`phpunit.xml` is correctly isolated on `yamak_test_disposable`. Read-only metadata shows that
`service_requests` previously held rows (auto-increment `19`) but now has none; the exact cause,
actor, and time are **UNKNOWN** because general/binary logging is off and no backup or destructive
SQL was found. One active AppUser exists, but both stored tokens are dashboard-only and no
`mobile`-ability token exists. Environment recovery is **READY** as a proposal, test data readiness
is **BLOCKED**, B3.6 runtime is **STILL BLOCKED**, and no B3.6 runtime PASS is claimed. See
`B3.6_ENVIRONMENT_RECOVERY_REPORT.md`.

**B3.6-F development config recovery:** the local ignored `.env` now resolves `mysql` at
`127.0.0.1:3306/yamak_integration_test`; only `DB_DATABASE` changed, and credentials, host, port,
`APP_ENV`, and `phpunit.xml` were preserved. PHPUnit continues to target `yamak_test_disposable`.
Configuration correction and environment separation are **PASS** by configuration inspection only:
no HTTP request, database query/write, migration, seed, PHPUnit run, or fixture/user/token creation
was performed. B3.6 real runtime remains **STILL BLOCKED** because no suitable mobile-ability token,
request data, or cross-user fixtures exist, and Request #2 disappearance remains unexplained. See
`B3.6_CONFIG_RECOVERY_REPORT.md`.

**B3.6-G1 integration DB safety audit (read-only):** an identity gate confirmed `local` / `mysql` /
`127.0.0.1:3306/yamak_integration_test` before any inspection; `yamakdb`, `yamakdb_prod_test`, and
Production were never contacted. Read-only metadata/SELECT queries found 1 active AppUser, 2
dashboard-only tokens and 0 `mobile` tokens, 0 service requests (auto-increment `19`), 0
lifecycle/idempotency rows, and 0 soft-deleted records. Privileges are `ALL PRIVILEGES ... WITH GRANT
OPTION` (DROP/DELETE/ALTER all permitted); `SeedMongoDumpCommand.php:89-132` can truncate 29 core
tables with no environment guard; committed `phpunit.xml` (mysql / `yamak_test_disposable`)
contradicts `TestingEnvironmentGuardTest` (sqlite in a temp dir) and no fail-closed DB-name guard
exists. No recent backup, documented restore, or rehearsal was found; general/binary logging is off.
Auth route side effects, FK cascades, 50 FKs, 0 triggers/events, and an idle scheduler were reviewed.
A design-only fixture manifest (2 synthetic owners, 2 scoped short-lived mobile tokens, max 87 rows,
no existing record modified, notification-free, ID-based rollback) was proposed but **not created**.
Verdicts: DATABASE SAFETY **PARTIAL**, BACKUP READINESS **NOT VERIFIED**, FIXTURE CREATION
**BLOCKED**, B3.6 REAL RUNTIME **STILL BLOCKED**. No write, migration, seeder, PHPUnit, auth call,
HTTP POST, or device test was performed. See `B3.6_G1_INTEGRATION_DB_SAFETY_AUDIT.md`.

**B3.6-G1R source safety hardening (static only):** the two destructive entry points now fail closed
on effective configuration. `app/Support/DatabaseSafety.php` rejects `yamak_integration_test`,
`yamakdb`, `yamakdb_prod_test`, any `prod`-like name, and missing/ambiguous config. The legacy import
command calls the guard before path checks, BSON conversion, cleanup or writes; it requires
`APP_ENV=local`, MySQL on local host with the dedicated `yamak_import_disposable` name,
`YAMAK_IMPORT_ALLOW=1`, a matching `YAMAK_IMPORT_DATABASE`, and for `--clean` both
`YAMAK_IMPORT_ALLOW_DESTRUCTIVE=1` and `--force`. FK checks are restored in `finally` after truncation.
PHPUnit is guarded in `tests/bootstrap.php` before any test loads and in
`tests/TestCase::createApplication()` before `RefreshDatabase` traits can migrate. The stale
sqlite-only guard test was reconciled to the two approved disposable strategies without changing
`phpunit.xml` (no silent database switch). `php -l` passed on all 7 changed/new PHP files and
`git diff --check` passed. Verdicts: IMPORT COMMAND GUARD **PASS**, PHPUNIT PRE-EXECUTION GUARD
**PASS**, STATIC VERIFICATION **PASS**, DATABASE BACKUP **NOT VERIFIED**, FIXTURE CREATION
**STILL BLOCKED**, B3.6 REAL RUNTIME **STILL BLOCKED**. PHPUnit and the import command were NOT
EXECUTED; no DB connection, query, migration, seed, or write occurred. The fully privileged DB
account and absent verified backup remain unresolved. See `B3.6_G1R_SAFETY_HARDENING_REPORT.md`.

**B3.6-G1S safety readiness review (read-only):** the G1R guards correctly refuse forbidden DB
names and `phpunit.xml` remains on `yamak_test_disposable`, but source readiness is **PARTIAL**:
provider bootstrap precedes the guard (no direct DB query found), MySQL host/port are unchecked,
`DATABASE_URL` is parsed after the guard reads config, only the default connection is validated, and
runtime `config()->set()`/`DB::purge()` mutations are not re-checked. Backup readiness is **BLOCKED**:
no Yamak/MySQL dump, no backup script, no documented or rehearsed restore; cutover docs leave
rehearsal open and `log_bin`/`general_log` are off. Privilege readiness is **BLOCKED**: the effective
grant is still `ALL PRIVILEGES ON *.* ... WITH GRANT OPTION`; a separate development, read-only,
administration and disposable test-runner account model was proposed without execution. The 87-row
fixture manifest was reviewed with prerequisites, direct token insertion with short expiry, no
auth-endpoint or notification calls, `B36G1_OWNER_A/B` markers, ID-based FK-safe rollback and required
backup/restore evidence. Verdicts: SOURCE GUARD **PARTIAL**, BACKUP **BLOCKED**, PRIVILEGE
**BLOCKED**, FIXTURE CREATION **STILL BLOCKED**, B3.6 RUNTIME **STILL BLOCKED**. No DB write,
privilege change, backup, PHPUnit run, or fixture/token creation occurred. See
`B3.6_G1S_SAFETY_READINESS_REPORT.md`.

**B3.6-G1U backup and isolated restore rehearsal:** an identity gate confirmed `APP_ENV=local`,
`mysql`, `127.0.0.1:3306/yamak_integration_test` with no `DATABASE_URL`/`DB_SOCKET` before any
backup. A consistent, access-restricted logical backup was created outside Git (60,239 bytes,
SHA-256 `cd15961...6a77a`) using `mysqldump --single-transaction --quick --no-create-db --routines
--triggers --hex-blob`; content scanning found no `CREATE DATABASE`, `USE`, privilege-change or
redirect statements. The new scratch schema `yamak_restore_rehearsal_20261121_174518` was confirmed
absent before creation, then restored via `mysql --database=<scratch>` with no `--force`; exit code
0, empty stderr. Read-only verification matched 42 tables, 42 total rows, 50 foreign keys, identical
schema/FK fingerprints, 0 service requests, 1 AppUser and 2 tokens between source and scratch. Source
fingerprints before and after restore were identical. Events could not be enumerated because the
event scheduler is disabled, so `--events` was omitted; all other inspectable schema objects were
verified. Verdicts: BACKUP CREATED **PASS**, SCRATCH RESTORE **PASS**, BACKUP RECOVERABILITY
**VERIFIED**, SOURCE DATABASE PRESERVED **PASS**, PRIVILEGE READINESS **STILL BLOCKED**, FIXTURE
CREATION **NOT AUTHORIZED**, B3.6 REAL API RUNTIME **STILL BLOCKED**. No fixture/token/user was
created, no source record was modified, no migration/seed/PHPUnit run occurred, and no Production
database was accessed. Scratch schema and backup were retained with a separate cleanup plan. See
`B3.6_G1U_BACKUP_RESTORE_REPORT.md`.

**B3.6-G1T database guard hardening (source only):** the B3.6-G1S gaps were addressed in backend
source. `tests/bootstrap.php` now fails closed before `bootstrap/app.php`/Kernel boot with a raw-env
gate; `DatabaseSafety` validates effective MySQL host (`127.0.0.1`/`localhost`), port (`3306`) and
exact disposable database name, rejects unix-socket redirects, and resolves `DATABASE_URL` using
Laravel's `ConfigurationUrlParser` so conflicting scheme/host/port/database and query overrides are
refused before a connection is made. Named declared connections and every newly resolved connection
are validated via `assertNamedTestingConnectionsAllowed()` and a testing-only `SafeDatabaseManager`
hook in `makeConnection()` and `connectUsing()`; `Tests\TestCase` re-checks before each app instance
and in `tearDown()`. All `phpunit.xml` env entries use `force="true"`, with explicit host/port and
empty `DATABASE_URL`/`DB_SOCKET`. The approved `mysql`/`yamak_test_disposable` target, legacy
OpenCodeTemp sqlite, in-memory sqlite and import opt-ins were preserved — no silent DB switch.
Static verification: PHP lint, well-formed XML, 11/11 pure-logic acceptance/rejection cases,
`git diff --check` and secret scan all PASS. PHPUnit was **NOT EXECUTED**; runtime mutation coverage
is **PARTIAL** (already-cached connections and `DB::extend()` resolvers cannot be retroactively
controlled by application code), so least-privilege MySQL grants remain the definitive control and
are **STILL BLOCKED**. Verdicts: SOURCE GUARD IMPLEMENTATION **PASS (with documented runtime
limitation)**, STATIC VERIFICATION **PASS**, RUNTIME TESTS **NOT EXECUTED**, FIXTURE CREATION **NOT
AUTHORIZED**, B3.6 REAL API RUNTIME **STILL BLOCKED**. See `B3.6_G1T_GUARD_HARDENING_REPORT.md`.
**B3.6 is CLOSED after final runtime acceptance.** It remains **CLOSED / COMPLETED** and was not
reopened or rerun. The historical “Do not start B3.7” instruction was superseded by the explicit
B3.7 review-only request.

**B3.7 code review / learning gate + accepted medium fixes: COMPLETE.** Authoritative sources:
workspace-root `B3.7_MY_REQUESTS_CODE_REVIEW.md` (review) and `B3.7_MEDIUM_FINDINGS_FIX_REPORT.md`
(fix verification). Accepted fixes: **B7-01** test-only 404 envelope alignment; **B7-02** legacy v2
GETs reuse the customer-safe Mobile allowlist resources with v2 envelope/shape, owner scoping, auth
and fail-closed POST preserved; **B7-05** detail/error state is id-bound and the screen guards on
`detail.id === requestId`. Low findings **B7-03**, **B7-04** and **B7-06** remain documented but
unimplemented by decision. No Blocker, High or critical security finding. No global error handler,
migration, fixture, DB record or environment file was changed.

**B3.8 design review: COMPLETE (review only).** Authoritative report: workspace-root
`B3.8_MY_REQUESTS_DESIGN_REVIEW.md`. Verdicts: DESIGN REFERENCES **PARTIAL**, MY REQUESTS DESIGN
REVIEW **COMPLETE**, REQUEST DETAILS DESIGN REVIEW **COMPLETE**, DESIGN PROPOSAL **READY FOR OWNER
APPROVAL**. The approved `approve-ui/**` language and `src/theme/*` exist, including the close
All-Vehicles list and Vehicle Details precedents, but no dedicated approved My Requests or Request
Details design was found in local `approve-ui/**`, `new-ui/**` or elsewhere; `new-ui/**` remains
proposed and non-authoritative. The report documents current designs, differences, reusable approved
components, accessibility findings, owner decisions and a **PROPOSED — NOT APPROVED** specification.
No UI code, approved reference, backend code, migration, DB record or environment file was changed.
B3.6 remains closed and was not rerun.

**B3.9 approved UI implementation: COMPLETED.** The owner explicitly approved **D1–D9** of the B3.8
proposal; **O1–O3 are DEFERRED** and were not implemented. B3.8 §5 is the approved specification.
Authoritative report: workspace-root `B3.9_APPROVED_UI_IMPLEMENTATION_REPORT.md`. Modified UI files:
`src/app/(app)/my-requests.tsx` and `src/app/(app)/my-requests/[id].tsx`. D3 added ≥44dp pagination
buttons and a composite owner-safe card accessibility label; D1 replaced literal pressed opacity with
`interactionOpacity.pressed`; D2/D4/D5/D6/D7/D8 were already implemented and were preserved and
verified. Focused source verification: 14/14 checks passed. `npx tsc --noEmit` and `npx expo lint`
were executed; only pre-existing unrelated findings remain and no findings were reported in the two
modified screens. Android runtime verification was attempted but blocked by the installed standalone
build and the absence of a dev-only seeding route; no runtime pass is claimed. No backend, hook,
migration, fixture, DB, environment or approved-reference file was changed.

**B3.10 was executed and is COMPLETED / PASS WITH DOCUMENTED LIMITATIONS.** A genuine Expo dev
client loads from Metro on `emulator-5554`. Owner-approved temporary Sanctum sessions for AppUser
IDs `4` and `5` were provisioned through the debugger, and real authenticated on-device acceptance
returned PASS for My Requests list/cards/labels, pagination, pull-to-refresh settling, Request
Details binding/fields/lifecycle, 401 and 404 handling, and Owner A/B isolation. No product defect
was found. TalkBack gesture-level behaviour, transient spinner frames and runtime long-text
wrapping remain NOT VERIFIED (source-level PASS only). Authoritative report: workspace-root
`B3.10_FINAL_VERIFICATION_REPORT.md`. B3.10 is now closed at this status; do not reopen B3.6-B3.9
or attempt further runtime work without explicit authorization.

#### B4-B11 - FUTURE PHASE B ORDER (after B3)

<!-- B4.2/B4.3 canonical roadmap records: per §9 functional work preceded design
     review, so the proposed edit-profile UI is NOT approved. These records log
     status only; they do not authorize B4.4 or B5. -->

**B4.2 (functional Edit Profile) — IMPLEMENTED / STATIC VERIFICATION ONLY — AWAITING OWNER REVIEW.**
A protected read-only `/profile/edit` route was added under `(app)`, with a minimal authenticated GET
helper and exactly one new Profile Hub row. It renders Name/Phone/Email from `useAuth().user`, then
from `GET app-users/profile`, with loading, network-error + Retry, 401/403 and missing-value states.
Per §9 this is functional-only: the proposed edit-profile prototype is not approved, and no PATCH,
inputs, Save, photo/location, auth/session, backend/DB, migration, dependency or native work was
done. `npx tsc --noEmit` introduced no B4.2 error; `npx expo lint` reported no B4.2 finding (40
pre-existing unrelated problems remain). No runtime verification was performed; no runtime PASS is
claimed. This record does not reopen
B3 or alter §0.3's standing next step. **B4.3 was subsequently authorized and executed.**

**B4.3 (editable Name/Phone on the existing Edit Profile screen) — IMPLEMENTED / STATIC VERIFICATION
ONLY — AWAITING OWNER REVIEW.** Only `src/app/(app)/profile/edit.tsx` changed. Name and Phone are
local `TextInput` drafts initialized from `useAuth().user` and then from `GET app-users/profile`;
Email stays read-only. `initialValues`, `draft` and per-field `dirty`/`dirtyRef` are separate, so a
late GET response never overwrites an edited field, and Retry preserves edits. Phone uses
`keyboardType="phone-pad"`; no country-code or reformatting rules were added. Validation is limited
to the confirmed `nullable|string|max:255` contract (`maxLength` plus an inline length error). No
PATCH, Save, photo/location/extra fields, auth/session, backend/DB, migration, dependency or native
work was done. `npx tsc --noEmit` and `npx expo lint` introduced no B4.3 finding (only the previously
documented unrelated baseline remains), and `git diff --check` is clean. No runtime PASS is claimed.
**B4.4 must not start without explicit owner approval.** That explicit approval was subsequently
granted and B4.4 was executed; see the record below. B5 remains unapproved and was not started.

**B4.4 (save edited Name/Phone + refresh the authenticated user) — IMPLEMENTED / STATIC VERIFIED —
AWAITING OWNER REVIEW.** Only the existing Edit Profile screen, the profile API contract and the
auth layer changed. `updateUserProfile()` reuses `apiPatch` against `app-users/profile` and sends
only fields whose current value differs from the loaded baseline; a deliberately cleared optional
field is sent as explicit `null`. Email, id, photo, location and all other fields are excluded. The
`success` envelope and returned Name/Phone are validated before the save is treated as successful.
`AuthProvider.updateUser()` persists the refreshed user through a new user-only SecureStore helper
that never writes the token key and never clears the session, then updates the in-memory user;
token, identity, email and other `RegisteredUser` properties stay intact. Save is gated on a loaded,
changed, valid draft with no request in flight; `savingRef` prevents duplicate submissions, errors
preserve the draft, 422 `errors.details` field messages are displayed, and a state epoch prevents a
late GET from overwriting a successful save. No PATCH was present in B4.2/B4.3, so this record adds
the write path only. `npx tsc --noEmit` and `npx expo lint` introduced no B4.4 finding (only the
previously documented unrelated baseline remains); `git diff --check` is clean. No JS test runner is
configured, so no focused automated tests were added. No runtime PASS, live probe, backend/DB work,
migration, dependency/native change or B5 work was performed. Authoritative report: workspace-root
`B4.4_FINAL_REPORT.md`.

**B4.5 Android runtime acceptance (2026-11-28) — FAIL.** The existing dev client on
`emulator-5554` authenticated as synthetic AppUser `4` against local `yamak_integration_test`, using
one temporary 24-hour `mobile` token through the approved in-memory debugger/SecureStore handoff.
Real UI GET/prefill, read-only Email, Name-only/Phone-only PATCH, explicit Phone null, unchanged
identity/email/token, Profile Hub refresh, persisted user after restart, reopening saved data and
late-GET draft protection passed. **B45-01:** with a real PATCH response delayed 30 seconds, Name
remained editable; newer text entered while Save was busy was silently replaced by the older saved
value when the response arrived. Acceptance stopped on this defect. No product code was modified.
Original Name/Phone were restored using normal Edit Profile Save and verified by a fresh profile
GET; emulator session credentials were removed, and the temporary DB token was not revoked.
Failure/retry/422, full TalkBack and deterministic in-flight duplicate-save coverage remain
NOT VERIFIED. Workspace-root report: `B4.5_FINAL_VERIFICATION_REPORT.md` (not staged).
Next requires owner authorization for a focused B45-01 fix, then remaining B4.5 acceptance.
B3 history remains unchanged and B5 was not started.

**B45-01 focused follow-up (2026-11-28) — FIXED / RUNTIME VERIFIED.** The original B4.5 FAIL,
16 PASS results and NOT VERIFIED limitations above remain historical evidence. The focused change
in `src/app/(app)/profile/edit.tsx` captures the submitted draft and per-field edit revisions,
updates the confirmed saved baseline/AuthProvider, preserves fields edited after submission and
recalculates dirty state. Newer unsaved changes keep Save available, hide the saved notice and
never trigger an automatic second PATCH. The single targeted Android retest passed: delayed PATCH
saved A, AuthProvider and SecureStore held A, the input retained B with Save enabled, and B was
sent/saved only on a later explicit Save. Original synthetic user 4 Name/Phone were restored by UI
Save and fresh GET; temporary session removed. One temporary 24-hour `mobile` token was issued and
left unrevoked. TypeScript retains only the existing `/explore` error; ESLint retains 35 errors /
5 warnings with no findings in the changed screen. No prior acceptance suite was repeated.
Next: remaining B4.5 failed-request draft preservation and retry/validation acceptance. Full
TalkBack and deterministic simultaneous duplicate-handler coverage remain unverified. B5 remains
unstarted. This follow-up supersedes the fix-pending next step above, without closing full B4.5.

**B4.5 remaining Android acceptance (2026-11-28) — COMPLETED / PASS WITH DOCUMENTED LIMITATIONS.**
Separate continuation, preserving the original FAIL, historical 16 PASS results and B45-01 fix
and Android PASS. On `emulator-5554` / local `yamak_integration_test`, synthetic user 4 passed
failed-PATCH error/draft/session preservation, no automatic retry, explicit Save retry without
duplicate PATCH, and GET failure/Retry with newer unsaved drafts retained. Connectivity failures
were real and reversible via removal/restoration of backend ADB forwarding. No fabricated server
response, scripted HTTP/security probe or product/backend change was made. No new defect observed.
HTTP 422 remains NOT VERIFIED because permitted Name/Phone input cannot naturally violate the
backend's nullable-string/max-255 validation without bypassing UI limits. Full TalkBack gestures
and deterministic simultaneous Save-handler invocation remain NOT VERIFIED. Original Name/Phone
restored by UI Save and fresh GET; temporary SecureStore session removed; one issued 24-hour
mobile token left unrevoked. This closes the remaining verification task with those limitations;
it supersedes the next-step text above. Next planned task: separately authorized B5 My Cars
analysis. B5 and B4 design work were not started. Workspace-root report records the full evidence.

**B5.1 / B5.2 follow-up (2026-11-28) — B5.2 IMPLEMENTED / VERIFIED (isolated automated evidence).**
Analysis history remains in workspace-root `B5.1_MY_CARS_ANALYSIS_REPORT.md`. The owner approved
404 for foreign/nonexistent cars. The existing backend DELETE handler now requires AppUser and
resolves the car through the authenticated user's `cars()` relation before soft-deleting it;
the existing successful resource/envelope and standard error envelope remain. GET/POST, routes,
validation, relationships, schema and shared authentication are unchanged. Focused SQLite-memory
tests: 5 tests / 28 assertions, no assertion failures/errors, with 5 PHPUnit risky warnings for
error/exception-handler removal. Syntax/diff checks passed; Pint controller findings match HEAD.
No persistent DB, MySQL acceptance, live API/device probe or token creation. Report:
workspace-root `B5.2_FINAL_REPORT.md`. Changes remain unstaged/uncommitted; no push. This does
not implement or accept the B5 frontend. Next requires owner review and separate B5.3 read-data
layer authorization. B5.3/B6 not started; previous analysis and B3/B4 decisions preserved.

**B5.2 final verification follow-up (2026-11-28).** Earlier isolated results above are preserved.
Temporary tracing of this same focused test class confirmed the existing global bootstrap installs
Laravel error/exception handlers before PHPUnit's snapshots. Each fresh test application adds its
handlers, and Laravel teardown clears the complete stacks; PHPUnit then reports removal of its
pre-test baseline handlers. No ownership-test or production correction is needed for this cause;
shared lifecycle changes remain outside this task. Final uninstrumented SQLite-memory result:
5 tests / 28 assertions, zero failures/errors, 5 risky tests with the same two handler messages
each. These are known teardown lifecycle issues, not failed ownership assertions; the suite is
not warning-free. PHP syntax/diff checks pass; Pint findings match baseline. No persistent DB,
live probe, auth/schema change or Expo application edit. Separate backend and Expo documentation
Git closure is authorized; details are in workspace-root `B5.2_FINAL_REPORT.md`. Next: review,
then separately authorized B5.3; no automatic frontend work.

Backend Git closure: `a701af0` — `fix(b5): enforce ownership on user car deletion` — pushed to
the verified backend `origin/main`. Expo plan documentation has its own separate scoped commit.

**B5.3 read-only API foundation (2026-11-28) — IMPLEMENTED / STATIC VERIFIED.** Only the typed
read module `src/api/user-cars.ts` and its barrel exports were added to application code.
`getMyCars(): Promise<MyCarsResponse>` calls shared authenticated `apiGet('user-cars')` for
`GET /api/mobile/v1/user-cars`; `data` is `MyCar[]`, with no list/metaData or pagination.
Fields/nullability match the inspected controller/model/schema. No public Vehicle type reuse,
hook, route, screen, navigation, mutation, backend/auth change or dependency. Static checks:
npx launcher blocked by existing Node configuration; direct TypeScript retains only known
`/explore` TS2322; direct ESLint retains 35 errors / 5 warnings, zero in changed API files.
Diff checks pass; no runtime/live API verification was performed or claimed. Prior B5.1/B5.2
records remain intact. Workspace-root report: `B5.3_FINAL_REPORT.md`. Next: owner review and
explicit B5.4 scope approval; proposed smallest increment is a read-only My Cars hook before
screen work. B5.4, My Cars screen and B6 were not started.

**B5.4 read-only data hook (2026-11-28) — IMPLEMENTED / STATIC VERIFIED.**
`src/hooks/use-my-cars.ts` exposes typed cars/loading/refreshing/error/empty plus refresh/retry,
using only existing `getMyCars()` and local state. Success envelope and direct-array data are
validated; malformed payloads are errors, not empty success. Same-session rows survive refresh
and refresh failure. Existing ApiError/401/403 behavior is retained. Auth context identity masks
old-account state immediately; scope cleanup ignores stale/unmounted completions; pending actions
are deduplicated within each active scope. StrictMode setup may issue another initial request;
the retired scope cannot apply its result. No cancellation/API/auth architecture change was added.
Static checks retain existing `/explore` TS2322 and 35 ESLint errors / 5 warnings, no hook findings;
npx launcher issue handled with the established direct Node fallback. Diff checks pass. No live
API or runtime verification, no screen/navigation/mutation/dependency. History above preserved.
Workspace-root report: `B5.4_FINAL_REPORT.md`. Next: owner review, then separately authorize
B5.5's functional read-only screen scope. B5.5/B6 not started; no prototype design approval.

**B5.5 read-only functional screen (2026-11-28) — IMPLEMENTED / STATIC VERIFIED.**
Approved functional route is `/my-cars` (`src/app/(app)/my-cars.tsx`), replacing the earlier
proposed `/profile/cars` route choice. Existing `(app)` auth/onboarding protection is inherited.
One useMyCars instance supplies FlatList data, loading/empty/error/refresh states; no duplicate
GET/data state or hook changes. Stable car.id keys; noninteractive cards display Make/Model/Year
(Not provided when null/blank), Type and Status only. Shared ApiErrorRow gives visible initial
and retained-list refresh errors with Retry. Pull-to-refresh uses the hook; Back returns through
history or safely to `/profile`. Exactly one Profile Hub My Cars row (`menu-my-cars`) targets
this route, preserving all other actions and the tab/drawer structure. No mutations, prototype
actions/fields, backend/auth/dependency changes or final design approval. Direct static checks:
known `/explore` TS2322 and 35 ESLint errors / 5 warnings remain, none in changed screens; npx
launcher remains blocked. Diff checks pass. Runtime/API/device acceptance NOT RUN. Report:
workspace-root `B5.5_FINAL_REPORT.md`. Next: owner review then separately authorize B5.6;
recommended smallest next task is targeted read-only Android acceptance. B5.6/B6 not started.

**B5.6 Android acceptance (2026-11-28) — BLOCKED at precheck.** Emulator `emulator-5554` is
online and the existing development-client package `com.yamak.assist` is installed. Neither
local backend 127.0.0.1:8000 nor Metro 127.0.0.1:8081 accepts TCP connections. The owner-directed
unavailable-backend stop condition was followed: no service start, installation, rebuild or
environment change. B56-01–10 all BLOCKED; counts 0 PASS / 0 FAIL / 0 NOT VERIFIED / 10 BLOCKED.
No runtime PASS/product defect claim, token issuance, API/DB access, user-car/profile change or
session/connectivity alteration. Prior implementation and acceptance history preserved. Report:
workspace-root `B5.6_ANDROID_ACCEPTANCE_REPORT.md`. UAT is incomplete; conditional docs commit/
push not performed. Next: approved local backend/Metro availability, then resume B5.6 only.
B5.7, car mutations and final My Cars design approval were not started.

**B5.6 — RESUMED ANDROID ACCEPTANCE (2026-11-28): BLOCKED with partial runtime results.**
Original 10-blocked attempt remains above. Uncached effective mysql target verified as local
yamak_integration_test before authorized Laravel/Metro startup; ports 8000/8081 now listening,
services left running. Existing synthetic users 4/5 have empty car lists. B56-01/04/07/08/10 PASS
on account 4 (navigation/empty/Back/normal logout gate/read-only controls). B56-02/03 NOT VERIFIED
without populated/nullable cars. B56-05/06 NOT VERIFIED as complete cases: refresh spinner/fresh
GET and real connection-failure/Retry recovery observed, but no populated-row retention coverage.
B56-09 BLOCKED: second-account token handoff did not confirm/persist a session; no repeat token
issued. Counts 5 PASS / 0 FAIL / 4 NOT VERIFIED / 1 BLOCKED; no confirmed product defect.
Two temporary mobile tokens 41/42 remain active until their 24-hour expiry; not revoked. SecureStore
credentials removed, forwarding restored, source/profiles/car data unchanged. External report
contains commands/evidence and exact limitations. Canonical changes remain unstaged/uncommitted;
no push per current instruction. Next: owner review and remaining acceptance prerequisites only;
no B5.7, data creation, mutation implementation or final design approval.

**B5.6 — Account-5 Session Diagnosis (2026-11-28), read-only.** Existing attempts and latest
5 PASS / 0 FAIL / 4 NOT VERIFIED / 1 BLOCKED remain unchanged; B56-09 stays BLOCKED. Services/
emulator available; approved effective DB verified before safe observations. Token 42 metadata:
AppUser 5, mobile-only, unexpired/unrevoked, no recorded use; expiration/association does not
explain missing local session. Current unauthenticated state/absent auth keys match prior cleanup.
Source requires token plus valid user snapshot; direct handoff did not call normal Login, whose
isVerified requirement differs. First divergence: no provisioning acknowledgment before reload.
Recorded temporary driver lacked close/error rejection after connection and evaluation deadline;
its caller reloaded without a persistence success/read-back gate. Pending-await exit-0 behavior
confirmed offline; actual transport/SecureStore/reload failure remains UNKNOWN. Test setup is the
LIKELY category; no product defect confirmed. Proposed bounded test-driver completion/read-back
correction requires separate authorization for reproduction/session writes; no implementation,
new token, SecureStore write, API probe, service change, source edit or other UAT in this diagnosis.
Append-only evidence is in the existing external report. No staging/commit/push; no B5.7.

**B5.6 — Account-5 ACK / Read-Back Verification (2026-11-28): BLOCKED at prerequisites.**
Emulator/client available; ports 8000/8081 not listening. Effective integration DB confirmed
read-only. Saved keys absent; plaintext unavailable. Token 42 AppUser 5/mobile/unexpired with
no recorded use does not provide usable plaintext. No driver correction, provisioning, new token,
session write, reload, service startup or other UAT. ACK/read-back/reload not attempted;
B56-09 BLOCKED, counts unchanged (5/0/4/1). Original failure UNKNOWN; no product defect confirmed.
Next: owner review, separately authorized service readiness and usable synthetic session workflow,
then bounded ACK/read-back only. Prior histories preserved; no staging/commit/push or B5.7.

**B5.6 — Backend Connectivity & Session Readiness (2026-11-28): network READY, session BLOCKED.**
Exact owner LAN root returns Laravel/HTTP 200. Elevated inspection finds existing same-checkout
LAN/loopback PHP servers; restricted checks missed listeners. Safe local config confirms
integration DB/no cache/no URL/socket override; no HTTP DB diagnostic added. Android reaches
LAN and unchanged configured loopback through existing reverse. Metro 8081 already healthy,
Android /status succeeds and installed client inspector target connected. No startup/reload,
configuration/reverse changes or B56 tests. Both session keys absent; token 42 metadata remains
AppUser 5/mobile/unexpired/no recorded use, usable plaintext unavailable. Totals unchanged
(5/0/4/1); B56-09 BLOCKED. Next: owner decision on safe session material; fresh issuance needs
separate authorization before bounded ACK/read-back only. No staging/commit/push or B5.7.

**B5.6 — Synthetic Account-5 Session Provisioning and Isolation Follow-Up (2026-11-28).**
Session recovery VERIFIED: issuer's own effective local/mysql and SELECT DATABASE() gate passed
for integration DB; exactly one mobile-only one-hour token43, in-memory handoff. Bounded driver
confirmed write ACK and separate key/snapshot/userId5 read-back before one controlled restart.
AuthProvider restored 5; normal Profile/My Cars showed correct synthetic identity and empty list.
Full B56-09 NOT VERIFIED: no usable A session/transition or populated-data isolation evidence.
Historical 5/0/4/1 preserved; latest cumulative 5 PASS / 0 FAIL / 5 NOT VERIFIED / 0 BLOCKED.
B5.6 remains incomplete. Normal Logout restored no session; token43 deletion/absence verified,
tokens41/42 unchanged, temporary artifacts removed, existing services/reverse preserved.
No product edits or other cases. Next: owner review and decision on remaining coverage only;
no new fixtures/tokens/UAT/B5.7 automatically. No staging/commit/push. Full external report appended.

**B5.6 — AppUser-4 Session Recovery (2026-11-28): VERIFIED; acceptance unchanged.**
Issuer's own guarded effective config and SELECT DATABASE() confirmed integration DB. Existing
A session/plaintext unavailable; one mobile-only one-hour token44 issued through in-memory
handoff. ACK/read-back succeeded before one restart; AuthProvider restored 4, normal Profile/
My Cars showed correct synthetic identity/empty list. Normal Logout removed keys/context;
token44 deletion/absence verified, tokens41/42 unchanged. Temporary artifacts removed; services/
reverse preserved. No product/account/car changes or full B56-09. Totals 5/0/5/0 unchanged;
B56-09 NOT VERIFIED without live transition/populated evidence; B session previously cleaned.
Next: owner review and separately authorized single cross-account workflow/coverage decision.
No automatic recoveries, fixtures, other cases or B5.7; no staging/commit/push. External report appended.

**B5.6 — Populated Cars and Cross-Account Android Acceptance (2026-11-28).**
Verdict PASS WITH DOCUMENTED LIMITATIONS; latest 9 PASS / 0 FAIL / 1 NOT VERIFIED / 0 BLOCKED.
B56-02/03/05/06 runtime PASS with populated A, nullable B, refresh retention/deduplication and
network-error/Retry recovery. Actual A/logout/B/logout/A verified own-card checkpoints and
AuthProvider4/5/4; B56-09 NOT VERIFIED for transient stale-frame absence (no continuous capture).
Serving PHP provenance and exact write-process resolved integration DB gates passed before
cars1/2 and one mobile-only one-hour token per account (45/46). ACK/read-back before restarts;
A token reused in memory. Cleanup complete: normal Logout/absent keys, tokens45/46 absent,
fixtures force-removed including trashed, baseline IDs/counts/full-row digest restored, 41/42
unchanged; artifacts removed, connectivity/services preserved. Historical attempts preserved.
Next: owner review/decision on residual observation limitation. No automatic UAT/B5.7/B6,
Add/Delete or final UI approval; no product edits/staging/commit/push. External report appended.

**B5.6 owner acceptance / documentation closure (2026-11-28): ACCEPTED WITH LIMITATIONS.**
Owner authorized documentation-only closure: PASS WITH DOCUMENTED LIMITATIONS, 9 PASS / 0 FAIL /
1 NOT VERIFIED / 0 BLOCKED. B56-09 remains NOT VERIFIED: correct identity/owner-car checkpoints
were observed, but continuous transition observation cannot conclusively rule out a brief stale
flash. This is an evidence gap, not a confirmed product defect. Existing cleanup evidence reviewed:
fixtures1/2 removed, empty lists restored, tokens45/46 revoked, SecureStore credentials removed,
tokens41/42 unchanged, artifacts removed. No new runtime/API/DB verification in closure.
B5.1–B5.5 completed within approved scopes; B5.6 accepted with limitations. B5.7/B6 NOT STARTED;
final My Cars UI NOT APPROVED; frontend Add/Delete/Edit/Details NOT STARTED. Completed backend
B5.2 ownership protection remains unchanged. This decision supersedes historical review-pending
next steps above. Next: await separately authorized next scope; no automatic implementation/UAT.

**B5.7 analysis / B5.7-A typed POST foundation (2026-11-29): IMPLEMENTED / STATIC VERIFIED.**
Read-only analysis completed in workspace-root `B5.7_ADD_CAR_READONLY_ANALYSIS_REPORT.md`.
Only `src/api/user-cars.ts` and its barrel export add CreateMyCarRequest (optional nullable
string make/model/year/type/status), CreateMyCarResponse (single MyCar), and createMyCar
through existing apiPost('user-cars', payload). GET is unchanged. Backend source confirms
HTTP 200, authenticated owner assignment and Car/active server defaults; no client defaults,
owner identifiers, UI rules or new error handling were introduced.
Focused installed ESLint passed on both API files; installed TypeScript reported only the
known unrelated app-tabs.web.tsx(27,38) /explore TS2322. Direct Node 22.22.3 used; diff check
passed. No runtime/API/build/data/token operations. External report: `B5.7-A_FINAL_REPORT.md`.
This supersedes only the earlier not-started next-step status: B5.7 analysis is complete,
API foundation implemented; Add Car UI/final design, B5.7-B and B6 remain unstarted. B5.6
remains PASS WITH DOCUMENTED LIMITATIONS and B56-09 NOT VERIFIED. Next: owner review and
explicit next-slice authorization after form fields/requiredness/year rules, Type/Status,
defaults, cancel/back, success and guaranteed post-create refresh decisions. No hook,
screen, Backend, dependency or Delete/Edit/Details implementation is authorized by this entry.

**B5.7-B functional Add Car (2026-11-29): IMPLEMENTED / STATIC VERIFIED —
AWAITING OWNER REVIEW AND MANUAL UAT.** Only My Cars screen and its hook implement this slice.
One accessible header Add Car opens a local inline form; blank initial Make/Model/Year,
required after trimming, Make/Model max 255 with no minimum, Year four ASCII digits within
1900–current device year. Existing createMyCar receives only trimmed make/model/year;
no API or Backend change. Synchronous duplicate-save guard, pending/disabled controls,
validated single-car response/owner, idle Cancel/header-back discard, reset/close on success,
and in-place Car added feedback. Existing closed-form Back and read-only list remain.
Hook refreshAfterCreate starts a GET or queues one coalesced reload behind pending GET;
settlement drains it, layout cleanup clears it on session change/unmount. No optimistic
records, second store or POST retry. List reload failure stays separate from creation success.
Session-keyed local content and mounted completion guard discard prior drafts/notices/results.
422 maps safe supported field errors; 401/403 use existing messaging; uncertain saves keep
draft and advise checking My Cars before resubmission. No final visual design approval.
Focused ESLint passed; TypeScript only known app-tabs.web.tsx(27,38) /explore TS2322;
diff check passed. Runtime NOT TESTED: no automated tests/build/Android/API/DB/token actions.
Report: workspace-root `B5.7-B_FINAL_REPORT.md`. Four allowed files remain unstaged/uncommitted;
no push. Next: owner review and separately authorized manual UAT/Git closure. B56-09 remains
NOT VERIFIED; Delete/Edit/Details and B6 not started. This follow-up supersedes B5.7-B's
historical not-started status above and preserves prior B5 history.

**B5.7-C manual Add Car UAT / owner acceptance (executed 2026-11-29; accepted 2026-12-06):
COMPLETED — OWNER ACCEPTED WITH DOCUMENTED LIMITATION.** Focused Android testing recorded
4 PASS / 0 FAIL / 1 NOT VERIFIED / 0 BLOCKED and no confirmed defect. TC-01 (cancel and
reopen), TC-02 (validation without creation POST), TC-03 (exactly one UI-created car) and
TC-05 (list refresh, ownership, server defaults) PASS. TC-04 remains NOT VERIFIED because
delivery of a second touch while the first request was pending could not be conclusively
established; pending/disabled controls were observed, but the case is neither a PASS nor a
confirmed defect. B56-09 remains NOT VERIFIED. The previously reported cleanup (test car
ID 3 physically removed; original zero-car baseline restored including soft-deleted records;
token ID 47 revoked; tokens 41/42 preserved; test SecureStore credentials cleared; app
restarted unauthenticated; temporary artifacts removed; existing services and required
environment preserved) is recorded here, not repeated. The owner accepted B5.7-C on
2026-12-06 and authorized the final scoped four-file Git closure. B5.7 is completed; the
final visual My Cars design remains unapproved, and Delete/Edit/Details and B6 remain
unstarted. This entry supersedes only the B5.7-B review-pending wording above; all prior
B5 history is preserved.

| # | Feature |
|---|---|
| B4 | Edit Profile (`SCREEN-017`) |
| B5 | My Cars (`SCREEN-018`) |
| B6 | Favorites (`SCREEN-014`) |
| B7 | Notifications + FCM (`SCREEN-015`) |
| B8 | Privacy & policy, Contact us, Join us (`SCREEN-020`/`019`/`021`) |
| B9 | No network / offline behaviour (`SCREEN-024`) |
| B10 | Remaining auth + integrations (Login, phone auth, password reset, social, Freshchat) |
| B11 | Final legacy parity audit |

> Order rationale: B4–B7 complete the authenticated user's own data; B8–B10 finish secondary and
> deferred surfaces; B11 audits parity **last**, against a feature-complete app.

### 5.3 Request-tracking contract — recorded decisions (authoritative)

Recorded as **REQ-DEC-001…012**. These outrank any older "contact-only / no POST" guidance.

| ID | Decision |
|---|---|
| REQ-DEC-001 | **Every YAMAK-initiated interaction creates a trackable Service Request** — in-app request, WhatsApp handoff, and phone call alike. An untracked contact is not acceptable. |
| REQ-DEC-002 | **Channel is data, never status.** `channel ∈ {app, whatsapp, phone}` is an attribute of the request and never substitutes for its lifecycle state. |
| REQ-DEC-003 | **Customer latitude/longitude are mandatory at creation for every channel.** No tracked request exists without a valid location. |
| REQ-DEC-004 | **Snapshot semantics.** Coordinates are captured once at creation and stored as the historical record; later re-resolution never rewrites them. |
| REQ-DEC-005 | **Never store fake or placeholder coordinates.** Reject the fake `latitude == 0 AND longitude == 0` pair and invented defaults. Individual zero values may be valid; do not reject merely for being zero. |
| REQ-DEC-006 | **No valid location ⇒ no tracked request.** The flow surfaces the location problem; it must not silently continue and must not fall back to an untracked contact. |
| REQ-DEC-007 | **Refresh before every new request through the existing single `UserLocationProvider`** (`src/location`). No stale memory reuse, second provider or parallel permission flow. |
| REQ-DEC-008 | **Fixed WhatsApp/Phone order:** select services → obtain location → create the tracked request → **then** open the external app. Opening WhatsApp or the dialer first is wrong. |
| REQ-DEC-009 | **Approved lifecycle vocabulary:** `contact_initiated`, `pending`, `accepted`, `completed`, `not_completed`, `cancelled`. Initial: app → pending; whatsapp/phone → contact_initiated. Historical active → pending. |
| REQ-DEC-010 | **Status history required:** service_request_status_histories; from/to, actor, reason_note, timestamp. Both not_completed and cancelled require fixed multi-select reasonCodes; other requires reasonNote. Exact migrations belong to B2.5B. |
| REQ-DEC-011 | **Coordinate privacy:** a provider must **not** receive customer latitude/longitude before accepting. Post-accept visibility requires both a per-request authorization and an accepted/eligible state. Admin visibility is subject to admin authorization. |
| REQ-DEC-012 | **Requirement evolution is not a defect.** B2.3/B2.4 were correct under "location not required"; that contract is superseded, not retroactively wrong. Do not "fix history". |

**Canonical create endpoint (reinforced decision):** `POST /api/mobile/v1/requests` under the global
`/api/mobile/v1/` namespace is the **only** canonical Mobile request creation endpoint. The
application is **not publicly released**, so no published mobile client requires backward
compatibility through a second Request API version. There is **no** active Request v2 creation
contract, and a new API version is not justified merely because the project is still evolving
pre-release. The disabled `POST /api/mobile/v2/requests` route (returns 404) is **legacy
scaffolding, not an approved contract**; it must not be activated or maintained, and its removal is
recorded for a later explicitly approved consolidation/cleanup. Approved future reads also use
`/api/mobile/v1/requests`; no mixed v1-create/v2-read final architecture.

### 5.3.1 B2.5A approved request architecture — target, not implemented

- Keep `platform` (technical client, e.g. mobile); add `channel` (app/whatsapp/phone), separate from
  status. Persist validated `vehicle_id`; no MVP name snapshots beyond existing relationships.
- Immutable request-time latitude/longitude for every new channel; recommendation decimal(10,7).
  Historical rows nullable; new requests required by validation/business logic.
- Normal MVP transitions: app pending → accepted → completed; external contact_initiated → accepted
  → completed. pending/contact_initiated may cancel; accepted may become not_completed or cancelled.
  No contact_initiated → pending normal flow. completed/not_completed/cancelled are terminal; no
  normal reopening. Later administrative correction requires controlled transitions and history.
- Both negative outcomes require nonempty distinct `reasonCodes` from the ten-code catalog in
  `PROJECT_CONTEXT.md` §B2.5A DECISION CLOSURE. `other` requires `reasonNote`; otherwise note optional,
  normally absent/NULL. Free text cannot replace fixed codes; never silently rename implemented codes.
- Reasons attach to history: `request_reasons` catalog + `service_request_status_history_reasons`
  pivot, one history entry → many reasons. Relational direction supports deterministic reporting
  by reason/provider/company/channel. Avoid JSON unless B2.5B proves a material benefit without
  harming reporting; exact migration design belongs there.
- History: id, service_request_id, from_status, to_status, actor_type, nullable actor_id, reason_note,
  created_at. Actors system/app_user/admin/provider; no polymorphic actor model. Creation transaction
  includes request, services pivot, idempotency claim and initial NULL → status history entry.
  External handoffs/notifications never control DB atomicity.
- Future backfill: active → pending; channel → app; latitude/longitude NULL; vehicle_id NULL unless
  reliably known. No fabricated actions/reasons/lifecycle. Optional synthetic initial history, if
  B2.5B chooses it, must be identifiable as a system migration event.
- Approved future Mobile POST/list/detail: `/api/mobile/v1/requests` and detail `/{id}` — the single
  canonical v1 namespace for both creation and reads. Reads scope to authenticated app_user_id;
  wrong-owner detail 404. No mixed v1-create/v2-read final architecture; the target has **no Request
  v2 API**. B3 implementation stays later. **KNOWN SECURITY GAP — NOT EXPOSED AS B3 YET:** current
  v1 index can return all requests; correct before shipping My Requests.
- Separate Mobile Request Resource from Dashboard Request Resource (B2.5C/B3); no generic coordinate
  or admin-field leakage through shared requestResource serialization. Customers see own coordinates.
- Driver is operational provider identity; Company/Branch organizational context. No authenticated
  provider account exists. Provider lifecycle/location remains future; no provider auth in B2.5B–F.
- Use ServiceRequest.id for MVP request numbers. No lifecycle notification/email work in B2.5B–F;
  defer to Notifications/FCM. No additional statuses/channels, pricing, payments, ratings, SLA or assignment.

### 5.4 Coordinate privacy, provider scope, and future work

**Privacy (authoritative).**

- Location is stored because the request must be serviceable — not because it is public.
- Provider sees **no** coordinates before accepting a request.
- After accepting, coordinates are visible only if **both** conditions hold: per-request
  authorization **and** an accepted/eligible request state.
- Admin/dashboard visibility is allowed only under admin authorization.
- Never expose raw coordinates in list payloads for other users.

**Provider lifecycle scope — FUTURE, deliberately excluded from the current MVP queue.**

| Provider action | Timing |
|---|---|
| View incoming requests for their vehicle(s) | FUTURE (after B3 + B2.6–B2.8) |
| Accept / reject a request | FUTURE |
| Complete / mark not-completed **with a reason** | FUTURE |
| View customer coordinates **after acceptance** | FUTURE |
| Open the request location in Maps | FUTURE |

Do not add provider routes, screens, or role plumbing while B2/B3 are open. Record only.

### 5.5 Mandatory feature lifecycle

```text
Analyze
  → Architecture
  → Functional implementation
  → Runtime verification (real proof, not code reading)
  → Code review / learning
  → Design review
  → Approved UI implementation
  → Final verification
  → Commit (explicit approval only)
  → Sync remote (push + verify, see §11)
```

**Approved deviation for B2:** the review gate opened a genuine requirements loop, so B2 runs
`B2.5 → user decisions → B2.5A–F → B2.6 → B2.7 → B2.8`. This is the lifecycle, applied honestly —
not a process break.

### 5.6 HISTORICAL — superseded plan content (kept for traceability)

> ⛔ **NON-CURRENT.** The phase letters and task IDs below were correct before Phase A closed.
> They are **not** an instruction. Use §5.2.

| Old item | Old intent | Current truth |
|---|---|---|
| Phase A (A1–A7) | Authenticated shell | ✅ CLOSED — see §5.1 |
| Old B1 | Wire Map app-bar ☰ Menu / 🔔 Notifications | ☰ resolved by the A7 drawer; 🔔 is still inert → folded into **B7 Notifications** |
| Old B2 | Favorites (`SCREEN-014`) | Re-numbered **B6** |
| Old B3 | Notifications (`SCREEN-015`) | Re-numbered **B7** |
| Old B4 | Profile sub-route plumbing | Absorbed into **B4–B8** |
| Old C1 | All Vehicles | ✅ Delivered as **B1** (`50e9c67`) |
| Old C2 | `POST /requests` "blocked on a backend decision" | ✅ **Delivered** as **B2.3/B2.4C**; the "blocked / contact-only interim" statement is **SUPERSEDED** |
| Old D1 | Edit Profile (`SCREEN-017`) | Re-numbered **B4** |
| Old D2 | My Cars (`SCREEN-018`) | Re-numbered **B5** |
| Old D3 | Favorites | Re-numbered **B6** |
| Old D4 | Notifications | Re-numbered **B7** |
| Old E | Secondary screens | Re-numbered **B8/B9** |
| Old F | Deferred auth / integrations | Re-numbered **B10** |
| Old G | Final legacy parity audit | Re-numbered **B11** |
| Old "NEXT 10 TASKS" | A1→B3 queue | ❌ Wholly obsolete — every entry is done or re-numbered |

> The old A/B/C/D order was also duplicated in `12-rebuild-order.md` §2. That file is superseded
> (§0); its duplicated labels are history, not authority.

### 5.7 Dependency rules (current, enforced)

- **No screen starts before its listed dependencies.**
- B2.5A decisions are approved; **B2.5B is next, not implemented by this documentation closure**.
- Request-tracking changes land Backend → contract → Mobile → Dashboard, in that order.
- My Requests (B3) starts only after the tracked-request contract is stable (B2.5C, ideally B2.5F).
- **Explicit user approval is required** before: any migration, any schema change, any commit,
  any push, and any change to the approved UI references.
- Never write to a Production database. Never run migrations unless that specific task requests it.

---

## 6. CURRENT NEXT STEP — exactly one
**NEXT = Preserve B5.8-C.0 on feature/b5.8-delete-car, then STOP.**
B5.8-A is source accepted only; runtime UAT remains deferred/eight BLOCKED. B5.8-B.5 findings
are accepted and environment investigations closed until new concrete evidence. No B5.8-B.6.
Dedicated VM and optional fail-closed configuration remain deferred. B5.8-C final acceptance
is pending. The checkpoint authorizes only the scoped development commit/push, never main merge,
PR, deployment or subsequent feature work. Runtime resumption prerequisites are recorded in the
B5.8-C.0 disposition above; none is waived. Owner delegation and historical limitations stand.

### 6.0 Historical B5.8-A next step — superseded by B5.8-C.0

**NEXT = Owner review of the B5.8-A Delete Car diff, then separately authorized B5.8-B runtime UAT.**

The B5.8 Delete Car analysis was owner-accepted on 2026-12-06 and all eight decisions
DC-01…DC-08 were approved. B5.8-A (frontend-only) is implemented and source-level reviewed in
exactly four files; runtime behavior has NOT been executed. The four B5.8-A files are
`src/api/user-cars.ts`, `src/api/index.ts`, `src/hooks/use-my-cars.ts` and
`src/app/(app)/my-cars.tsx`. The owner must review that diff before any B5.8-B runtime UAT is
authorized. B5.8-B must cover DU-01…DU-08; DU-04 (pending/duplicate protection) is expected to be
NOT VERIFIED for the same evidence reason as B5.7-C TC-04. Git publication is deferred to
B5.8-C. B5.7 remains Completed — Owner Accepted with Documented Limitation (TC-04 NOT VERIFIED);
B56-09 remains NOT VERIFIED. Edit Car, Car Details, the final My Cars design and B6 are not
started and must not begin without explicit owner authorization.

### 6.1 Historical next-step wording — superseded, not an execution instruction

The B2.5B checkpoint below is retained as history only. Current sequencing is the B5.8-A owner
review above, followed by B5.8-B runtime UAT; the historical priority claim below has no current
authority.

> ## ⬅️ **NEXT = B2.5B — Backend Request Model Extension**
>
> B2.5A is ✅ COMPLETE / DECISIONS APPROVED. Scope: §5.2 + the PROJECT_CONTEXT.md decision closure.
> B2.5B is NOT started here; migration approval remains specific to that later task.
> Do not implement, commit or push in this documentation closure.
>
> Nothing else is queued as "next". If another document names a different next task, this file wins
> — unless the user explicitly overrides it.

---

## 7. JUST-IN-TIME ARCHITECTURE

Add only the route, component, hook, dependency, state owner, or API layer required by the
approved current functionality. No speculative folders, no speculative dependencies.

---

## 8. Historical CLI plan — NON-CURRENT

> ⛔ **Everything in this section is superseded. It is kept only as history and must not be
> implemented.**

- The rebuild originally started as a **React Native CLI** project named `Yamak` in
  `YamakMobileNew`, with `react-native-config`, Gradle flavors (dev/staging/prod), React
  Navigation stacks/drawer/tabs, Zustand, and Axios.
- Superseded by the Expo + Expo Router architecture in §2.
- `docs/rebuild/13-SCREEN-BY-SCREEN-REBUILD-PLAN.md` §PHASE 0 and `docs/rebuild/12-rebuild-order.md`
  §"Phase 0 — Foundations" retain the original CLI setup steps as **historical record**.
- The only current artifact of that CLI work is the `assets/images/appLogo.png` asset migrated into
  `YamakExpoNew` (see `EXPO-MIGRATION.md`).

### Historical milestones (records, not instructions)

| Milestone | Status | Record |
| --- | --- | --- |
| YAMAK-SETUP-001 — environment verification | Completed historically | User-confirmed; no dedicated source file |
| YAMAK-SETUP-002 — clean React Native CLI project | Completed historically | `YamakMobileNew` commit `8f24f51` |
| YAMAK-SETUP-003 — Android startup verification | Completed historically | User-confirmed; no dedicated source file |
| YAMAK-SETUP-004 — clean project understanding | Completed historically | User-confirmed; no dedicated source file |
| YAMAK-SETUP-005 — minimum `src` structure | Completed historically | `YamakMobileNew` commit `c2d5252` |
| REGISTER STEP 1 — navigation scaffold and Register placeholder | Completed | `YamakMobileNew` commit `eb41709`; translated to Expo Router in `YamakExpoNew` |
| REGISTER STEP 2 — partial visual pass | Superseded | Unapproved CLI blue header was never migrated |
| YAMAK-MIGRATION-EXPO-001 — move completed rebuild work to Expo | Completed | See `EXPO-MIGRATION.md` |

---

## 9. Design workflow

```text
Legacy analysis, one screen at a time
  → screen inventory
  → brand analysis
  → external UI/UX research
  → Yamak new design system
  → complete UI prototypes
  → user review
  → user approval
  → incremental Expo implementation
```

Approved visual references live in `docs/rebuild/approve-ui/<screen>/` (`code.html` + `screen.png`).
Provisional `docs/rebuild/new-ui/` prototypes remain **PROPOSED** and are superseded by any
matching `approve-ui/` reference.

**Rule:** a feature's functional implementation may precede its design review (as B2 did), but
approved-UI implementation always comes **after** an explicit design approval. The functional
screen must never pretend to be the approved design.

---

## 10. Constraints

- `docs/rebuild/EXPO-MIGRATION.md` decides that **Expo Router replaces**
  `NavigationContainer` / `AuthStackNavigator` / `ScreenNames`. No second React Navigation tree.
- Copy, never invent: endpoints and behavior come from `docs/rebuild/*` and the legacy source.
- No dependency is added without explicit approval; prefer `npx expo install`.
- `ios/` and `android/` are generated (Continuous Native Generation) — never hand-edited. Native
  behavior is configured in `app.json` / `app.config.ts` and config plugins.
- Expo Go only ships its bundled native modules; native-library features require a development build.
- Never commit secrets. See `SECRETS-MIGRATION-CHECKLIST.md`.
- **Never** connect to, query, inspect, or modify a Production database without explicit approval
  for the current task.
- **Never** create or apply a database migration unless the current task explicitly requests it.

---

## 11. Git sync policy — MANDATORY after every approved commit

A commit is not "done" until the remote matches it. After **every** approved local commit:

1. Verify the working tree state (`git status --short`) — no unexpected files.
2. Push the branch: `git push origin <branch>`.
3. Compare `git rev-parse HEAD` with `git rev-parse origin/<branch>` — **they must be equal**.
4. Report, in the task result: branch, commit hash, and the push result.

Rules:

- Never report "pushed" without the hash-equality proof.
- Never force-push, rewrite history, or amend a pushed commit without explicit approval.
- Do not commit or push at all unless the current task explicitly approves it.

---

## 12. Multi-repository rule

- **Push only the repository that received the commit.**
- For a feature spanning repositories (e.g. Backend + Mobile + Dashboard), verify each affected
  repo's `HEAD == origin/<branch>` **after** the multi-repo work is complete.
- The **Legacy** repository is **read-only**: never commit, push, or modify it unless the user
  explicitly approves that specific change.
- Record per-repo hashes in the task report so the phase can be resumed safely.
