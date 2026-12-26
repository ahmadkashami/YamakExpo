## B8.9 — Join Us final acceptance and B8 Git closure (2026-12-26)

- **Join Us (SCREEN-021): Completed — Owner Accepted. B8: Completed — Owner Accepted.** Contact Us and Privacy & Policy retain their prior owner acceptance. Initial Join Us UAT: **8/9 PASS**, with TC-01 header back failing. Owner confirms successful TC-01 retest after the B8.8 correction and final manual UAT **9/9 PASS**. This is owner-reported evidence, not agent execution; detailed device/per-case evidence was not supplied and is not inferred. Earlier pending/Not Run gates below are historical, superseded by this acceptance.
- Accepted TC-01 correction: header explicitly calls `router.replace('/profile')` instead of relying on global canGoBack/back history. **Original runtime root cause remains unverified.** Successful owner retest establishes accepted behavior, not the precise original route-history/action failure or a router-library defect. No navigation architecture change.
- Accepted scope: protected `/profile/join-us`, one Profile entry, legacy company/driver onboarding instructions in current Expo design, approved phone +965 50535103/email yamak.app@gmail.com/website https://yamak-kw.com, direct tel/mailto/HTTPS handoff, shared concurrent-opening guard and failure/retry feedback, no clipboard actions. Entire driver-download section remains hidden; **Android/iOS driver app store links Deferred** pending correct owner-approved URLs and separate implementation authorization. B8 acceptance excludes that deferred work; no form/API/database/dashboard/dependency/localization change.
- Existing limitations preserved: TypeScript TS2322 at unchanged src/components/app-tabs.web.tsx(27,38) for /explore; ESLint blocked by missing local CLI/config. B7/iOS limitations remain unchanged. No tests/builds/lint/typecheck/UAT rerun, external actions or environment/database operations in this closure; no deployment verification implied.
- Owner authorizes one local commit on existing main: `feat(profile): add join us onboarding screen`. Exact reviewed scope: src/app/(app)/profile/join-us.tsx, src/app/(app)/(drawer)/(tabs)/profile.tsx, docs/PROJECT_PLAN.md and docs/PROJECT_CONTEXT.md, including related B8.7/B8.8 analysis/implementation/correction history. Commit identity is the containing Git commit. Unrelated README.md and untracked debug.log excluded and byte-preserved.
- Closure checks: focused full scoped diff review, explicit staged path/content review, whitespace checks and final Git status/preservation verification only. **Current state/next step: STOP after local commit/status verification. No push, merge or next phase.**

## B8.8 — TC-01 header back navigation correction (2026-12-26)

**Fix Implemented — Pending Owner TC-01 Retest.** Owner reports Join Us UAT **8/9 PASS**; TC-01 header back fails. The visible arrow responds to taps but leaves Join Us visible. System-back behavior and navigation warnings are Not Verified. Eight passed cases are retained as owner-reported evidence, not rerun; no per-case details inferred.

- Investigation: compared Join Us and working Contact Us back handler, Pressable wiring and header styles; all are identical in source. Both Profile entries use router.push under the same root Stack, protected `(app)` Slot and drawer/tab Profile route; no profile-specific layout/stack or Join Us route override exists. Installed Expo Router canGoBack reads the global navigation ref, and back queues GO_BACK. No styling/button difference explains the failure.
- Identified code weakness: Join Us relies on global history (`canGoBack`/`back`) to reach its known Profile parent; this does not establish that the current screen will be removed or that Profile is the target. The explicit Profile fallback runs only when canGoBack is false. The actual runtime state/action outcome producing the owner-observed no-op is **Not Verified** without device history/warning evidence; do not claim a confirmed router-library defect or runtime reproduction.
- Smallest correction: Join Us header handler now always uses the already-existing `router.replace('/profile')` fallback pattern (also present in Contact Us), returning explicitly to Profile without depending on global back history. This intentionally makes the header destination Profile even for direct entries. No navigator/layout/route-entry change, dependency or system-back override. All other Join Us code is byte-preserved; contact handoffs, concurrency/error/retry behavior and hidden download section unchanged. Driver store links remain **Deferred**.
- Focused validation **Passed**: changed TSX transpile, 0 syntax diagnostics; source/diff review of explicit Profile target and same Pressable binding; in-memory reconstruction of the old handler matches the pre-fix file SHA256, proving no other Join Us changes; documentation/source whitespace review. No automated behavioral test, runtime operation, eight passed UAT rerun, full build/typecheck/lint, environment recreation, call/email/URL/API/database access or Git staging/commit. Existing TS2322/ESLint/B7/iOS limitations retained. Contact Us and unrelated dirty files preserved.
- **Pending TC-01 retest only:** reuse current installed integration app and existing signed-in/onboarded account; open Profile -> Join Us -> tap header arrow: Profile must display. Repeat that navigation once to ensure no dead-end/reopened Join Us. If a direct Join Us entry is already available, verify its header also returns to Profile. Do not repeat eight accepted cases. Record actual platform/result; if still failing, capture navigation warning and whether device/system back differs. No calls or emails required.

**Current state/next step: STOP for owner TC-01 retest. No commit. Overall Join Us acceptance remains pending.**

## B8.8 — Join Us native implementation (2026-12-26)

**Implemented — Awaiting Owner Acceptance. Manual/native UAT: Not Run.** Owner approved legacy informational onboarding using current Expo design and the exact contacts below; supersedes B8.7 contact/language/navigation/copy approval gates for this scope. Driver app store links: **Deferred** pending correct owner-approved driver URLs.

- Added protected `/profile/join-us` and exactly one Profile Join Us entry. Reuses existing ProfileMenuItem and Contact Us theme/safe-area/header/BackIcon/history-back-or-/profile-fallback patterns. Existing `(app)` auth/onboarding layout is unchanged.
- Retains legacy English Join Our Team/map introduction, How To Apply For It, Prepare all your paper needed, company name/logo/address and driver name/email/picture instructions, and Send Information To Us. Uses approved phone `+965 50535103`, email `yamak.app@gmail.com`, website `https://yamak-kw.com`.
- Contact Help opens exactly `tel:+96550535103`; email button opens `mailto:yamak.app@gmail.com`; website button opens `https://yamak-kw.com`. Direct awaited Linking.openURL handoff only on explicit tap. One screen-wide synchronous ref guard blocks concurrent actions across all three buttons; disabled/busy states while pending; catch displays accessible destination-specific error/retry guidance; finally releases the guard so the same button can retry.
- Clipboard actions removed from the new flow. Entire Download Our Driver App step/section and Android/iOS links hidden (not rendered); no placeholder or inferred driver listing. **Deferred:** owner approval of correct driver iOS/Android URLs and separate authorization to expose that section. No form, API/schema/dashboard change, dependency, localization infrastructure or legacy app modification. Existing Contact Us/Privacy/registration behavior preserved.

### Focused validation

- Passed: both changed TSX files transpile with 0 syntax diagnostics; focused source/diff review confirms exact destinations, approved content, one menu entry, inherited gate, back fallback, single shared guard before await, disabled actions, catch/finally retry behavior and no clipboard/store section. Documentation/source whitespace check Passed.
- Full typecheck: Failed only at existing unchanged `src/components/app-tabs.web.tsx(27,38)` TS2322 (`/explore` route). No errors in changed screens. Targeted lint: Blocked by missing local ESLint CLI/config; no dependency installation or auto-configuration. Default Node shim has no active version; checks used existing installed `nvm/v22.22.3/node.exe` directly, without environment changes.
- Runtime/manual UAT, external destination/redirect/handler verification and builds: Not Run. No calls placed, emails sent, requests submitted, database/environment operations, automated behavioral tests, Git staging/commit/push or accepted-test reruns. Existing README.md/debug.log preserved byte-for-byte; B7/iOS limitations unchanged. Browser handoff resolution does not establish website loading or completed contact.

### Short owner manual UAT — all Not Run

Prerequisites: reuse existing installed integration app/environment and existing Test App User account (no account/data recreation), onboarding completed, device phone/mail/browser handlers available. Use existing build capable of loading updated JS; no new native dependency introduced. Do not place actual calls or send emails.

| Case | Steps / expected result |
|---|---|
| JU-01 Navigation/gate | Profile shows exactly one Join Us row and opens `/profile/join-us`. Header/device back returns correctly; no-history entry returns to `/profile`. Unauthenticated/onboarding-required access follows existing gates, using existing account/session flows only. |
| JU-02 Content/layout | Verify legacy onboarding wording, company/driver checklist and approved contacts exactly; readable scrolling, text scaling, theme and safe-area. No form, Copy action, download heading or Android/iOS store links. Static text remains readable without network once accessible; app-wide offline access not implied. |
| JU-03 Contacts | Tap Contact Help and verify dialer target `+96550535103`, then cancel before calling. Tap email, verify recipient `yamak.app@gmail.com`, then discard without sending. Website opens `https://yamak-kw.com`; record actual final URL/redirect and page loading outcome. Return to app after each. |
| JU-04 Concurrent/failure/retry | While a handoff is pending, tap same/different contact actions rapidly: one handoff, all actions disabled, active action busy. Where safely reproducible with existing handlers/settings, rejected open shows readable accessible error and permits retry using same button. If unavailable, record Not Verified; do not install tools or change project config. Offline website error after successful handoff differs from app-side opening rejection. |
| JU-05 Regression | Existing Contact Us, Privacy & Policy and other Profile entries retain behavior. No registration, account/provider creation or data submission required. Existing acceptance evidence is not rerun or extended by source checks. |

**Current state/next step: STOP for owner acceptance before committing. Driver download links remain Deferred.**

## B8.7 — Join Us (SCREEN-021): source analysis (2026-12-26)

**Analysis Complete — Awaiting Owner Approval. Implementation Pending; runtime/manual validation Not Run.** This request supersedes the previous Join Us stop for source analysis/documentation only. Contact Us and Privacy & Policy retain owner acceptance and their existing evidence/limitations; no accepted checks repeated. Historical Pending/unstarted references below describe earlier checkpoints.

### Verified behavior and comparison

| Area | Source findings |
|---|---|
| Purpose/users | Legacy `yamak-mobile/src/screens/JoinUsScreen.tsx` invites service companies and drivers to join the Yamak provider network and appear online on its map. It is an onboarding information/contact screen, not consumer registration, a job application form or a roadside service request. Actual staff onboarding procedures and business eligibility are not established by this screen. |
| Navigation | `ProfileScreen.tsx` renders `components/Profile/ButtonSection.tsx`; its Join Us row navigates to `ScreenNames.JOIN_US_SCREEN`, whose value is `JoinUs`. `navigations/ProfileStack.tsx` registers it with hidden header and transparentModal presentation. `components/AppHeader.tsx` supplies title/logo and goBack. Legacy drawer separately renders bare ProfileScreen without ProfileStack (`DrawerNavigator.tsx`), so that entry does not have the JoinUs destination; do not reproduce that navigation defect. |
| Content/fields | Illustration `assets/images/joiunUs.svg`, Join Our Team/map introduction and three steps: prepare company info (name, logo, address) and driver info (name, email, picture); send information to Yamak; download driver app. These are instructions, not input fields. EN/AR headings come from localization JSON; detail lines, store labels and Copy are hardcoded English. No input validation, upload, consent, submit, loading/success state, application ID or status tracking exists. |
| Workflow/mechanism | Screen displays `yamak.app@gmail.com` and `(+965) 50759505` as plain text (no email action). Contact Help opens `tel://+96550759505` with no await/error handling. Store labels copy their URL via Clipboard.setString; website is displayed with a Copy button. No store/browser opening, external application form, WebView, API call or app-side submission. Sending details and any follow-up happen outside this screen; no automatic account creation is shown. |
| Existing destinations | `constants/CommonConsstats.ts`: website `https://yamak-kw.com`; iOS `https://apps.apple.com/kw/app/yamak-%D9%8A%D9%85%D9%83/id6473277118`; Android `https://play.google.com/store/apps/details?id=com.yamak.mobapp`. Despite the Driver App heading, Android target differs from `yamak-drivers/app.json` and `android/app/build.gradle` identity `com.yamak.driver`. iOS listing identity/currentness, all URL availability/redirects and current contact validity are Not Verified. No destination was fetched/opened. Do not infer a replacement listing from a package name. |
| Backend/database | Source inspection of routes, models and migration names found no dedicated Join Us submission endpoint/entity/application queue. Mobile auth/register serves app users, not provider applications; driver routes supply login/profile operations, not this screen's submission. Existing Company, Branch, Driver and Vehicle models support the operational provider network. Company has name_en/name_ar, phone/email/logo/address/status and relations to branches/drivers/vehicles; Driver links company/branch/vehicle and stores name/photo/phone_num/email/credentials/license/status. Definitions include `2026_05_20_000000_create_companies_and_branches_tables.php` and `2026_05_20_030000_create_drivers_and_vehicles_tables.php`. Source only: deployed schema/data not inspected. |
| Dashboard | `routes/api_dashboard.php` protects resource management with auth:sanctum and api.area:dashboard. Existing `/api/dashboard/v1/companies`, `/branches`, `/driver` CRUD and company/branch relationship endpoints support staff maintenance. CompanyController/DriverController store methods validate then create operational records. Dashboard `src/views/companies`, `branches`, `drivers` and `src/store/companyActions.js`/`driverActions.js` provide existing UI/API calls. No Join Us intake/review/approval UI identified. Staff creation is available; the actual offline intake-to-provisioning process is unverified. These privileged APIs must not be exposed to mobile applicants. |
| Expo gap/reuse | No Join Us route, Profile entry, onboarding instructions, store-copy actions or Join Us API client found in src. Existing ProfileMenuItem and protected `(app)/_layout.tsx` provide the entry/auth/onboarding gates. Reuse `profile/contact.tsx` safe-area/header/BackIcon/theme/history-or-/profile fallback and guarded telephone handoff/error feedback patterns; Profile already has browser handoff patterns. Current Contact Us `+96550535103` is owner-approved customer service, not automatically the provider onboarding contact. No Clipboard dependency found in package.json. |
| Conflicting prototype | `docs/archive/rebuild/02-screen-inventory.md` correctly describes static content/contact CTA and no API. `docs/decisions/new-ui/screen-inventory.md` C13 and UI-CATALOG instead describe form/validation/success. `main/join-us/index.html` explicitly says PROPOSED and Demo form — nothing is sent, with Business name/Phone or WhatsApp fields and Request join. That prototype supplies no implemented contract or approved new requirement. Do not invent submission, WhatsApp, earning guarantees or a review workflow from it. |

### KISS recommendation — implementation not authorized

Add one protected native information screen `src/app/(app)/profile/join-us.tsx` and one Profile Join Us entry. Follow the existing Contact Us route/layout rather than adding a modal framework. Show the approved onboarding steps, required-information checklist, current contact and verified driver download destinations. Keep contact handoff explicit, guarded and retryable using existing patterns. Preserve offline-readable information once the protected screen is accessible; whole-app offline access is not implied. No internal form, uploads, backend/schema/API changes, dashboard changes, new store/service, WebView or external form URL is needed for legacy parity.

Preserve the copy behavior if required: first approve correct targets, then determine an SDK-compatible clipboard solution only if existing installed functionality cannot supply it. No dependency is added under this analysis. Simplest dependency-free alternative is displayed selectable URLs plus explicit browser-opening download/website actions using existing Linking patterns; replacing one-tap Copy requires owner approval because it changes legacy interaction. No new email action is required for parity. Reuse existing assets where supported; do not add an SVG renderer solely for the legacy illustration.

### Only owner decisions required

1. **Current business content/destinations:** confirm provider onboarding email/phone and required company/driver information; supply/approve actual driver iOS/Android download URLs and website. The legacy Android mismatch must be resolved. Customer Service acceptance does not authorize substituting its number here.
2. **Approve scope/presentation/language:** approve native information page with direct Profile entry and current English conventions (legacy has translated headings), retaining offline intake; approve either original Copy interactions with any necessary clipboard dependency separately justified, or the dependency-free selectable-URL/browser alternative. An external Join Us page is an alternative only if the owner supplies an approved destination and accepts replacing the native instructions; none is established by source.

No API/schema/dashboard decision is needed for the recommended informational scope. A form/intake queue would be a new requirement needing a separate contract and authorization, not a missing parity implementation.

### Validation and next step

**Passed:** targeted source/document inspection and focused documentation diff/whitespace review. **Not Run:** runtime/manual UAT, URL/dial/email/store actions, automated tests, builds, lint/typecheck (documentation-only change). No API/database access, submission, dependency installation, environment recreation, application change, Git staging/commit/push or Notion write. Existing TS2322/ESLint/B7/iOS limitations remain unchanged; unrelated README.md/debug.log preserved.

Future owner manual checks — all **Not Run**: reuse installed app/existing integration account with onboarding completed; verify one Profile entry, protected navigation/back fallback, approved exact content/contacts/targets, scrolling/text scaling/theme, readable static instructions without network once accessible, and unchanged Contact Us/Privacy behavior. After explicit authorization, check selected copy/open behavior, concurrent handoff/failure/retry and dial target while cancelling before calling. No application, email or database record needs to be submitted to validate the informational page.

**Current state/next step: STOP for owner decisions and implementation approval. Only docs/PROJECT_PLAN.md and docs/PROJECT_CONTEXT.md updated.**

## B8.6 — Privacy & Policy final acceptance and local Git closure (2026-12-26)

- **Privacy & Policy (SCREEN-020): Completed — Owner Accepted.** Owner accepted B8.5 and reports manual UAT **TC-01–TC-05: 5/5 PASS**. This is owner-reported evidence, not an agent rerun. **External-opening failure feedback was not manually verified**; the aggregate acceptance does not establish that the failure-alert/retry path was exercised. Detailed device, final browser URL/redirect and per-case evidence were not supplied; none is inferred. Earlier B8.4/B8.5 approval/Not Run gates and proposed reader checklist below are historical, superseded by this bounded acceptance.
- Accepted scope: one Profile Privacy & Policy entry opening exactly `https://yamak-kw.com/privacy` externally through the existing URL helper, concurrent-open guard, disabled/busy state and implemented failure feedback; existing theme/chevron/English conventions. Registration links/agreement unchanged. No native reader, WebView, API, duplicate legal content or dependency.
- Existing limitations retained: full typecheck previously Failed at unchanged `src/components/app-tabs.web.tsx(27,38)` TS2322 (`/explore` typed route); lint Blocked by absent local ESLint CLI/config. Neither check nor any accepted test was repeated. Failure feedback remains source-reviewed only. B7/iOS limitations unchanged.
- Owner authorizes one local commit on existing `main`, message `feat(profile): add external privacy policy link`. Exact scope: `src/app/(app)/(drawer)/(tabs)/profile.tsx`, `docs/PROJECT_PLAN.md`, `docs/PROJECT_CONTEXT.md`, including related B8.4/B8.5 documentation. Commit identity is the containing Git commit. Unrelated README.md and untracked debug.log excluded and preserved unchanged.
- Closure validation: focused source/document diff, explicit staged names/content, whitespace and final Git-status/preservation checks only. No tests/builds, URL/API/database/environment operations, push, merge or branch change. **Next: STOP after local commit/status verification. Join Us remains Pending/unstarted; await separate owner instruction.**

## B8.5 — Privacy & Policy external URL implementation (2026-12-26)

**Implemented — Awaiting Owner Acceptance. Manual/native UAT and destination verification: Not Run.** Owner approved the external URL approach, superseding B8.4's native-reader recommendation and content/language approval gates for this scope. No legal content is copied or translated. Join Us remains Pending/unstarted; STOP before commit or further feature work.

- Added one English **Privacy & Policy** Profile row targeting exactly `https://yamak-kw.com/privacy`. Reuses ProfileMenuItem, existing theme/chevron, external-browser accessibility label and existing handleOpenUrl (Linking.canOpenURL / Linking.openURL). The helper now returns success/failure; existing About Us/Powered By callers continue ignoring the result, with their targets/behavior retained.
- Privacy handler uses a synchronous ref guard plus disabled/busy state while opening. A false capability result or rejected opening displays an Alert with retry guidance; finally clears the guard/state so the same row can retry. Promise completion means browser handoff only, not successful HTTP/page rendering.
- No native reader/route, WebView, backend API, duplicate legal text, new dependency or localization. Registration privacy/Terms links and agreement validation are unchanged. No environment recreation, database/API access, automated behavioral tests, build, staging/commit/push or Join Us work. Unrelated README.md, existing B8.4 docs and debug.log preserved; B7/iOS acceptance limitations remain unchanged.

### Focused validation

- Changed Profile TSX transpile: Passed, 0 syntax diagnostics. Source/diff review checks exact destination, single entry, shared handler, guard before await, false/rejection feedback and finally cleanup. Documentation/source whitespace check: Passed.
- Full typecheck: Failed only at the known unchanged src/components/app-tabs.web.tsx(27,38) TS2322 (/explore typed route); no Profile errors reported. Lint: Blocked by existing absent local ESLint CLI/config; no installation or auto-configuration attempted. Initial default Node shim was unconfigured; checks used the existing installed Node executable without environment changes.
- Runtime/manual UAT and actual destination/redirect/content verification: **Not Run / Manual Validation Required**. Browser handoff failure differs from a website/network error shown after successful handoff; the app cannot infer page loading success.

### Short owner manual UAT — all Not Run

Prerequisites: existing integration environment and installed app, existing Test App User account, onboarding completed, internet access and an external browser. Reuse accounts/data; do not recreate the environment. Use existing build if it can load the updated JS; no new native dependency/build requirement introduced.

| Case | Steps / expected result |
|---|---|
| PP-01 Menu | Open Profile: exactly one Privacy & Policy row, existing English style/chevron, accessible “opens in browser” label; other menu entries unchanged. |
| PP-02 Destination | Tap once: external browser opens `https://yamak-kw.com/privacy`. Inspect the address bar and record actual final URL/redirects; verify the intended Yamak privacy page loads, not a 404, unrelated page or certificate error. Return to Profile. Any unexpected redirect/content requires owner review; do not change URL/legal text speculatively. |
| PP-03 Concurrent/retry | Tap rapidly while opening is pending: one opening request, row disabled/busy until completion; return and tap again: opening works. Guard is for concurrent requests, not a debounce after completion. |
| PP-04 Opening failure | Where safely reproducible using existing device/browser settings, verify inability to open browser gives the failure alert, then restore browser availability, dismiss and retry successfully. If not reproducible, record Not Verified; do not install tools or change project config. Offline page failure after browser opens is not an opening rejection. |
| PP-05 Regression | Verify About Us/Powered By retain their URLs and Profile navigation remains intact. Using the existing registration flow, privacy still opens the same URL, Terms keeps its current URL, and existing agreement validation remains unchanged; no new account/data creation required. |

**Current next step: STOP for owner UAT/acceptance before committing or starting Join Us.** B8.4 below is historical analysis; its static-reader proposal and future reader checklist do not apply to the approved implementation.

## B8.4 — Privacy & Policy (SCREEN-020): source analysis (2026-12-26)

**Analysis Complete — Awaiting Owner Approval. Implementation Pending; runtime/manual validation Not Run.** This bounded analysis supersedes the B8.3 next-screen stop for source/document work only. Contact Us remains owner-accepted (existing owner 7/7 PASS, not rerun); Join Us Pending/unstarted. Earlier conflicting next-step text below is historical.

### Verified comparison

| Area | Findings and source |
|---|---|
| Legacy screen/content | `yamak-mobile/src/screens/PrivacyAndPolicyScreen.tsx`: native Screen/ScrollView, close control calling goBack(), logo, translated PrivacyPolicyForYamak title and Terms&Conditions heading, hardcoded English policy body even under Arabic headings. No API call, WebView, external navigation, consent action/persistence, version or effective date. Text describes website activities; source presence does not establish current legal suitability for the app. |
| Legacy navigation | `ScreenNames.ts` maps Privacy_And_Policy_Screen to PrivacyAndPolicy. `ProfileStack.tsx:34` registers a modal with hidden header; `StackNAvigaator.tsx` also registers it. `AboutYamakAppScreen.tsx:33-36` has a policy row; its Contact Us row incorrectly opens policy (legacy defect, do not port). Actual ProfileMainButtons has no direct policy entry: About Us opens https://yamak-kw.com, not the registered About screen. Registration alone does not prove reachability. |
| External policy path | Legacy `components/auth/FooterArea.tsx:28` separately opens https://yamak-kw.com/privacy through Linking. Expo `src/app/register.tsx:194-195` retains that URL plus separate Terms URL and agreement validation. Website availability, redirects, language and equality to embedded text are Not Verified; no URL fetched/opened. |
| Expo gap/reuse | No in-app policy route, Profile policy entry, About route or shared policy viewer found in src. No WebView/localization dependency found in package.json. Reuse ProfileMenuItem within the Profile hub, useThemeColors, safe-area/header/navigation patterns and BackIcon from profile/contact.tsx; reuse the existing app logo after verifying its asset path during implementation. Existing protected layout supplies auth/onboarding gates. |
| Backend | Inspected routes/ and app/ source identifies no policy-content endpoint/controller. Mobile GET app-setting delegates to Dashboard AppSettingController::appSettingResource: identity/version/test/timestamp fields only, no legal body or URL. Authorization classes named Policy are unrelated. No backend/schema change needed for static parity; no database inspected. |
| Documentation discrepancy | Archived rebuild/02-screen-inventory.md associates Privacy with app-setting; actual legacy screen does not call it and current backend resource has no policy fields. Treat source as evidence, not the archived API association. decisions/new-ui/main/privacy-policy/index.html explicitly says PROPOSED and contains placeholder legal text, demo date/email and a nonlegacy consent button. None is approved content. About is planned-only in the archived backlog; do not implement it to reach policy. |

### KISS recommendation — not authorized for implementation

Add one native static scrollable `src/app/(app)/profile/privacy.tsx` plus one direct Privacy & Policy row in the current Profile hub. Direct access adapts navigation because Expo lacks the About intermediary; owner approval required. Preserve existing About Us website behavior. Reuse contact.tsx layout/back patterns with history exit and /profile fallback, existing theme and logo; no new shared abstraction/store/viewer. Copy only the approved existing body with wording and order preserved. Native Text/ScrollView needs no WebView, HTML renderer, API or dependency. Static policy content requires no fetch once the protected route is accessible; whole-app offline operation is not implied.

Keep registration privacy/Terms links and agreement validation unchanged; do not route registration into the protected reader. No legal rewrite, inferred translation, new acceptance button/tracking, date/email, backend change or About implementation. Replacing the native reader with an external URL changes legacy in-app/offline behavior and is not the recommended parity approach.

### Owner decisions required

1. **Content authority:** approve the exact legacy English body, or supply approved replacement text / designate the existing website as the destination. Currentness and app suitability cannot be assumed. No legal content will be invented or rewritten.
2. **Language scope:** approve English body/headings consistent with the current shell, or specify legacy translated headings / provide approved Arabic legal text and authorize the language scope. Contact Us English approval does not automatically cover legal content. No silent global localization addition.
3. **Scope/navigation:** approve the static native reader with direct Profile entry and existing back behavior, retaining registration's external link. No About screen, WebView, API or dependency required. Owner visual acceptance follows implementation.

### Validation and next step

Source/document review and focused documentation diff/whitespace checks only. Runtime/manual UAT, tests, build, lint/typecheck **Not Run**: documentation-only scope and unrelated checks excluded. No application code, URL/API/database access, dependencies, environment recreation, Notion write, staging/commit/push. Existing TS2322/ESLint/iOS limitations unchanged; debug.log preserved.

Future owner manual checks (all **Not Run**): reuse existing environment/account; verify entry/back and no-history fallback, unchanged auth/onboarding, exact approved body/headings/logo, full scrolling/readability with text scaling/theme, content without network once accessible, and unchanged registration links/agreement. No test environment recreation required.

**STOP for the three owner decisions and implementation approval. Only docs/PROJECT_PLAN.md and docs/PROJECT_CONTEXT.md updated.**

## B8.3 — Contact Us final acceptance and local Git closure (2026-12-26)

- **Contact Us (SCREEN-019): Completed — Owner Accepted.** Owner accepted B8.2 and reports manual UAT **TC-01 through TC-07: 7/7 PASS**. This is owner-supplied acceptance evidence; tests were not rerun by the agent. Detailed per-case execution/device evidence was not supplied, so no extra test descriptions or independent verification are inferred. B8.1/B8.2 records below are historical analysis/implementation evidence and their earlier approval/Not Run gates are superseded by this acceptance only.
- Accepted scope: protected `/profile/contact` and one Profile entry; one Customer Service number `+965 50535103`, exact `tel:+96550535103` action, failure/retry and duplicate-open guard; existing theme/components/English conventions; no legacy branch/other-number/social content, new API/dependency/localization or backend changes.
- Owner authorized one local commit on the existing `main` branch with message `feat(profile): add customer service contact screen`. Exact scope: `src/app/(app)/profile/contact.tsx`, `src/app/(app)/(drawer)/(tabs)/profile.tsx`, `docs/PROJECT_PLAN.md`, `docs/PROJECT_CONTEXT.md`. The documentation commit identity is the containing Git commit; no self-referential hash is recorded. Related B8.1 analysis and B8.2 implementation documentation are included; earlier unrelated history is preserved.
- **Limitations retained:** prior full typecheck Failed at existing `src/components/app-tabs.web.tsx(27,38)` TS2322 (`/explore` typed route); lint Blocked by absent project ESLint CLI/config. No new validation pass is claimed for these limitations and neither command was rerun in this closure. B7.6f/iOS acceptance boundaries remain unchanged: implementation owner-accepted, existing mocked tests 16/16 PASS, physical iPhone verification Not Run, IOS-01/IOS-02 Deferred.
- Closure verification is limited to source/document review, explicit staged-path/content checks, whitespace and preservation checks, plus final Git status. No application rewrite, repeated test, live call/API/database/environment/build operation, push, merge or next-screen work. Temporary untracked `debug.log` is excluded and retained unchanged.
- **Next: STOP after the authorized local commit and status verification. Privacy & Policy and Join Us remain Pending/unstarted; await a separate owner instruction.**

## B8.2 — Contact Us (SCREEN-019) implementation (2026-12-26)

- **Status: Implemented — Awaiting Owner Acceptance. Manual/runtime UAT: Not Run.** Owner authorizes this bounded Contact Us implementation and supersedes the B8.1 proposal/content/language approval gates below. Privacy & Policy and Join Us remain Pending/unstarted; STOP before commit or the next screen.
- **Approved content decision:** one **Customer Service** contact, displayed exactly `+965 50535103`; call target exactly `tel:+96550535103`. All legacy branch labels/other phone entries and all social links/icons/placeholders are excluded from the new screen. No email, WhatsApp, chat or form. Legacy source and historical analysis remain intact as evidence, not active content requirements.
- Added `src/app/(app)/profile/contact.tsx`: route `/profile/contact` inherits the existing `(app)/_layout.tsx` authentication/onboarding gate without changing it. Reuses existing safe-area/header/BackIcon/theme patterns; Back uses navigation history or falls back to `/profile`. One Customer Service card and call action; no decorative/social icons or placeholders. Existing English UI conventions reused as explicitly requested; no localization infrastructure introduced.
- Updated only `src/app/(app)/(drawer)/(tabs)/profile.tsx` application code besides the new screen: one `Contact Us` menu row (`menu-contact-us`) and route callback, matching existing typed-route fallback convention. Other Profile actions, tabs, drawer and authentication unchanged.
- Call is initiated only by explicit button press through awaited React Native `Linking.openURL`. Ref guard plus disabled/busy state prevents concurrent opening; failure shows `Unable to open the phone app. Please try again.` in an accessible alert; a subsequent call-button press clears the error/retries. Finally restores the button on success/failure. No real call placed or OS handoff invoked during development. No new API, backend change, request/location coupling, dependency, credential, native config or environment change.
- **Focused static validation:** both modified/new TSX files transpile with **0 syntax diagnostics**; source review confirms route protection, exact displayed/dial values, no excluded content and success/error/finally paths; focused tracked diff and new-file whitespace checks **Passed**. Full `tsc --noEmit` **Failed** only on the documented existing `src/components/app-tabs.web.tsx(27,38)` TS2322 (`/explore`). Lint **Blocked** because project ESLint CLI/configuration is absent; no bootstrap/install. No automated behavioral tests added/run under the manual-testing policy; source checks do not establish native navigation/dialer/error/accessibility acceptance.
- Existing B8.1 documentation edits were preserved. B7.6f remains owner-accepted for implementation only; existing iOS mocked evidence 16/16 PASS was not rerun, physical iPhone verification Not Run and IOS-01/IOS-02 Deferred. Existing untracked debug.log preserved. No staging/commit/push, app/build startup, API/database access, accepted-test rerun or test-environment recreation.

### B8.2 short owner manual UAT checklist — all Not Run

Prerequisites: existing installed app/development workflow and existing onboarded Test App User; reuse the current environment. No actual phone call or new test data required.

- [ ] **Navigation/protection:** Profile has one Contact Us entry; it opens `/profile/contact`; Back returns to Profile, or direct entry without history falls back to Profile. Unauthenticated access uses the existing auth gate. Other Profile/tab/drawer actions remain unchanged.
- [ ] **Content/layout:** only Customer Service and `+965 50535103`, plus the call/navigation controls; no branch labels/other numbers/social links/icons/placeholders. Check small screen, large text and accessible call/error labels using the current language conventions.
- [ ] **Dialer target:** tap Call Customer Service; verify `+96550535103` in the system phone UI, then cancel **before calling**. Rapid taps while opening must not initiate concurrent opens; returning leaves the screen usable.
- [ ] **Failure/retry:** where the existing owner-controlled device/emulator has no phone handler or rejects the open, verify the clear inline error and re-enabled call button; retry clears/replaces the error appropriately. If that condition is unavailable, record Not Run rather than infer a pass. No actual call.

Reference checked before implementation: [React Native 0.86 Linking](https://reactnative.dev/docs/0.86/linking) and [Expo SDK 57 Router](https://docs.expo.dev/versions/v57.0.0/sdk/router/). **Next: owner manual acceptance; no commit or next-screen work until authorized.**

## B8.1 — Contact Us (SCREEN-019): source analysis (2026-12-26)

**Status: Analysis Complete — Awaiting Owner Approval. Implementation Pending; manual/runtime UAT Not Run.** This request authorizes Contact Us analysis/documentation only, superseding the earlier B8-not-started stop for this bounded analysis. B8 remains in progress at analysis level only; Privacy & Policy and Join Us remain Pending/unstarted. B7.6f remains Completed — Owner Accepted (implementation only), iOS mocked checks 16/16 PASS (existing evidence), physical iPhone verification Not Run, IOS-01/IOS-02 Deferred. No accepted tests repeated.

### Verified current behavior and source

| Area | Source findings |
|---|---|
| Legacy screen | `yamak-mobile/src/screens/ContactUsScreen.tsx:17-37,70-139`: custom safe-area header with translated Contact Us title/back action; four pressable support rows with app logo, localized EN/AR branch name and phone; off-white layout, phone icon and Follow Us footer. No inputs, contact form, email/WhatsApp action, async fetch, loading state or screen-specific API call. |
| Navigation | Profile Contact Us button (`src/components/Profile/ProfileMainButtons.tsx:89`) opens `ScreenNames.ContactUs_Screen`; registered with hidden stack header at `src/navigations/ProfileStack.tsx:36`; custom `AppHeader` calls `goBack()` and mirrors its chevron for Arabic. Separate About screen Contact Us row incorrectly points to Privacy (`src/screens/AboutYamakAppScreen.tsx:41-42`); record as a legacy defect, do not port or repair it in B8.1. |
| Phone action/validation | Legacy `Linking.openURL('tel:' + phone.trim())` only; formatted spaces/parentheses retained. No format validation, handler-availability check, awaited error handling or failure UI. Its item type incorrectly declares name as string although runtime data is `{en,ar}`. There is no form validation because no form exists. |
| Social footer | `yamak-mobile/src/components/ui/FollowUsFotter.tsx:13-38`: explicit taps open fixed X/Twitter, LinkedIn, Instagram and Facebook HTTPS URLs via Linking; no backend dependency or failure handling. Logo/social assets are referenced by `src/constants/AppImgs.ts:2-6`. |
| Expo | `src/app/(app)/(drawer)/(tabs)/profile.tsx:138-166` has no Contact Us entry; no contact route/API module/footer currently found. Existing `/profile/edit` demonstrates the child-route/custom-header pattern; `(app)/_layout.tsx` supplies auth/onboarding protection. Drawer is intentionally Home/Map/Profile only; no new tab/drawer item proposed. |

Legacy contact data (source snapshot, not independently verified as current business contacts):

| Branch (legacy order) | Display phone | Proposed normalized dial target, subject to owner confirmation |
|---|---|---|
| Salmiya | (+965) 50535103 | `tel:+96550535103` |
| Hawally | (+965) 50759505 | `tel:+96550759505` |
| Farwaniya | (+965) 50759505 | `tel:+96550759505` |
| Sabah Salem | (+965) 66917953 | `tel:+96566917953` |

Social targets in the active footer: `https://twitter.com/yamak_kw`; `https://www.linkedin.com/in/yamak-undefined-a0923929a/`; `https://www.instagram.com/yamak.app/`; `https://www.facebook.com/profile.php?id=61552273411460`. No URL was opened or ownership/availability verified. The shared Hawally/Farwaniya number and LinkedIn slug containing `undefined` require owner confirmation; do not silently change them.

### APIs, dependencies and requirement discrepancies

- **Actual Contact Us dependency: none beyond static data, existing locale/navigation/UI and React Native Linking.** `yamak-mobile/src/constants/messages.ts:8` is a WhatsApp message helper called from Vehicle Details, not Contact Us; `MessagesScreen.tsx` is a placeholder. Neither establishes a Contact Us message-submission API.
- Backend `routes/api_mobile.php:41` exposes public `GET /api/mobile/v1/app-setting`; `Mobile/AppSettingController.php:11-19` returns the oldest settings row or 400, but Dashboard `AppSettingController.php:65-78` serializes only app version/test/timestamp fields, not support contacts. No Contact Us/message-submission endpoint was found in the inspected Mobile route/controller surface.
- Backend `Models/Website.php` and `Dashboard/WebsiteController.php:75-119` contain company-specific `contactUs.address.{en,ar}`, phone and email. Public `GET /api/dashboard/v1/websites/domains?domainUrl=...` (`routes/api_dashboard.php:48`, outside dashboard auth) returns a website resource; website admin writes are authenticated. This is a separate website/company contract, not the four Yamak support branches. It is not consumed by Legacy Contact Us and must not be substituted or called from Mobile without an approved requirement. No backend change/migration is needed for legacy parity.
- Canonical plan hierarchy (§0/§3) makes actual Legacy source the functional reference. Archived `13-SCREEN-BY-SCREEN-REBUILD-PLAN.md:895-900` prescribes `/profile/contact` plus phone/mail/WhatsApp, and `02-screen-inventory.md:206-212` attributes WhatsApp/mail behavior and messages.ts to this screen; those channel claims conflict with current source. Preserve the proposed route, but treat extra channels as unapproved scope requiring destinations and a decision.
- `decisions/new-ui/main/contact-us/index.html:13-41` explicitly says PROPOSED/requires approval and uses demo contacts, response-time claims, WhatsApp/FreshChat and a nonfunctional Subject/Message form. It is not approved functional/UI authority. Do not copy fake contacts, promise fast responses, add a Send button without a real contract, or pull FreshChat (B10) into B8.1. Final design approval follows the existing lifecycle.
- Product specification `archive/rebuild/YAMAK-MOBILE-REBUILD-SPEC.md:43-48` requires EN/AR/RTL, but current Expo package/source has no wired i18n/locale switch; existing Profile labels are English. Legacy supplies bilingual branch names. This discrepancy requires an explicit scoped language decision; do not silently claim full bilingual parity or introduce a global localization framework in this slice.

### Recommended smallest implementation (proposal, not approved or implemented)

1. Add `src/app/(app)/profile/contact.tsx` under existing auth/onboarding protection, plus one real Contact Us entry in the existing Profile hub. Back returns to the caller; direct entry without history falls back to `/profile`. Keep tabs/drawer and other Profile actions unchanged.
2. Keep four readonly support entries and approved social URLs local to the screen; preserve legacy EN/AR content and order. Reuse `assets/images/appLogo.png`, theme/safe-area/Pressable patterns and existing `BackIcon`/`PhoneIcon`. Simple labeled social links avoid introducing an icon package or shared footer abstraction for one consumer.
3. Separate display phone from canonical `+965...` dial value; only explicit taps open fixed `tel:`/approved HTTPS targets. Reject missing/malformed targets, await external open, prevent duplicate taps while opening, and show a concise failure message without logging sensitive data. Follow the existing Vehicle Details dialer/error pattern (`src/app/(app)/vehicle/[id].tsx:102,592`) without coupling to provider data, location, POST /requests or request lifecycle. Its private normalizer is not an existing shared utility; do not extract/refactor that feature for four fixed values.
4. No Contact Us fetch/API wrapper/context/store, contact form, email/WhatsApp, chat SDK, new dependency, credential, environment, native permission/configuration or backend change proposed. Preserve existing application-level auth/onboarding/notification networking; local screen data does not imply the whole application makes no requests. Existing TypeScript TS2322 and absent ESLint tooling remain separate limitations.

### Owner decisions required before implementation

- Approve the **four phone entries plus social links** parity scope and confirm current numbers/EN+AR branch labels/URLs, especially the duplicate number and LinkedIn slug. Any email/WhatsApp/form requirement needs verified destinations/contract and separate scope; recommendation is to omit these extras for this slice.
- Resolve language scope: explicitly allow an English functional slice consistent with the current shell while retaining Arabic content for later localization, or approve a concrete EN/AR approach before implementation. Full localization is not currently available to reuse; no implicit exception to product requirements is assumed.
- Approve the functional route/Profile entry and existing-theme implementation. The proposed prototype is not approved; final UI remains subject to the normal design review.

### Focused manual UAT plan (proposed; all Not Run)

Prerequisites: approved implementation/content/language scope; existing app/integration setup and existing Test App User; existing onboarded authenticated session. No new data, accounts or environment. Owner controls any external-app actions; no actual call/message/post is required.

| Case | Owner steps and expected result |
|---|---|
| CU-01 Navigation/gate | Profile → Contact Us → Back restores Profile; direct route with no history falls back to Profile. Unauthenticated entry uses the existing auth gate; tab/drawer unchanged. |
| CU-02 Content | Four branches/order/approved names and display numbers/logo/footer match the accepted source list, including any owner-approved corrections. No demo contacts, form or unsupported channels. |
| CU-03 Dialer | Tap each phone once; verify the expected normalized target in the dialer, then cancel **before calling**. No provider request, message or success/delivery claim. |
| CU-04 Social links | Only with explicit owner permission, tap each approved link; expected browser/app target matches the approved HTTPS URL. No login, posting or contact action. If external navigation is not authorized, leave Not Run. |
| CU-05 Failure/resilience | On an owner-approved device without a dialer or with an unavailable external handler, show a clear failure and keep navigation usable; repeated taps cannot start concurrent opens. Review invalid-target guards from source rather than alter production contacts. |
| CU-06 Layout/language/local data | Small screen, large text and screen-reader labels remain usable; verify the approved language/RTL scope honestly. Once the screen is accessible, static contacts need no screen-specific fetch; global gate/network behavior remains unchanged. |

### Analysis validation and handoff

Source/document inspection only; no application code, API call, external navigation/message, database access, tests/builds, environment change or Git publication. Existing `debug.log` remains excluded/unmodified. Documentation whitespace and focused diff review Passed; runtime/manual UAT Not Run. Only `docs/PROJECT_PLAN.md` and `docs/PROJECT_CONTEXT.md` updated. **STOP awaiting owner decisions/approval for Contact Us implementation only; do not start Privacy & Policy or Join Us.**

## Local Git checkpoint — owner authorized (2026-12-26)

- Owner accepts B7.6f implementation with documented verification limitations and authorizes all reviewed pending project changes to be committed locally on their existing branches. This supersedes historical no-commit/cleanup-only gates for this checkpoint only. No push, merge, rebase, reset, branch deletion/change or B8 work.
- B7.6f: **Completed — Owner Accepted (implementation only)**. Existing iOS mocked tests: **16/16 PASS** (reused evidence, not rerun). Physical iPhone verification: **Not Run**. **IOS-01 and IOS-02: Deferred** in existing Notion tasks. **B8: Pending**. TypeScript TS2322 at `src/components/app-tabs.web.tsx(27,38)` and missing ESLint CLI/config remain documented limitations.
- Reviewed all five repositories: staged/unstaged/untracked files and local branches. All remain on `main`; no pre-existing staged content. Backend implementation committed locally as `6e35acfb3d7860b48ce1a285db005527727b24c2` (`feat(notifications): add canonical inbox and Expo push delivery`). Expo implementation committed locally as `6b924ae93d14fb0ae272f2d616d91ca241614034` (`feat(notifications): add inbox and cross-platform Expo push support`). This documentation is recorded separately from implementation in the containing documentation commit.
- Dashboard, Drivers and legacy Mobile had no pending changes; no empty commits. Expo `debug.log` is an excluded temporary untracked file, retained unchanged. Secrets/credentials, ignored generated native/build output, node_modules and local environment files excluded; dependency lockfile retained with its reviewed dependency changes. No application source rewritten during checkpoint.
- Checkpoint validation: reviewed explicit staged path lists and matching indexed/worktree content; sensitive-content review and staged whitespace checks Passed. Existing source/runtime evidence reused; no tests, builds, database access, migrations or environment recreation performed. Local commits are not deployment or new runtime acceptance.
- Next action: STOP after local commit verification. B8 remains Pending until separately authorized; iOS owner prerequisites and physical UAT remain deferred.

## B7.6f — Completed — Owner Accepted (implementation only, 2026-12-26)

- **COMPLETED — OWNER ACCEPTED (IMPLEMENTATION ONLY). PHYSICAL IPHONE VERIFICATION: NOT RUN.** This owner-authorized implementation continuation supersedes the earlier B7.6f preparation/hold status below. Overall physical iOS acceptance remains open; no build/IPA, delivery pass or deployment is claimed.
- Owner confirms a physical iPhone is available but Apple Developer membership is not currently held. Existing Notion tasks **IOS-01** and **IOS-02** are the approved deferrals; no duplicate task or environment created, no Notion status changed in this continuation.
- Completed credential-independent scope: display name `Yamak`; unchanged bundle `com.yamak.assist`, Expo owner/slug/project ID; existing notification plugin and development/internal physical-device profile; authenticated iOS permission prompt only while undetermined; denied permission is not repeatedly requested; foreground receipt, background notification response/inbox routing, activation/token-change synchronization and session-bound registration reuse the existing architecture.
- Final correction in `src/notifications/push-installation.ts`: normalize native iOS `PROVISIONAL` permission to the existing `provisional` contract in both read/request paths, so an inconsistent root permission status does not block eligible iOS registration; choose the iOS bundle identifier explicitly for iOS registration. Android permission mapping, package/fallback, channel, authentication and delivery behavior preserved. No dependency, backend/API contract, credential, environment or native-directory change.
- Configuration validation **Passed**: resolved app config plus installed configured plugins evaluated with iOS introspection, without generating/writing native files. Verified name, bundle/project identifiers, existing development environment/internal dev-client/non-simulator profile, generated `aps-environment: development`, and no unnecessary silent background mode. Signed entitlement/capability remains a build-time check. An explicit entitlement/background-mode addition is unnecessary; normal visible push uses the existing plugin.
- Focused database-free mocked iOS checks **Passed 16/16**: provisional read/request mapping, authorized registration with deliberately differing platform identifiers, provisional registration, denied/undetermined suppression, missing-project fail-closed, stale token completion, Settings grant on next sync, authenticated prompt/sync, no reprompt for granted/denied/provisional, unauthenticated suppression and cleanup before/during permission work. Executed directly through the installed TypeScript compiler/Node VM with native/API/storage dependencies mocked; no reusable test infrastructure added. Initial harness/default-import mock and introspection setup errors were corrected; final checks passed. No accepted Android test rerun or live/native/device evidence implied.
- Static validation: both notification files have **0 TypeScript syntax diagnostics**. Full `tsc --noEmit` **Failed** only on the existing unrelated `src/components/app-tabs.web.tsx(27,38)` TS2322 (`/explore` typed route). Lint **Blocked**: project ESLint CLI and config absent; no Expo lint bootstrap/dependency install performed. Focused whitespace checks **Passed**. Existing dirty work preserved; no staging/commit/push.
- **IOS-01 — Deferred (owner prerequisite):** obtain paid Apple Developer membership; confirm team/App ID ownership and Push Notifications capability; inspect/reuse or configure APNs and signing credentials; enroll the existing iPhone in ad hoc provisioning. No secret disclosure or unnecessary credential revocation/replacement.
- **IOS-02 — Deferred (depends on IOS-01):** approve/resolve physical iPhone access to the same existing integration backend, verify build variables, produce/install iOS development build, and perform physical push UAT using the existing account/Dashboard and prior B7.6f manual steps below. Current non-production guard and integration launcher allow only `127.0.0.1`, which is phone-local on iPhone; route-specific guard/launcher and HTTPS/ATS/LAN configuration work belongs to this explicitly deferred task. No production fallback or broad transport exception. Metro connectivity alone does not establish API connectivity.
- **B8: Pending — not started. Next recommended development task: B8 source analysis — Privacy & policy, Contact us, Join us (`SCREEN-020`/`019`/`021`)**, following the existing Phase B feature order and lifecycle. Await separate authorization; IOS-01/IOS-02 and pending Push By Topic owner UAT remain tracked independently. No remaining credential-independent iOS push development identified in this review.
- Reference: [Expo SDK 57 iOS permission interpretation](https://docs.expo.dev/versions/v57.0.0/sdk/notifications/#interpret-the-ios-permissions-response). Runtime UAT remains required before full B7.6f acceptance; do not commit before owner acceptance.

## B7.6f — iOS push setup and verification (2026-12-26)

- Status: **IN PROGRESS / BLOCKED BEFORE BUILD / PHYSICAL IPHONE VERIFICATION NOT RUN**. This task supersedes prior cleanup/build stop text only for the requested iOS preparation. Android B7.6e closure (2026-12-22) remains accepted; no completed tests repeated, environment recreated, database accessed, credentials changed or Git commit made.
- Current configuration: Expo SDK `~57.0.25`, expo-notifications `~57.0.26`; iOS bundle ID `com.yamak.assist`; Expo owner `alkashami`, slug `YamakExpoNew`, project ID `03fb0a92-f7e5-42f1-ae28-210dca989584`. Keep identifiers unchanged. Existing `expo-notifications` plugin supplies `aps-environment` during native generation (verified installed plugin source); signed entitlement/Apple Push Notifications capability still requires credential/build verification. No silent/background task processing is required for normal visible notifications; no background mode added.
- Implemented: `app.json` display name changed to `Yamak` for the next generated native build. `src/notifications/PushRegistrationBridge.tsx` now checks permission after authentication on iOS, requests it only when undetermined, then reuses existing registration; effect cleanup prevents a stale session from initiating subsequent work. Denied permission is not prompted again; owner must enable it in iOS Settings. Android branch, token handling, session safeguards and backend API unchanged. Both platform identifiers currently match, so existing appPackage selection supplies the correct value on iOS.
- Reused build profile: `development` already sets `environment: development`, `developmentClient: true`, `distribution: internal`; no simulator target. No new profile/dependency/native project needed. It produces an ad hoc device build after signing prerequisites, and requires Metro during testing. No IPA/build ID/install URL exists from this task.
- Apple/EAS requirements **NOT VERIFIED**: owner access to the existing Expo project; active paid Apple Developer membership and authorized team role; ownership/availability of `com.yamak.assist`; Push Notifications enabled for that App ID; valid distribution certificate and ad hoc provisioning profile including the physical iPhone UDID; APNs key assigned to this app in EAS. Inspect/reuse valid existing credentials; do not revoke/replace them. Apple login/2FA and device enrollment are owner actions; never paste secrets into reports/chat.
- **Device connectivity blocker:** `src/api/config.ts` and `scripts/start-integration.mjs` restrict non-production API access to `http://127.0.0.1:8000/api/mobile/v1/`. On iPhone that is the phone itself; the Android loopback workflow does not establish iPhone connectivity. Metro tunnel alone does not tunnel the API. STOP for owner approval of an iPhone-accessible route to the SAME existing integration backend and the narrowly scoped guard/launcher changes if required. No production fallback, guard bypass, LAN/ATS exception, tunnel or environment change was introduced. iOS HTTPS/ATS and LAN permissions must be assessed once the approved route is known.
- Exact next owner action: confirm Apple Developer team access and availability of the physical iPhone, and approve/specify how it may reach the existing integration backend. Then, from `YamakExpoNew`, use the existing CLI: `npx eas-cli@latest login` if needed; `npx eas-cli@latest credentials --platform ios` to inspect/reuse credentials; `npx eas-cli@latest device:create` only if the phone is not already registered, following its enrollment link on the iPhone. With connectivity/config resolved and existing EAS development variables verified, run `npx eas-cli@latest build --platform ios --profile development`. Select the existing team and credentials; ensure the phone is included in provisioning. No command in this owner sequence was executed here; local Node shim currently has no active version. Do not rebuild Android.
- Owner iPhone verification prerequisites: signed build installed via its EAS install link on the registered iPhone, Metro reachable, approved integration API reachable, existing `Test App User` account and existing Dashboard. Steps: (1) confirm installed label `Yamak`; (2) authenticate and Allow notifications; verify successful iOS installation registration using existing authorized tools without exposing token; (3) send one uniquely titled Dashboard Push To User notification to that account and confirm foreground presentation plus canonical inbox/unread badge; (4) send a second while backgrounded/locked and confirm OS notification; tap it and confirm authenticated inbox routing; (5) verify individual/Mark All read updates and Home/Map badge synchronization on iPhone. Record actual results and build/device/iOS identifiers, excluding secrets. Denied permission: enable in Settings and reactivate to retry registration. No Android retest or test data recreation. Ticket acceptance alone is not device delivery proof.
- Validation: source review and JSON parse passed; focused whitespace check passed for app.json. Bridge TypeScript syntax diagnostics: 0. Typecheck Failed only at the documented pre-existing `src/components/app-tabs.web.tsx(27,38)` TS2322; lint blocked by missing installed ESLint CLI/config (no dependency installation authorized/needed for this task). Build, Apple/EAS remote inspection, permission/token/API/push runtime and physical device checks **Not Run**. B7.6f must remain open until successful owner physical iPhone verification.
- References: [SDK 57 notifications](https://docs.expo.dev/versions/v57.0.0/sdk/notifications/), [Apple credentials and existing APNs keys](https://docs.expo.dev/app-signing/app-credentials/), [internal distribution / iPhone enrollment](https://docs.expo.dev/build/internal-distribution/).

# Yamak rebuild plan

## B7 — Push By Topic Integration, Phase 2 implementation (2026-12-22, backend)

- Status: **IMPLEMENTED / FOCUSED OFFLINE VALIDATION PASSED**; owner live UAT Not Run. STOP before live testing; no Expo source/build, database access, real push send, accepted-test rerun or Git history change.
- Cross-repo note: `yamak-backend/app/Http/Controllers/Api/Dashboard/NotificationController.php::sendToTopic` now allowlists `yamak-all` and creates one `type='all'`, `app_user_id=null` `UserNotification` via `UserNotificationDeliveryService::createAndDeliver()`; `deliver()` fans out to all `AppPushInstallation::scopeDeliverable()` installations using existing `deliverToInstallation()` tracking. Legacy FCM topic delivery is removed from this endpoint (no dual send). Full details, validation, limitations and owner UAT steps in `yamak-backend/docs/PROJECT_PLAN.md`.
- No Expo client change needed: the broadcast parent is visible through existing `UserNotificationController::visibleNotifications()`, rendered by the existing `NotificationsProvider` → `/notifications`, with independent per-user `user_notification_reads` and shared Home/Map `unreadCount` (hide zero, cap `99+`). Users without registered devices still see the inbox row.
- Pending follow-ups: iOS push setup and verification; App display name: Yamak (`app.json` still `YamakExpoNew`). Push By Topic live owner UAT pending; B7.5a Home Notification Bell: owner UAT Passed / closed 2026-12-22.

## B7 — Push By Topic Integration, Phase 1 source analysis (2026-12-22)

- Status: **SOURCE ANALYSIS COMPLETE; NO CODE, DB, SEND, REBUILD OR GIT CHANGES**. STOP before implementation; separate owner approval required for any Phase 2 change.
- Current path: Dashboard `/notifications` → **Push By Topic** (`yamak-dashboard/src/views/notifications/PushByTopic.vue`) → `useNotification.js` (`modelObject.topic` hardcoded `"yamak-all"`, Title/Body fields only) → `notificationActions.js::pushNotificationsTopic` → `POST /api/dashboard/v1/notifications/topics` (`routes/api_dashboard.php`, `auth:sanctum` + `api.area:dashboard`) → `NotificationController::sendToTopic` (`topic`, `message.title/body/data` validation) → `FirebaseNotificationService::sendToTopic` (FCM HTTP v1 `{"message":{"topic":...}}`). Returns the raw FCM response; writes no DB rows.
- Audience/subscription: legacy `yamak-mobile/src/notification/useNotification.ts::subscribeTopic` subscribes devices to FCM topic `yamak-all` (BR-004). `YamakExpoNew` has **no** topic subscription or Firebase messaging; Expo Push API has no topic fan-out, and `app_push_installations` has no topic column. Current topic sends therefore do not reach Expo/Android B7.6e installations. Registration is canonical per-installation (`PUT /api/mobile/v1/push-installations/register`), with audience defined by `AppPushInstallation::scopeDeliverable()`.
- Broadcast storage/display/read: `sendToTopic` stores nothing today. Canonical inbox already supports broadcasts: one `user_notifications` parent with `type='all'` (nullable `app_user_id`) is visible via `UserNotificationController::visibleNotifications()` (`type='all' OR app_user_id=user.id`), with per-user `user_notification_reads` for `mine`, `unread-count`, `mark-read`, `mark-all`; runtime never uses the shared legacy `is_read`. Expo renders this via `NotificationsProvider` → `/notifications`, with Home/Map bells sharing `unreadCount` (hide 0, cap `99+`).
- Recommendation (KISS, no parallel infrastructure): keep the Dashboard UI, route, auth and `{ topic, message }` payload unchanged; restrict `topic` to an explicit allowlist (currently `"yamak-all"` → all active users with a deliverable `app_push_installations` row via `scopeDeliverable()`); create **one** canonical `UserNotification` parent (`type='all'`, `app_user_id=null`, title/body from `message`); minimally extend `UserNotificationDeliveryService::deliver()` so broadcast parents select distinct deliverable installations while reusing `deliverToInstallation()` unchanged (idempotency key `user-notification:<parent-id>:<installation-id>`, generic Expo payload with `notificationId`, invalid-token cleanup). Do NOT call `FirebaseNotificationService::sendToTopic` in the new path (avoid dual FCM + Expo delivery). No migration, new table, new provider or client topic subscription required.
- Risks to address in Phase 2: (1) duplicate delivery if legacy FCM topic fan-out remains active alongside Expo delivery, or if multiple active installations exist per user (per-installation send is intended, inbox stays single); (2) free-form `topic` with no allowlist plus no per-topic authorization — any dashboard token can broadcast to all deliverable devices; (3) account isolation — never mutate shared `is_read` on `type='all'` rows, rely solely on per-user `user_notification_reads`, and use `scopeDeliverable()` (active user + session) so logged-out/expired/deleted accounts are excluded; (4) `message.data` is accepted by validation but not carried by the canonical generic push payload (dashboard UI does not send it); (5) no retry dedupe across separate broadcast calls because each call creates a new parent ID.
- Pending follow-ups remain: iOS push setup and verification; App display name: Yamak (`app.json` still `YamakExpoNew`). Historical Phase 1 record; Phase 2 implemented above, pending owner live UAT.

## B7.5a — Home Notification Action & Unread Badge (2026-12-22)

- Status: **IMPLEMENTED / OWNER UAT PASSED / CLOSED** (owner-reported 2026-12-22). Owner manual UAT confirmed the Home bell and unread badge; no accepted test repeated here. STOP; no rebuild, DB access or Git history change.
- Changed only `src/app/(app)/(drawer)/(tabs)/home.tsx`: added the notification bell to the top-right of the existing Home app bar, mirroring `map.tsx` (`🔔`, `notificationIconWrap`/`badge`/`badgeText` styles, same `iconButton` size, `accessibilityLabel` = `Notifications` or `Notifications, <n> unread`, badge text hidden from accessibility, `router.push('/notifications' as never)`).
- Reuses shared `useNotifications().unreadCount` from the single `NotificationsProvider` in `src/app/(app)/_layout.tsx`; no new API, state store, polling, dependency or notification provider. Badge rules unchanged: hidden when `unreadCount === null || <= 0`, capped at `99+`. Home and Map badges stay synchronized through the shared provider on reads/mutations.
- Home layout and navigation preserved: ☰ drawer trigger unchanged, four Home sections unchanged, no app-bar redesign (brand pill / greeting remain out of scope). `map.tsx`, `notifications-context.tsx` and backend source untouched.
- Focused validation: TypeScript transpile syntax diagnostics 0 for `home.tsx`; `git diff --check` clean (only pre-existing CRLF normalization warning). No native rebuild, automated/accepted test rerun, database access, Git history change, or runtime acceptance claim.
- Owner manual UAT (existing integration app and test data): (1) sign in as the existing test user with at least one unread notification; (2) on Home, confirm the top-right bell shows the same unread count as Map; (3) tap the Home bell and confirm `/notifications` opens; (4) mark one/all notifications read and return to Home and Map — confirm both badges show the reduced count or hide at zero; (5) with >99 unread, confirm `99+`. Record Passed/Failed/Not Run with evidence.
- Remaining pending follow-ups: iOS push setup and verification; Push By Topic integration and UAT; App display name: Yamak (`app.json` still `YamakExpoNew`). Home notification bell is now implemented by this task.

## B7.6e — Final Android Push Closure (2026-12-22)

- Status: **ANDROID SCOPE CLOSED / OWNER UAT PASSED**. This authoritative closure section supersedes earlier B7.6e stop/pending text for the Android push and Maps runtime scope only; historical records below remain unchanged as evidence. STOP after closure; no rebuild, database access, accepted-test rerun or Git history change.
- Owner UAT confirmed successful: Google Maps rendering; device and push token registration; Dashboard **Push To User**; Android push reception and inbox display; individual and **Mark All** read actions; unread badge updates; background push reception and notification tap navigation. Owner manual outcome: **Passed** (owner-reported; not re-executed here).
- Temporary diagnostic artifacts removed (confirmed owner verification complete): deleted `src/notifications/PushDiagnostics.tsx`; removed `PushDiagnostics` import and `ListHeaderComponent={PushDiagnostics}` from `src/app/(app)/notifications.tsx`; removed `PUSH_DIAGNOSTICS_ENABLED`, `diagnosticToken`/`tokenStatus`/`registrationStatus`/`diagnosticError`, `updatePushDiagnostics`, `getPrivatePushDiagnosticToken`, all diagnostic observer calls and the `diagnostics` field of `getPushDebugState()` from `src/notifications/push-installation.ts`. Original registration, revocation, logout safety, `emit()`, `subscribePushRegistration()` and `getPushDebugState()` behavior preserved. No other source, test data, environment config, credentials or safety guard changed.
- Focused static validation: no remaining diagnostic references under `src/`; TypeScript transpile syntax diagnostics 0 for the two modified files; `git diff --check` clean on modified tracked file. No app rebuild, automated/accepted test rerun, DB access, live push or Git history change. Source checks do not establish new runtime acceptance; Android UAT results are owner-reported.
- Preserved documented limitations: offline logout revocation remains best-effort (a still-valid server session may remain deliverable until revoked/expired/reassigned); receipt status is supplied externally, not polled; provider ticket acceptance is not proof of OS delivery; Google-side key validity, API restrictions and Maps SDK console availability remain NOT VERIFIED / owner-only; known unrelated `src/components/app-tabs.web.tsx(27,38)` TS2322 baseline and missing local ESLint config remain unchanged; Notion remains ChatGPT-managed.
- Explicitly pending follow-ups (NOT part of this Android closure): (1) iOS push setup and verification; (2) App display name: Yamak (`app.json` currently retains `YamakExpoNew`); (3) Push By Topic live owner UAT (Phase 2 implemented at top of plan). Home notification bell passed owner UAT and closed in B7.5a above.

## B7.6e — Dashboard Push To User integration (2026-12-22, backend)

- Owner runtime confirmation: Google Maps works, Notifications screen opens, and `Test App User` has one active Android installation with a nonempty Expo push token. This resolves the runtime verification prerequisite recorded in the Maps blocker section below; no key regeneration or Expo rebuild was performed here.
- Owner-approved backend-only integration: `yamak-backend/app/Http/Controllers/Api/Dashboard/NotificationController.php::sendToUser` now uses `UserNotificationDeliveryService` and canonical `AppPushInstallation::scopeDeliverable()`. Dashboard UI, route, request payload and Push By Topic unchanged; no Expo source/build changes and no push sent by this task. Owner UAT through the existing Dashboard **Passed** (see Android closure section above); full details in `yamak-backend/docs/PROJECT_PLAN.md`.

## B7.6e — Google Maps API key blocker (2026-12-22)

- Read-only investigation with `emulator-5554` running; no code/config edits, installs, rebuilds, database/backend/Git changes, credential disclosure or key regeneration. STOP awaiting owner approval. This supersedes the earlier same-day APK check based on the 2026-12-20 pull.
- Running package: `com.yamak.assist/.MainActivity` (`versionName 1.0.0`, `versionCode 1`, debuggable, `lastUpdateTime 2026-12-20 22:01:51`, `/data/app/~~peFxMqo9YhACdynCssZGMQ==/com.yamak.assist-R3zUr9V9UW9g8scBDSuCKw==/base.apk`). Pulled read-only to `D:\OpenCodeTemp\opencode\installed-com.yamak.assist-20261222.apk` (279,969,727 B, SHA-256 `50DA23A3…A0C529`).
- Crash buffer: `FATAL EXCEPTION: androidmapsapi-ula-1`, `Process: com.yamak.assist`, `java.lang.IllegalStateException: API key not found. Check that <meta-data android:name="com.google.android.geo.API_KEY" ...>` from `com.google.android.gms.policy_maps_core_dynamite@264320704` — Maps SDK is present; failure is a missing manifest entry before key validation.
- `aapt dump xmltree` on the installed APK: **zero** `com.google.android.geo.API_KEY` meta-data entries (all meta-data names inspected; values never printed). It does contain Firebase messaging meta-data, `DevLauncherActivity` and `exp+yamakexponew` scheme — a development-client/Firebase build missing the Maps key.
- Existing local key config is intact: gitignored `.env` (`GOOGLE_MAPS_ANDROID_API_KEY`), generated `android/app/src/main/AndroidManifest.xml` and older local `YamakExpoNew/android/app/build/outputs/apk/debug/app-debug.apk` (88,914,456 B, SHA-256 `4EB3D7FD…19BE5`) share the same 39-char key (presence/length/equality only; never printed). Root cause: that key was absent from the build environment when the current 279.9 MB development-client APK was produced, so the falsy-guarded `react-native-maps` plugin skipped meta-data injection. No local APK has both the Maps key and the newer Firebase/dev-client build.
- Google-side validity, API restrictions and Maps SDK console availability: NOT VERIFIED / owner-only (no credential transmission or console access authorized). Emulator Maps Dynamite runtime is present.
- KISS recommendation: do not regenerate the key. For the current B7.6e build, reuse the **existing** `GOOGLE_MAPS_ANDROID_API_KEY` in the build environment (local `.env` or EAS build variable) and authorize one rebuild/install of the development-client profile — no code or config changes. For a zero-rebuild Maps-only check, the older `app-debug.apk` has the key but regresses B7.6e (no Firebase/dev-client bundle support). Owner approval required.
- Existing B7.6e Notion task updated. Owner UAT 2026-12-22 confirmed Google Maps rendering (runtime blocker resolved without key regeneration); Google-side key validity/restrictions/console Maps SDK status remain NOT VERIFIED / owner-only.

## B7.6e — Temporary push diagnostics (2026-12-20)

- Owner-authorized Expo-only continuation: implemented; owner manual verification Not Run. Earlier stop gates are superseded for this diagnostic task only. STOP awaiting owner verification.
- Changed `src/notifications/push-installation.ts`, added `src/notifications/PushDiagnostics.tsx`, and wired the existing Notifications screen header. Diagnostics require `__DEV__ && APP_ENV === 'integration'`; reuse `getPushDebugState()` and observe existing registration only. No extra request, prompt, retry, token acquisition or registration behavior change.
- Displays permission, token acquisition and backend request status plus a fixed sanitized error category. Raw provider/backend errors are withheld. Token is retained in memory only under the diagnostic gate and available through an explicit private reveal; native selectable text provides long-press Copy without dependencies. No token logging, reports or persistence. Reveal hides on background/session change/unmount. OS clipboard contents must be cleared by the owner after use.
- Owner prerequisites: working Android development build loading integration bundle; reuse existing synthetic AppUser 6. No data/environment recreation or build authorized here.
- Manual steps: (1) log in, open Map bell → Notifications and inspect statuses. (2) If permission is denied/undetermined, allow notifications in Android app settings, return and inspect the existing activation-triggered attempt. (3) When token is Acquired, choose View private token, long-press → Select all → Copy privately; Hide afterward and clear clipboard after use. (4) Restart with the saved session and inspect restoration-triggered status. (5) Confirm no panel outside integration or when __DEV__ is false. Report status text only; no token/screenshots of revealed token. Login/activation retains existing network behavior. Request completion is not delivery acceptance.
- Validation: source review complete; typecheck Blocked (Node shim: no active Node.js version); lint Blocked (local ESLint entrypoint absent). No automated tests, new scripts/dependencies, app startup, API/provider calls, database access, backend changes, commit/push/deployment. Runtime acceptance Not Run.
- Required removal after owner manual verification: delete `PushDiagnostics.tsx`, remove screen import/header and temporary diagnostic fields/accessor/observer calls in `push-installation.ts`, preserving original registration/debug behavior. **Removed 2026-12-22** after owner UAT confirmation; see the final Android closure section at the top of this plan. Historical diagnostic implementation above is retained only as record.

## B7.6e — Android Firebase configuration: development environment (2026-12-20)

- Status: configuration source complete; STOP before EAS build. This owner-authorized configuration-only continuation supersedes the earlier cleanup/checkpoint stop for this bounded task. No feature/runtime continuation is authorized.
- Reviewed existing `app.config.ts`: `android.googleServicesFile` already prefers `process.env.GOOGLE_SERVICES_JSON`, then the existing secure local file `D:/AALYASSIN/SecureCredentials/YAMAK/Dev/Android/google-services.json`. Reused unchanged; no file copied into the repository.
- Changed only `eas.json` application configuration: added `build.development.environment: "development"`. Existing `developmentClient: true`, internal distribution, other build profiles, integrations, API configuration, notification implementation and iOS settings remain unchanged.
- Owner-confirmed evidence: the secure local JSON contains Android package `com.yamak.assist`; `GOOGLE_SERVICES_JSON` already exists with secret visibility in the EAS development environment. Local file existence independently verified without displaying/reading credential contents. Remote variable presence/type/value and build-runner availability were not independently inspected. No upload, regeneration, new Firebase project/environment/tool/script or remote change performed.
- The existing EAS variable must be a **File** variable providing the uploaded file path (secret visibility alone does not establish file type). This is a prerequisite, not a request to recreate or re-upload it. The Windows fallback supports local evaluation; cloud availability is not established until a separately authorized build. References: [EAS environment selection](https://docs.expo.dev/eas/environment-variables/usage/), [file variable types](https://docs.expo.dev/eas/environment-variables/#variable-types).
- Lightweight validation Passed: EAS JSON parses; development profile selects development; existing dynamic app config evaluates with zero syntax diagnostics and resolves the environment path or secure local fallback; Android package remains `com.yamak.assist`; notification plugin/iOS config retained. No config/secret payload printed. Hash review confirms unrelated existing files were preserved.
- Typecheck Failed only on the known unchanged `src/components/app-tabs.web.tsx(27,38)` TS2322 (`/explore` route). Lint Blocked by the existing absent local ESLint entrypoint/configuration; no tools installed. No automated tests, database access, app startup, native/EAS build, credential retrieval, commit or push.
- Manual acceptance: Not Run. Prerequisite: separately authorized development build using the existing profile/environment/file variable. Expected: Android Firebase file resolves for `com.yamak.assist`; notification/device runtime acceptance remains separate. No test account needed for this configuration-only check. Owner runtime results must be recorded when supplied, not inferred from configuration evaluation.
- Current state / next step: configuration-only work complete; STOP for owner review before any EAS build. Future iOS support and existing B7.6e/B7.6f application changes are preserved. Notion remains ChatGPT-managed; no update made here.


## Owner acceptance and local Git checkpoint (2026-12-20)

The owner accepted the completed cleanup and documentation consolidation with all documented limitations. Only selective local cleanup/documentation commits are authorized for this checkpoint. Existing B7.6e/B7.6f application changes remain uncommitted and preserved; documentation records preserve their historical evidence without claiming application publication. No database access, migrations, seeders, automated tests, new tools/scripts/environments, push, merge, reset, deployment or EAS build. No verification runs are repeated for this checkpoint. Git index/diff, file-preservation and sensitive-content review only.

STOP after the local Git checkpoint for owner review. Cleanup acceptance does not authorize resuming B7.6e or any application feature work. Historical cleanup verification limitations below remain unchanged. Notion remains ChatGPT-managed.


Checkpoint staged review: imported historical documents contain existing trailing whitespace/blank-line warnings. Their history is preserved; this is a documentation limitation, not a runtime verification result. The earlier cleanup diff-check result covered tracked worktree diffs before these imports were staged. No automated tests or builds were repeated.

## Authoritative documentation

This is the sole authoritative repository plan. [Project context](PROJECT_CONTEXT.md) records verified implementation context. Feature plans in `tasks/`, manual guidance in `testing/`, decisions in `decisions/`, reports in `reports/` and historical records in `archive/` are supporting records; they do not independently authorize execution. Earlier next-step/testing commands are historical wherever superseded by this policy.

[Cross-repository cleanup and verification report](../../yamak-backend/docs/reports/CLEANUP_MANUAL_TESTING_REPORT.md).

## Permanent manual testing policy (owner approved 2026-12-20)

Configure Once - Populate Once - Reuse Everywhere. Owner-executed manual testing is the default. Reuse the permanent integration environment, existing synthetic accounts and existing data; never recreate or repopulate them per task. Do not generate or execute automated tests unless the owner explicitly requests them. Historical automated results remain evidence of their original runs only.

Agents must not connect to any database, read/query/change records, run SQL, migrations or seeders, restore/reset/create databases, or run commands that indirectly access a database. Preserve database configuration, credentials, migrations, seeders, safety guards and integration startup tools. No new environments, safety systems, tools, scripts or replacement testing infrastructure. If an operation requires database access, stop that operation and report the blocker.

Use only relevant lightweight syntax/static/build checks that cannot access databases. Do not run application/provider bootstrap, API probes, integration startup, native/EAS builds or install hooks for cleanup verification. Builds/static checks never establish runtime acceptance.

For each implemented feature, supply prerequisites, the existing test account (no credentials), numbered manual steps and expected results. Record the actual owner-reported outcome as Passed, Failed, Not Run or Blocked, with evidence and limitations. Never infer runtime success from source inspection. Existing accepted results must not be rerun or relabeled.

Preserve all B7.6e/B7.6f application work. Cleanup is owner-accepted with documented limitations. Only the selective local cleanup checkpoint is authorized; STOP afterward for owner review. No push, merge, deployment or EAS build; do not resume B7.6e. Notion remains ChatGPT-managed; this task does not update Notion.

## Cleanup verification (2026-12-20)

Completed: approved notification test modules/fixtures/diagnostics and default test command removed; documentation consolidated. Protected-source and manifest/lock checks Passed. Typecheck Failed only on unchanged app-tabs.web.tsx(27,38) TS2322 (/explore); lint Blocked by missing local ESLint tooling/config. Runtime/manual acceptance Not Run. Documentation link audit: 87 relative links resolved across all five repositories; Git diff whitespace checks Passed in all five. No staging/commit/push/merge or database operations. Cleanup accepted with documented limitations; local Git checkpoint authorized; STOP afterward for owner review. B7.6e is not resumed.

## Current state and next step

- Contact Us (B8.1–B8.3 / SCREEN-019): Completed — Owner Accepted. Owner reports TC-01 through TC-07: 7/7 PASS; no tests rerun. Accepted source and related documentation are included in the owner-authorized local Git closure.
- Existing TypeScript TS2322 at app-tabs.web.tsx(27,38) and absent ESLint CLI/config remain documented limitations. No build/runtime/environment/deployment claim is added by Git closure.
- B7.6f remains accepted for implementation only; prior iOS mocked evidence 16/16 PASS retained, physical iPhone verification Not Run, IOS-01/IOS-02 Deferred.
- Privacy & Policy: Completed — Owner Accepted (B8.6); owner TC-01–TC-05 5/5 PASS, external-opening failure feedback not manually verified. Join Us Pending/unstarted. debug.log preserved.
- Next: STOP after B8.6 authorized local commit/status verification; Join Us Pending/unstarted.

## Historical implementation and verification record

The original rebuild plan follows. Preserve its decisions and evidence; use the current policy and state above for new work.


## B5.9-C.1 — Backend validation safety preflight, 2026-12-06

**READY FOR GUARDED BACKEND TEST EXECUTION** means a viable bounded procedure with mandatory
execution-time gates, NOT tests executed, actual DB availability verified, Android readiness or
execution authorization in this task. B5.9-A and B5.9-B are accepted at source level;16 Backend
update tests plus route assertions remain NOT RUN. EC/EF contracts and uncommitted source preserved.

Existing phpunit.xml forces testing/mysql/127.0.0.1:3306/yamak_test_disposable, empty URL/socket,
array mail/cache/session and sync queue. DatabaseSafety checks raw/effective/named/resolved
configuration, rejects integration/production MySQL targets; testing SafeDatabaseManager checks
before PDO construction; TestCase checks before RefreshDatabase. Guard also permits specific SQLite
strategies elsewhere; this proposed run positively requires mysql. No DB connection performed here.
RefreshDatabase WILL migrate:fresh (all migrations/drop tables), then per-test transaction rollback;
schema/catalog migration writes remain after tests. Target must already exist, be exclusively
approved disposable, and same-PHP-process SELECT DATABASE() must prove exact target before tests.
No cached config file observed; bootstrap would unlink one if present, so stop if it appears.
Mail=array is guarded; sync queue is not a fake. No scoped car/migration integration dispatch found;
future process must pin/verify local logging/storage/broadcast defaults and stop on new outbound work.
Full guard evidence, side effects and exact gated commands in external B5.9_EDIT_CAR_ANALYSIS.md.

**New source-confirmed defect, not runtime reproduced:** API SetLocale middleware merges _locale
into input; UserCarController::update rejects all request->all() keys outside make/model/year.
Valid owned-car PATCH therefore encounters unsupported _locale/422 through normal middleware.
This was missed in the previous source review. Historical source acceptance is preserved, but
correctness now requires targeted correction/review; do not disable middleware or accept arbitrary
client keys to get tests green. Test-environment safety readiness is separate from this defect.
Next bounded task: correct internal-locale versus client allowlist handling under reviewed scope,
then separately authorize guarded focused execution/destructive disposable-DB use. No open-ended
environment investigation. No product edits/tests/PHP bootstrap/DB/HTTP/Android/firewall operations
in C.1; only documentation changed. Eight source hashes captured/preserved and Git diff checked.

B5.8 eight DU cases BLOCKED; B5.9 Android UAT NOT RUN/deferred under unchanged safety gates.
Main/Delete checkpoints and Backend/Legacy state preserved; no Git publication. Owner delegation
and existing TC-04/B56-09 limitations remain binding. Earlier next-step wording is historical where
superseded; do not start runtime UAT automatically.

## B5.9-B — Independent Expo Edit Car implementation, 2026-12-06

**IMPLEMENTED / SOURCE REVIEWED; runtime and automated validation NOT RUN; not published or
runtime accepted.** B5.9-A Backend is accepted at source level. Backend feature/b5.9-edit-car
HEAD a701af080f745928475f724d91f660239fbdba97 retains four uncommitted paths: routes/api_mobile.php,
app/Http/Controllers/Api/Mobile/UserCarController.php, tests/Feature/ApiRouteRegistrationTest.php,
and new tests/Feature/MobileUserCarUpdateTest.php (16 methods plus route assertions; NOT RUN).
Existing guarded PHPUnit target is yamak_test_disposable, never yamak_integration_test.

Accepted PATCH /api/mobile/v1/user-cars/{userCar}: AppUser-owned nondeleted lookup before validation;
only make/model/year optional nullable strings max255/255/20, no Backend calendar restriction.
Omitted fields preserved; identical values200/no save/updated_at change; empty or unsupported/protected
fields422. Standard resource/envelope and401/403/404/422 errors; no schema/duplicate-rule change.

Expo feature/b5.9-edit-car created from accepted main fc12b6fcf49c724ffddad1ede3575c7932e966a2,
NOT Delete checkpoint15ffaf67f62b8e48e156c1dce07cdbe7dd5a940c. Main and Delete remain preserved.
Four source paths: src/api/user-cars.ts typed updateMyCar/apiPatch + barrel src/api/index.ts;
src/hooks/use-my-cars.ts refreshAfterMutation with post-confirmation row reconciliation and
pre-confirmation-GET protection; src/app/(app)/my-cars.tsx independent accessible pencil and one
shared Add/Edit form. EF-01–EF-15 approved: snapshot raw selected values, Edit Car/Save Changes,
changed fields only, untouched null/empty/legacy raw values omitted; intentional clear sends null.
No-op disables/rechecks Save; Edit optional/max255/255/20 only, year stays string. Add's required,
max255/four-digit1900–device-year behavior preserved. One synchronous save guard serializes Add/Edit;
finally releases even on unmount; session-key/mounted checks retained. Selected response ID/owner
validated before Car updated.;404 neutral/close editor/refresh, no automatic PATCH retry. Confirmed
success and later GET error remain separate with Retry; no optimistic update or Delete code.

Source review and git diff --check passed; tests/lint/typecheck/build/HTTP/DB/Android and runtime accessibility NOT RUN.
EU-01–EU-13 pending: Edit tests must cover unchanged null/empty/padded values, intentional null
clears, no-op/reverts and arbitrary year strings<=20; Add-only required/calendar policy is not an
Edit criterion. EU-04/09 add confirmed-update/preexisting-GET/failed-refresh/recovery evidence.
EU-05 duplicate delivery and EU-12 reader behavior need actual observation; EU-13 future Delete
integration only. Full EF matrix/evidence: workspace-root B5.9_EDIT_CAR_ANALYSIS.md B5.9-B section.

B5.8-C.0 source checkpoint accepted/pushed on preserved Delete branch; B5.8-A source accepted only,
B5.8-C final acceptance pending; eight DU cases BLOCKED/no confirmed defect. B5.8-B.1–B.5 closed;
environment investigation closed until concrete new evidence, VM/fail-closed configuration deferred.
Runtime safety gates remain binding: production/fallback/external isolation, local connectivity,
loaded code/API identity, fresh HTTP-process yamak_integration_test proof, matching auth/baseline and
task-owned cleanup before any authorized UAT. Token48 previously revoked; last accepted integration
baseline0 cars/3 users/13 tokens not queried. B5.7 acceptance/TC-04 and B56-09 limitations unchanged.

Owner delegation: routine decisions, bounded implementation, evidence-based acceptance, approved
non-production verification, documentation and scoped Git closure may proceed through reviewed task
instructions without repetitive approval; explicit safety/scope restrictions remain. This task has
no Git publication or runtime authority. Next: review B5.9-B source before separately authorized
validation/source checkpoint; no automatic environment work, runtime UAT, Delete integration or B6.
Earlier statuses/next steps below are historical where superseded by this checkpoint.

## 0. MASTER SOURCE OF TRUTH HIERARCHY

> ⚠️ **Read this section first. When any two documents disagree, apply this order.**

| Rank | Source | Authoritative for |
|---|---|---|
| 0 | **Explicit user decision in the current task** | Outranks every document, including this one. |
| 1 | `PROJECT_CONTEXT.md` | **Verified current implementation state** of `YamakExpoNew` — what exists, what is verified, what is TODO, and every recorded decision. |
| 2 | `PROJECT_PLAN.md` (this file) | **Current execution strategy** — what gets built next, in which order, and under which rules. |
| 3 | Legacy `yamak-mobile` repository | **Functional / business reference** — screens, flows, API contracts, validation, rules, assets/content, required native capabilities. |
| 4 | `docs/rebuild/01`–`11` legacy analysis | **Supporting reference** — reverse-engineered evidence about legacy behavior. Describes the OLD app; not a build instruction. |
| 5 | Current Expo / React Native official documentation | **Technical implementation authority** — how to build/configure on the current platform. |

**Conflict rule:** when documents conflict, **explicit user decisions plus current verified `PROJECT_CONTEXT.md` win.**

**`archive/rebuild/12-rebuild-order.md` is HISTORICAL / SUPERSEDED, not an execution authority.** It has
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
| `PROJECT_PLAN.md` (this file) | Current execution strategy + roadmap + next step | **Rank 2** — plan |
| `archive/rebuild/01-project-inventory.md` … `archive/rebuild/10-user-flows.md` | Legacy functional reference (endpoints, models, rules, flows) | Legacy reference only — never architecture |
| `archive/rebuild/11-rebuild-backlog.md` | Supporting task ledger (status snapshot) | **Not** a sequencing authority |
| `archive/rebuild/12-rebuild-order.md` | Historical execution order (A–G letters) | **Historical / superseded** — non-current |
| `archive/rebuild/13-SCREEN-BY-SCREEN-REBUILD-PLAN.md` | Per-screen requirements + step detail | Screen requirements current; phase/status/order markers historical |
| `archive/rebuild/14-REBUILD-READINESS-REPORT.md` | Point-in-time readiness snapshot (2026-10) | Historical snapshot — non-current |
| `archive/rebuild/EXPO-MIGRATION.md` | One-time migration record (CLI → Expo) | Historical record — migration complete |
| `archive/rebuild/PROJECT-STRUCTURE-LEARNING.md` | Educational folder-layout guide | Current structure reference |
| `archive/rebuild/SECRETS-MIGRATION-CHECKLIST.md` | Secret/key location inventory | Operational — security rules binding |
| `archive/rebuild/YAMAK-MOBILE-REBUILD-SPEC.md` | Product spec + feature list | Current product requirements |
| `docs/rebuild/yamak-rebuild-notion-import.csv` | Notion import snapshot (format-sensitive) | Non-authoritative snapshot — do not rewrite |
| `docs/rebuild/approve-ui/**`, `docs/rebuild/new-ui/**` | Design references / prototypes | Protected — do not modify |

### 0.3 Current execution plan (single source of truth)

- **Current roadmap:** `PROJECT_PLAN.md` §5 (Phase B feature numbering B1…B11).
- **Single next step:** `PROJECT_PLAN.md` §6 (**B8.6 Privacy & Policy owner-accepted; STOP after authorized local Git closure**).
  B5.9-A Backend source accepted; independent main-based Expo Edit implementation source-reviewed.
  B5.8 Delete checkpoint preserved separately; eight DU cases BLOCKED, final acceptance pending.
  B5.7 acceptance/TC-04 and B56-09 limitations remain unchanged.
- **Verified state:** `PROJECT_CONTEXT.md` (CURRENT MASTER STATUS).
- **Task ledger:** `archive/rebuild/11-rebuild-backlog.md` (supporting).
- **Historical order:** `archive/rebuild/12-rebuild-order.md` (non-current).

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
| Expo migration complete (`YamakMobileNew` → `YamakExpoNew`) | ✅ DONE — see `archive/rebuild/EXPO-MIGRATION.md` |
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
| **B** — Core features | 🔄 **IN PROGRESS** — **B5.7 COMPLETED — OWNER ACCEPTED WITH DOCUMENTED LIMITATION (B56-09 remains NOT VERIFIED)** |
| **C–G** (old phase letters) | **SUPERSEDED** — replaced by the Phase B feature numbering in §5.2 (see §5.6) |

#### Current checkpoint — 2026-12-06

B5.7-C owner acceptance and final scoped Git closure. The 2026-11-29 checkpoint below is
retained as history; this section wins where they conflict.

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
`PROJECT_CONTEXT.md` and `PROJECT_PLAN.md` are committed with
`feat(b5): add car creation flow with validation and refresh` and pushed non-force to
`origin/main`; the external `reports/B5.7-C_MANUAL_UAT_REPORT.md` remains outside Git. No product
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
Next gate: owner reviews the existing diff and `reports/B5.7-B_FINAL_REPORT.md`, then separately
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
`reports/B3.6_FINAL_RUNTIME_ACCEPTANCE_REPORT.md` in the workspace root for full evidence and limitations.

**B3.6-E environment recovery audit (read-only):** the immediate config blocker is confirmed, and
`phpunit.xml` is correctly isolated on `yamak_test_disposable`. Read-only metadata shows that
`service_requests` previously held rows (auto-increment `19`) but now has none; the exact cause,
actor, and time are **UNKNOWN** because general/binary logging is off and no backup or destructive
SQL was found. One active AppUser exists, but both stored tokens are dashboard-only and no
`mobile`-ability token exists. Environment recovery is **READY** as a proposal, test data readiness
is **BLOCKED**, B3.6 runtime is **STILL BLOCKED**, and no B3.6 runtime PASS is claimed. See
`reports/B3.6_ENVIRONMENT_RECOVERY_REPORT.md`.

**B3.6-F development config recovery:** the local ignored `.env` now resolves `mysql` at
`127.0.0.1:3306/yamak_integration_test`; only `DB_DATABASE` changed, and credentials, host, port,
`APP_ENV`, and `phpunit.xml` were preserved. PHPUnit continues to target `yamak_test_disposable`.
Configuration correction and environment separation are **PASS** by configuration inspection only:
no HTTP request, database query/write, migration, seed, PHPUnit run, or fixture/user/token creation
was performed. B3.6 real runtime remains **STILL BLOCKED** because no suitable mobile-ability token,
request data, or cross-user fixtures exist, and Request #2 disappearance remains unexplained. See
`reports/B3.6_CONFIG_RECOVERY_REPORT.md`.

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
HTTP POST, or device test was performed. See `reports/B3.6_G1_INTEGRATION_DB_SAFETY_AUDIT.md`.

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
account and absent verified backup remain unresolved. See `reports/B3.6_G1R_SAFETY_HARDENING_REPORT.md`.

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
`reports/B3.6_G1S_SAFETY_READINESS_REPORT.md`.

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
`reports/B3.6_G1U_BACKUP_RESTORE_REPORT.md`.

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
AUTHORIZED**, B3.6 REAL API RUNTIME **STILL BLOCKED**. See `reports/B3.6_G1T_GUARD_HARDENING_REPORT.md`.
**B3.6 is CLOSED after final runtime acceptance.** It remains **CLOSED / COMPLETED** and was not
reopened or rerun. The historical “Do not start B3.7” instruction was superseded by the explicit
B3.7 review-only request.

**B3.7 code review / learning gate + accepted medium fixes: COMPLETE.** Authoritative sources:
workspace-root `reports/B3.7_MY_REQUESTS_CODE_REVIEW.md` (review) and `reports/B3.7_MEDIUM_FINDINGS_FIX_REPORT.md`
(fix verification). Accepted fixes: **B7-01** test-only 404 envelope alignment; **B7-02** legacy v2
GETs reuse the customer-safe Mobile allowlist resources with v2 envelope/shape, owner scoping, auth
and fail-closed POST preserved; **B7-05** detail/error state is id-bound and the screen guards on
`detail.id === requestId`. Low findings **B7-03**, **B7-04** and **B7-06** remain documented but
unimplemented by decision. No Blocker, High or critical security finding. No global error handler,
migration, fixture, DB record or environment file was changed.

**B3.8 design review: COMPLETE (review only).** Authoritative report: workspace-root
`reports/B3.8_MY_REQUESTS_DESIGN_REVIEW.md`. Verdicts: DESIGN REFERENCES **PARTIAL**, MY REQUESTS DESIGN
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
Authoritative report: workspace-root `reports/B3.9_APPROVED_UI_IMPLEMENTATION_REPORT.md`. Modified UI files:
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
`reports/B3.10_FINAL_VERIFICATION_REPORT.md`. B3.10 is now closed at this status; do not reopen B3.6-B3.9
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
`reports/B4.4_FINAL_REPORT.md`.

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
NOT VERIFIED. Workspace-root report: `reports/B4.5_FINAL_VERIFICATION_REPORT.md` (not staged).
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
Analysis history remains in workspace-root `reports/B5.1_MY_CARS_ANALYSIS_REPORT.md`. The owner approved
404 for foreign/nonexistent cars. The existing backend DELETE handler now requires AppUser and
resolves the car through the authenticated user's `cars()` relation before soft-deleting it;
the existing successful resource/envelope and standard error envelope remain. GET/POST, routes,
validation, relationships, schema and shared authentication are unchanged. Focused SQLite-memory
tests: 5 tests / 28 assertions, no assertion failures/errors, with 5 PHPUnit risky warnings for
error/exception-handler removal. Syntax/diff checks passed; Pint controller findings match HEAD.
No persistent DB, MySQL acceptance, live API/device probe or token creation. Report:
workspace-root `reports/B5.2_FINAL_REPORT.md`. Changes remain unstaged/uncommitted; no push. This does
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
Git closure is authorized; details are in workspace-root `reports/B5.2_FINAL_REPORT.md`. Next: review,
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
records remain intact. Workspace-root report: `reports/B5.3_FINAL_REPORT.md`. Next: owner review and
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
Workspace-root report: `reports/B5.4_FINAL_REPORT.md`. Next: owner review, then separately authorize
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
workspace-root `reports/B5.5_FINAL_REPORT.md`. Next: owner review then separately authorize B5.6;
recommended smallest next task is targeted read-only Android acceptance. B5.6/B6 not started.

**B5.6 Android acceptance (2026-11-28) — BLOCKED at precheck.** Emulator `emulator-5554` is
online and the existing development-client package `com.yamak.assist` is installed. Neither
local backend 127.0.0.1:8000 nor Metro 127.0.0.1:8081 accepts TCP connections. The owner-directed
unavailable-backend stop condition was followed: no service start, installation, rebuild or
environment change. B56-01–10 all BLOCKED; counts 0 PASS / 0 FAIL / 0 NOT VERIFIED / 10 BLOCKED.
No runtime PASS/product defect claim, token issuance, API/DB access, user-car/profile change or
session/connectivity alteration. Prior implementation and acceptance history preserved. Report:
workspace-root `reports/B5.6_ANDROID_ACCEPTANCE_REPORT.md`. UAT is incomplete; conditional docs commit/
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
Read-only analysis completed in workspace-root `reports/B5.7_ADD_CAR_READONLY_ANALYSIS_REPORT.md`.
Only `src/api/user-cars.ts` and its barrel export add CreateMyCarRequest (optional nullable
string make/model/year/type/status), CreateMyCarResponse (single MyCar), and createMyCar
through existing apiPost('user-cars', payload). GET is unchanged. Backend source confirms
HTTP 200, authenticated owner assignment and Car/active server defaults; no client defaults,
owner identifiers, UI rules or new error handling were introduced.
Focused installed ESLint passed on both API files; installed TypeScript reported only the
known unrelated app-tabs.web.tsx(27,38) /explore TS2322. Direct Node 22.22.3 used; diff check
passed. No runtime/API/build/data/token operations. External report: `reports/B5.7-A_FINAL_REPORT.md`.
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
Report: workspace-root `reports/B5.7-B_FINAL_REPORT.md`. Four allowed files remain unstaged/uncommitted;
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

> The old A/B/C/D order was also duplicated in `archive/rebuild/12-rebuild-order.md` §2. That file is superseded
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
**NEXT = STOP after B8.6 authorized local Git closure and final status verification; await separate owner instruction.**
B7.6f: Completed — Owner Accepted (implementation only). Contact Us Completed — Owner Accepted; owner manual TC-01 through TC-07: 7/7 PASS, not rerun. Privacy & Policy Completed — Owner Accepted (B8.6), owner TC-01–TC-05 5/5 PASS; external-opening failure feedback not manually verified; Join Us Pending/unstarted. Physical iOS verification is Not Run. IOS-01 (Apple membership/APNs/signing/device enrollment) and IOS-02 (safe existing-backend access, iOS build and physical UAT) remain Deferred in existing Notion tasks. Pending Push By Topic owner UAT remains separate. No automatic implementation, runtime testing or Git publication is authorized by this recommendation.
Earlier B5.9 next-step wording is historical; see the corresponding later closure records rather than treating it as an active execution instruction.

### 6.0 Historical B5.7 next step — superseded by B5.9-B

**NEXT = Await the next owner-authorized scope.**

B5.7 is closed: B5.7-C manual UAT was owner-accepted on 2026-12-06 as Completed — Owner
Accepted with Documented Limitation (4 PASS / 0 FAIL / 1 NOT VERIFIED / 0 BLOCKED). TC-04
remains NOT VERIFIED and there is no confirmed defect; B56-09 remains NOT VERIFIED. The
four-file B5.7 closure is committed as `feat(b5): add car creation flow with validation and
refresh` and pushed non-force to `origin/main`. Do not start Delete Car, Edit Car, Car
Details, final My Cars design work or B6 without explicit owner authorization.

### 6.1 Historical next-step wording — superseded, not an execution instruction

The B2.5B checkpoint below is retained as history only. Current sequencing is the B5.7
closure above, followed by the next owner-authorized scope; the historical priority claim
below has no current authority.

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
- `archive/rebuild/13-SCREEN-BY-SCREEN-REBUILD-PLAN.md` §PHASE 0 and `archive/rebuild/12-rebuild-order.md`
  §"Phase 0 — Foundations" retain the original CLI setup steps as **historical record**.
- The only current artifact of that CLI work is the `assets/images/appLogo.png` asset migrated into
  `YamakExpoNew` (see `archive/rebuild/EXPO-MIGRATION.md`).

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
| YAMAK-MIGRATION-EXPO-001 — move completed rebuild work to Expo | Completed | See `archive/rebuild/EXPO-MIGRATION.md` |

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

- `archive/rebuild/EXPO-MIGRATION.md` decides that **Expo Router replaces**
  `NavigationContainer` / `AuthStackNavigator` / `ScreenNames`. No second React Navigation tree.
- Copy, never invent: endpoints and behavior come from `docs/rebuild/*` and the legacy source.
- No dependency is added without explicit approval; prefer `npx expo install`.
- `ios/` and `android/` are generated (Continuous Native Generation) — never hand-edited. Native
  behavior is configured in `app.json` / `app.config.ts` and config plugins.
- Expo Go only ships its bundled native modules; native-library features require a development build.
- Never commit secrets. See `archive/rebuild/SECRETS-MIGRATION-CHECKLIST.md`.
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


## B5.9-C.2 guarded focused tests (2026-12-08, BLOCKED)

- Final pre-execution source review passed (JSON-body-only payload/allowlist, query cannot mutate, non-JSON/empty -> 422, locale attribute-only; A.1 accepted for validation).
- Guarded C.1 runner attempted Group A first; safety gate failed before PHPUnit started: `SQLSTATE[HY000] [1049] Unknown database 'yamak_test_disposable'` (actual DB identity could not be proven). No migrate:fresh/schema change/fixtures/cleanup.
- Groups A/B/C NOT RUN (A 19 expected, B 2 route assertions, C 5 ownership). EC-BUG-01 source-fixed but not runtime-verified. No integration/production DB access.
- Next: separately authorized disposable-DB preparation/confirmation on local 127.0.0.1:3306, then rerun C.2 guarded groups A/B/C.


## ENV-01 permanent environment configuration (2026-12-08, analysis only)

- Owner directive: fixed integration DB = `yamak_integration_test`; multiple env files; centralized env selection + DB safety in code; reusable dev/test commands; permanent docs. Stop per-feature DB/env setup discovery.
- B5.9-C.2.1 cancelled before execution (task). Prior C.2.1 attempt already created empty local `yamak_test_disposable` (0 tables) after identity checks; retain as permanent reusable automated-test disposable DB exception, no per-task recreation. No migrations/tests run.
- ENV-01 deliverable: `../../yamak-backend/docs/testing/YAMAK_ENVIRONMENT_CONFIGURATION_PLAN.md`. Recommendation: integration/manual UAT -> `yamak_integration_test` only; automated RefreshDatabase PHPUnit -> permanent reusable `yamak_test_disposable` only; fail-closed safety/commands/Expo integration config.
- B5.9-C.2 deferred until ENV-02/ENV-03 implemented and guarded path re-confirmed. B5.8 8 BLOCKED + B5.9 EU-01..EU-13 remain Not Run.


## ENV-02 backend permanent environment implementation (2026-12-08, source-only)

- Implemented permanent backend env policy: fixed `yamak_integration_test` (local/integration/manual UAT, non-destructive) and fixed reusable `yamak_test_disposable` (automated PHPUnit/RefreshDatabase only). No per-feature DB selection/creation.
- Added sanitized templates (`.env.example`, `.env.integration.example`, `.env.testing.example`, `.env.production.example`), local ignored `.env.integration`/`.env.testing` prep, gitignore allowlist for templates. No secrets committed.
- Centralized safety in `DatabaseSafety` + AppServiceProvider boot/command guards + existing SafeDatabaseManager; added `yamak:env-check`; composer `env:check`, `serve:integration`, `test:guarded`.
- Source-only verification (`php -l`, `git diff --check`); no DB/test/server execution. B5.9-C.2 deferred pending explicitly authorized guarded rerun under permanent policy.


## ENV-03 Expo permanent environment implementation (2026-12-08, source-only)

- Expo fixed-env policy implemented (source-only): explicit `EXPO_PUBLIC_APP_ENV` (`development|integration|test|production`), no silent prod fallback, fail-closed validation. Integration/dev/test fixed to local `http://127.0.0.1:8000/api/mobile/v1/`; production fixed to approved prod URL.
- Added env templates + gitignore allowlist; local `.env.integration` prepared; local `.env` set explicit development env. `config.ts`/`buildApiUrl` enforce approved destination; added `start:integration` + `env:check` scripts.
- Expo SDK 57 does not auto-load `.env.integration`; integration is explicit by script. API guard is not full network isolation. ENV-R01..R03 reserved for ENV-04.



## ENV-04.3 guarded environment acceptance (2026-12-08)
BLOCKED. Config-only checks passed; runtime DB identity/lock proofs blocked. Confirmed: lock marker bypass + stale reconnect DB verification cache; port 8000 occupied by unrelated process.

## ENV-04.4 final safety corrections (2026-12-08, source/offline)
Completed: marker trust removed; same-process PHPUnit under real flock; `--verify-only`; cache fail-closed (no auto-delete); PDO-id DB identity verification; local Expo CLI direct invocation. Offline checks passed. ENV-04.5-A/5-B still required before B5.9-C.2.

## ENV-04.1 permanent environment verification (2026-12-08, offline/source-only)

- ENV-R01 FAIL: no enforceable lock for guarded disposable test DB.
- ENV-R02 SOURCE VERIFIED / runtime NOT VERIFIED: integration config guards exist; actual HTTP request-process DB identity still unproven.
- ENV-R03 risk: auto config:clear in shared project dir.
- ENV-R04 PASS (offline) with minor defects (`env:check` integration PASS exit 0; development FAIL exit 1 due missing `.env.development`; script trusts requested env over file APP_ENV).
- ENV-R05 PASS with defect (absolute same-origin credentialed URL accepted by buildApiUrl).
- ENV-R06 SOURCE VERIFIED (explicit production selection, no fallback).
- Next: ENV-04.2 corrections, then ENV-04.3 guarded runtime verification. B5.9 tests/UAT remain deferred.

## ENV-04.5-A current acceptance / handoff — 2026-12-12

**CORRECTION REQUIRED — CONFIRMED INFRASTRUCTURE DEFECT. B5.9-C.2 remains BLOCKED and cannot safely resume.** ENV-04.4 source acceptance and previous actual contention/cache checks are preserved.

Actual `composer test:guarded -- --verify-only` passed, exit 0: testing target yamak_test_disposable, pre-bootstrap gate passed, lock acquired PID [local-only], phpunit_started=false, actual_database=not-checked, table_count=null. Selected cache path passed refusal check; no cache deletion. Local Composer Git ownership warning did not prevent successful script execution; no global Git config changed.

Safety preflight confirmed ENV-045A-01: launcher:54 and tests/bootstrap.php:36 use sys_get_temp_dir(), allowing supported PHP temp-directory overrides to select independent lock files for the same DB. Offline `php -r 'echo sys_get_temp_dir(), PHP_EOL;'` and `php -d sys_temp_dir=D:/AALYASSIN/Projects/work/YamakProject -r 'echo sys_get_temp_dir(), PHP_EOL;'` both exited 0 and returned different directories. No alternate lock file created. Same-process ownership and inherited-marker fixes remain source verified, but stable lock identity fails. Parallel/process-isolation runtime enforcement remains unverified.

ENV-045A-02 limitation: --verify-db uses raw PDO, does not bootstrap effective Laravel configuration/SafeDatabaseManager, and does not query server identity. Per mandatory safety STOP, `composer test:guarded -- --verify-only --verify-db` was NOT RUN (no exit code). No DB/server identity or table count observed. No database connection/mutation, PHPUnit, migration, fixtures, external network, HTTP, server/Expo/Android startup, source edit or Git publication.

AT results: AT-01 SOURCE VERIFIED; AT-02 FAIL; AT-03 PASS (accepted same-path contention evidence); AT-04 SOURCE VERIFIED; AT-05 PASS (accepted cache evidence); AT-06 BLOCKED; AT-07 BLOCKED; AT-08 BLOCKED; AT-09 NOT VERIFIED; AT-10 PASS; AT-11 PASS (no DB access, actual contents unverified); AT-12 BLOCKED. Safe mail/cache/session/queue/filesystem/broadcast/Telescope settings are launcher intentions, not verified effective Laravel service configuration or full network isolation.

Nine feature/test source files plus seven infrastructure files have matching before/after SHA-256; full hashes, sanitized output, acceptance matrix, evidence boundaries and preserved branch/main/Legacy/Delete refs are in workspace-root YAMAK_ENVIRONMENT_CONFIGURATION_PLAN.md, ENV-04.5-A section. Existing source changes preserved.

Current state: B5.8 eight BLOCKED; B5.9 Backend 26 planned/zero executed; Android EU-01–EU-13 Not Run; ENV-04.5-B independently BLOCKED. Notion workflow and six approved statuses unchanged; ChatGPT manages related cards, no network updates performed here. Next bounded action: separately authorize infrastructure correction and renewed acceptance; repeat actual execution-time gates before any later destructive testing. STOP; no automatic B5.9-C.2.
## ENV-04.6 current state / handoff — 2026-12-12

**IMPLEMENTED / OFFLINE VALIDATED; ENV-04.5-A retry and B5.9-C.2 remain BLOCKED pending approved server enrollment.** Historical ENV-04.5-A failed safety acceptance and accepted ENV-04.4 evidence are preserved, not replaced with a runtime pass.

Shared TestExecutionGuard fixes the host lock at D:/AALYASSIN/Projects/work/YamakProject/.yamak-test-locks/yamak_test_disposable.lock, independent of temp settings/CWD/checkout. Both supported entry points use non-blocking flock/private process-local ownership, no fallback/deletion, with finally/shutdown release. Cooperative Windows-host boundary only; arbitrary DB clients are not protected.

Guarded --verify-db and normal/direct test startup now share tests/bootstrap.php, effective DatabaseSafety/SafeDatabaseManager checks and read-only server/database identity plus metadata verification through Laravel; raw PDO runner removed. Missing approved baseline stops before providers/connections. SafeDatabaseManager enforces lock/enrollment before resolution; TestCase repeats preflight/identity before RefreshDatabase. Effective array mail/cache/session, sync queue, local filesystem, log broadcast and disabled Telescope enforced; unsafe driver overrides/routing/URL/socket/PDO options rejected. This does not establish full network isolation. Parallel/process-isolated CLI/XML/metadata/child paths are rejected; canonical XML/bootstrap only.

Actual offline harness: `php yamak-backend/scripts/verify-test-guard-offline.php` exit0, 36 PASS, zero failures and zero resolved DB connections. Actual guarded/direct contention across different CWD/sys_temp_dir/TEMP/TMP/TMPDIR rejected exit1; marker bypass rejected; post-release acquisition exit0; synthetic cache rejected exit1 and preserved. Config-only Laravel checks passed without provider/kernel boot. Seven PHP lint checks exit0; Backend/Expo diff checks exit0. Permanent `composer test:guarded -- --verify-only` exit0, canonical lock acquired PID [local-only], no DB/PHPUnit. No verify-db/retry/PHPUnit/migration/fixture/HTTP/Android/network execution.

No approved full MySQL identity baseline is available. Historical MariaDB10.4.32/C:\xampp differs from currently observed OS process C:\xampp_new\mysql\bin\mysqld.exe (not connected or approved). Required fixed mysql-server-approved.json alongside lock contains owner-approved hostname/port/server_id/datadir/version/version_comment; intentionally absent, no first-connection trust. Separately authorize independent local installation/listener approval and locked read-only enrollment before the existing ENV-04.5-A card's acceptance retry. Full enrollment/retry procedure and exact commands/results are in workspace-root YAMAK_ENVIRONMENT_CONFIGURATION_PLAN.md ENV-04.6 section.

Infrastructure modified: scripts/yamak-test-guarded.php, tests/bootstrap.php, app/Support/DatabaseSafety.php, app/Support/SafeDatabaseManager.php, tests/TestCase.php, phpunit.xml. Created: app/Support/TestExecutionGuard.php and scripts/verify-test-guard-offline.php. Host lock directory/file provisioned and retained; no baseline created. Four required docs updated. All nine B5.9 feature/test before/after hashes MATCH (full values in environment plan); env files/Expo feature sources/branches/main/Legacy/Delete refs preserved. No staging/commit/push.

B5.8 eight BLOCKED; B5.9 Backend26 planned/zero executed; Android EU-01–EU-13 Not Run; ENV-04.5-B independently BLOCKED. Notion workflow and six statuses unchanged; ChatGPT manages updates and reuses ENV-04.5-A card, no network calls here. Next: controlled enrollment, then separately authorized ENV-04.5-A read-only retry. STOP; no automatic retry or B5.9-C.2.
## ENV-04.7 — Owner installation decision and blocked enrollment (2026-12-12)

**Permanent owner decision:** C:\xampp_new is the current approved XAMPP installation. C:\xampp is previous/historical. Use C:\xampp_new for future checks; do not reopen the reason for the path change. ENV-04.6 source/offline validation is accepted. Earlier statements that the current installation directory was unapproved are superseded; approval of the actual server identity tuple remains separate.

Actual OS checks: netstat exit0 reports 0.0.0.0:3306 LISTENING PID [local-only]; Get-Process exit0 confirms c:\xampp_new\mysql\bin\mysqld.exe (started 2026-12-12T16:00:48.450618+03:00). On-disk C:\xampp_new\mysql\bin\my.ini [mysqld] specifies port3306, basedir C:/xampp_new/mysql, datadir C:/xampp_new/mysql/data, server-id1. CIM process command-line query was denied; active configuration selection and actual data directory remain unverified. Wildcard listener is not network-isolation proof.

**ENV-04.7 BLOCKED:** no implemented candidate-only enrollment path exists. Bootstrap, SafeDatabaseManager and verifyDatabase all require an already-approved mysql-server-approved.json, which is absent. Candidate collection would require bypassing a guard or changing infrastructure, both prohibited by this task. Stopped per ENV-04.7 section5; no raw PDO workaround, DB connection, fabricated baseline or source modification. hostname/version/version_comment and all actual SQL identity fields/database/table count remain NOT VERIFIED. Historical owner-reported yamak_test_disposable/table_count0 preserved without treating it as current proof. No complete baseline candidate fabricated or approved.

Full exact commands, sanitized evidence, status of all fields and blocker are in workspace-root YAMAK_ENVIRONMENT_CONFIGURATION_PLAN.md ENV-04.7 section. Next bounded prerequisite is separately authorized safe candidate-only collection support; then controlled collection and explicit owner approval before baseline persistence and ENV-04.5-A retry. No additional database/reinstall required. Nine feature/test files plus eight infrastructure files preserved by hash; existing branches/main/Legacy/Delete refs unchanged. Only four required documentation files updated; no Git mutations.

ENV-04.5-A remains BLOCKED, ENV-04.5-B independently BLOCKED, B5.9-C.2 not resumed. B5.8 eight BLOCKED cases; Backend26 planned/zero executed; Android EU-01–EU-13 Not Run. Notion workflow/six statuses unchanged, no network calls. STOP; no enrollment baseline or acceptance retry executed.
## ENV-04.8 — Restricted candidate-only operation (2026-12-12)

**IMPLEMENTED / OFFLINE VALIDATED; ENV-04.7 ready for separately authorized live retry.** Its historical enrollment circular-dependency failure is preserved. Approved C:\xampp_new/current and C:\xampp/historical decisions unchanged.

New exact command (not run live): `composer test:guarded -- --collect-server-identity` in yamak-backend, flag alone. Shared canonical lock, private candidate collector, fixed testing/mysql/127.0.0.1:3306/yamak_test_disposable. Fresh netstat/Get-Process listener/PID/approved executable corroboration before connection and recheck before output; observed PID is never hardcoded. Effective configuration-only Laravel loading plus existing DatabaseSafety connection validation; no provider/kernel/PHPUnit startup. Private nonpersistent PDO executes only fixed DATABASE()/six server-variable SELECT and table count scoped to yamak_test_disposable. It accepts no caller SQL/connection hook, disconnects before unlocking, returns UNAPPROVED_CANDIDATE only, never writes/approves a baseline. Datadir must match C:/xampp_new/mysql/data. Conflicting args/overrides or missing lock/evidence fail closed.

Normal TestExecutionGuard/DatabaseSafety/SafeDatabaseManager/bootstrap/TestCase/phpunit.xml unchanged, including missing/mismatched baseline requirement. Candidate data is not approved configuration. No general bypass variable or persistence mechanism added; complete network isolation and active configuration-file selection are not claimed.

Actual checks: three PHP syntax checks exit0; new offline harness `php yamak-backend/scripts/verify-server-identity-offline.php` exit0/30 PASS; existing `php yamak-backend/scripts/verify-test-guard-offline.php` exit0/36 PASS/zero resolved connections; Backend diff check exit0. Only synthetic configuration/output/listener inputs and early-refusal/ordinary no-DB subprocesses exercised. Full live collector/OS-inspection/PDO runtime remains source verified only; no MySQL/identity collection, PHPUnit, network request, mutation or baseline persistence.

Modified source: scripts/yamak-test-guarded.php. Created: app/Support/ServerIdentityCandidate.php, scripts/verify-server-identity-offline.php. Updated four required documents. Nine B5.9 before/after source hashes match; other existing guard files unchanged. Full queries, 30-check result matrix, hashes, limitations and procedure: workspace-root YAMAK_ENVIRONMENT_CONFIGURATION_PLAN.md ENV-04.8 section.

Next: explicitly authorize existing ENV-04.7 live retry, collect/reconcile unapproved identity, obtain explicit approval of six actual fields, then separately authorize baseline persistence and ENV-04.5-A acceptance. No automatic progression. B5.8 eight BLOCKED; Backend26 planned/zero executed; Android EU-01–EU-13 Not Run; ENV-04.5-B independently BLOCKED; B5.9-C.2 blocked. Owner installation decision and Notion workflow/six statuses preserved. STOP.
## Permanent YAMAK environment — coordinated completion (2026-12-12)

### Permanent owner decision

Use one permanent environment across the entire YAMAK project: XAMPP C:\xampp_new; MySQL127.0.0.1:3306; integration/manual database yamak_integration_test; automated PHPUnit database yamak_test_disposable; Backend http://127.0.0.1:8000; Mobile API http://127.0.0.1:8000/api/mobile/v1/. C:\xampp remains historical.

Do not create databases or repeat provisioning, architecture analysis, enrollment investigations or successful infrastructure acceptance for every feature. Reuse accepted evidence and existing infrastructure. After final environment acceptance, future authorized Backend feature tests directly use the permanent guarded command and its automatic execution-time configuration/identity/isolation/exclusive-lock safeguards. Repeat investigation/verification only for a relevant change or actual failure. Android/integration-runtime availability must not block independent automated Backend acceptance. No production access or weakened safeguards.

The owner authorizes one coordinated workflow covering the existing ENV-04.8/04.7/04.5-A work. Continue through collection, required explicit server-identity approval, one-time baseline persistence and guarded acceptance without additional routine review gates. No new infrastructure tasks unless a confirmed material defect requires them. B5.9-C.2 destructive execution still requires successful environment acceptance and separate feature execution authorization. Reuse existing Notion cards and six approved statuses; ChatGPT manages Notion updates.

### Actual candidate collection completed

Reused the accepted ENV-04.8 implementation; no source change or repeated offline matrix required.

Command, cwd yamak-backend: `composer test:guarded -- --collect-server-identity` — **exit0**. Existing Composer Git ownership warning was emitted but did not prevent successful guarded execution; no global Git configuration was changed.

Sanitized actual output:
Local-only identity/diagnostic JSON is retained in the workspace environment plan and prepublication evidence copy; excluded from this published document. Accepted results and safety requirements remain recorded.

The actual six-field tuple matches the approved installation, file-configured port/server_id/datadir and historical MariaDB version. Fresh listener/PID/executable checks passed before connection and before return, under the canonical lock. Current database identity yamak_test_disposable and table_count0 were read directly; prior owner-reported empty state is now corroborated by current metadata. Only predefined read-only identity/metadata queries ran, and the collector disconnects before lock release. No unrelated database/schema/business data accessed. Active my.ini selection is still not independently proven; no claim of complete network isolation. PID [local-only] remains observation only, not the persistent identity.

### Required identity approval boundary

Candidate remains UNAPPROVED_CANDIDATE. No approved baseline is persisted yet. Await explicit owner approval of exactly hostname [local-only approved hostname]; port3306; server_id1; datadir C:\xampp_new\mysql\data\; version10.4.32-MariaDB; version_comment mariadb.org binary distribution.

After that approval, the current workflow already authorizes persisting those six string fields once at the existing fixed mysql-server-approved.json path and completing existing ENV-04.5-A acceptance with `composer test:guarded -- --verify-only` and `composer test:guarded -- --verify-only --verify-db`, without another routine permission request. Do not rerun enrollment or completed offline checks without a relevant change/failure. Report acceptance/readiness and stop; do not execute PHPUnit/B5.9-C.2 automatically.

Current state: candidate collection PASS; paused only at the owner-required identity approval boundary. No material collection blocker. Final acceptance and B5.9-C.2 readiness remain pending approval/baseline/guarded acceptance. Independent ENV-04.5-B remains BLOCKED; B5.8 eight BLOCKED; Backend26 planned/zero executed; Android EU-01–EU-13 Not Run. Only four canonical documentation files changed in this coordinated step; source/environment files/branches/Legacy/Delete preserved, no Git mutations, database writes, baseline persistence or PHPUnit.
## Permanent environment FINAL ACCEPTANCE — ENV-04.5-A (2026-12-12)

**COMPLETED — GUARDED AUTOMATED TEST ENVIRONMENT ACCEPTED. READY for separately authorized B5.9-C.2 execution.** This is the current authoritative state, superseding earlier pending/blocked enrollment and automated-environment readiness entries while preserving their history. The owner explicitly approved the exact collected six-field MariaDB identity and authorized one-time baseline persistence plus guarded acceptance. Existing ENV-04.6/04.8 implementation and offline evidence were reused; no offline matrix, discovery, configuration analysis or provisioning was repeated.

### One-time approved baseline

Created, using create-new semantics (no overwrite), the existing fixed host-local file:
`D:/AALYASSIN/Projects/work/YamakProject/.yamak-test-locks/mysql-server-approved.json`.

Local-only identity/diagnostic JSON is retained in the workspace environment plan and prepublication evidence copy; excluded from this published document. Accepted results and safety requirements remain recorded.

All six values are owner-approved strings. No candidate envelope, credentials or bypass flag was persisted. Persistence command exited0. This is a permanent approved identity, not a first-connection auto-enrollment.

### Actual permanent-command acceptance

Cwd: yamak-backend. Exact command:
`composer test:guarded -- --verify-only --verify-db`

**Exit0; gate passed.** Composer emitted the existing Git dubious-ownership warning; the guarded script nevertheless completed successfully. No global Git configuration change was made.

Sanitized actual report:
Local-only identity/diagnostic JSON is retained in the workspace environment plan and prepublication evidence copy; excluded from this published document. Accepted results and safety requirements remain recorded.

This actual run used the existing unified Laravel/bootstrap path, confirmed SafeDatabaseManager, validated effective fixed connection/service settings and actual connected database/server identity against the persisted approval. Canonical lock held through identity/metadata checks; existing implementation purges/disconnects mysql before lock release. Passed gate includes unexpected-cache refusal, strict configuration/routing/URL/socket/options and single-process policy checks. Only read-only SELECT identity and table-count metadata ran; existing database remained at0 tables. No PHPUnit, migrations, seeders, fixtures, schema/data writes, database creation, integration/production access, HTTP, server startup or Android operations.

### Final AT-01–AT-12 matrix

| Criterion | Final result | Evidence |
| --- | --- | --- |
| AT-01 Fixed testing environment | PASS | Actual effective testing/mysql/127.0.0.1:3306/yamak_test_disposable report. |
| AT-02 Actual exclusive ownership | PASS | Canonical flock acquired by actual verification process PID [local-only]; same-process test lifecycle source/evidence retained. |
| AT-03 Contention protection | PASS | Reused accepted ENV-04.6/04.8 actual canonical-lock contention across temp/CWD and release/reacquisition regressions. |
| AT-04 Inherited marker bypass prevention | PASS | Reused accepted inherited-marker contention checks on guarded/direct offline entry; direct PHPUnit execution itself remains source verified, not executed. |
| AT-05 Cache fail closed | PASS | Reused accepted rejection/no-deletion evidence; actual current preflight passed. |
| AT-06 Actual local server identity | PASS | Six actual server fields match independently corroborated and explicitly owner-approved permanent baseline. |
| AT-07 Actual disposable database | PASS | Actual DATABASE() result yamak_test_disposable. |
| AT-08 Effective application/DB safety | PASS | Actual SafeDatabaseManager and effective connection/service report; strict existing gates applied. |
| AT-09 External-service prerequisites | PASS | Actual array mail/cache/session, sync queue, local filesystem, log broadcast, Telescope false; accepted focused-test source review reused. Does not prove complete network isolation. |
| AT-10 Non-destructive verify-only | PASS | Actual verify_only=true/phpunit_started=false; read-only identity/metadata only. |
| AT-11 Existing database preservation | PASS | Actual table_count0 matches collection state; no schema/data write path invoked. |
| AT-12 B5.9-C.2 environment readiness | PASS | Permanent guarded automated environment accepted; actual PHPUnit execution still requires separate B5.9-C.2 authorization. |

### Permanent reuse / current state and next step

The one permanent YAMAK environment is accepted for future development: approved C:\xampp_new; MySQL127.0.0.1:3306; integration/manual yamak_integration_test; automated yamak_test_disposable; Backend http://127.0.0.1:8000; Mobile API http://127.0.0.1:8000/api/mobile/v1/. C:\xampp is historical. Do not create per-feature databases or repeat enrollment/provisioning/architecture analysis/successful acceptance for each feature. Future authorized automated tests directly use the existing `composer test:guarded -- <focused PHPUnit arguments>` command, which retains its actual execution-time gates. Relevant configuration/server changes or real failures require focused review; arbitrary external DB clients/full network isolation are outside the cooperative guard boundary. Baseline changes require controlled approval, never automatic replacement.

No remaining material blocker for automated Backend feature development. Android, port8000 or integration runtime availability is not an automated-test prerequisite; ENV-04.5-B remains independently BLOCKED and was not exercised. No live HTTP/Android acceptance claim. B5.8 eight BLOCKED cases unchanged; B5.9 Backend26 planned/zero executed; Android EU-01–EU-13 Not Run. Next: separately authorized focused B5.9-C.2 execution, without a new environment acceptance phase. STOP; no PHPUnit executed automatically.

Changed only the approved baseline file and four canonical documentation files: YAMAK_ENVIRONMENT_CONFIGURATION_PLAN.md, B5.9_EDIT_CAR_ANALYSIS.md, PROJECT_CONTEXT.md, YamakExpoNew/docs/rebuild/REBUILD-PLAN.md. Existing source/environment files, dirty work, branches/main/Legacy/Delete checkpoint preserved; no Git mutations. Existing Notion cards/six statuses retained; ChatGPT manages their updates, no duplicate environment tasks introduced.
## B5.9-C.2 — Focused Backend execution (2026-12-12)

**FAIL — Group A failed; execution stopped; Groups B/C Not Run.** Permanent ENV-04.5-A acceptance remains valid. No enrollment, discovery, provisioning, architecture analysis or separate environment acceptance was repeated. No automatic source fix or test rerun occurred.

### Confirmed selection and actual command

Before execution, source method enumeration confirmed Group A MobileUserCarUpdateTest19 methods; Group B exactly the two owner-named route/auth assertions; Group C MobileUserCarOwnershipTest5 methods (26 total). No full suite or additional tests selected.

Executed only Group A, cwd yamak-backend:
`composer test:guarded -- --stop-on-failure --do-not-cache-result tests/Feature/MobileUserCarUpdateTest.php`

Execution-time guarded report passed before PHPUnit: actual testing/mysql/127.0.0.1:3306/yamak_test_disposable; approved MariaDB tuple matched; canonical lock held PID [local-only]; SafeDatabaseManager active; effective safe services; initial table_count0. The pre-run report's phpunit_started=false is emitted before the subsequent PHPUnit call; actual subsequent PHPUnit11.5.55 execution is confirmed by its output, not denied by that pre-run field. Runtime PHP8.2.12.

Group A completed with tool/shell exit1; Composer reported its PHP script returned code2 (PHPUnit error/failure code). Time00:06.304, memory50MB. Captured progress `ERRRF`: five completed cases (one error, three risky, one failure), fourteen Group A cases Not Run. No case is reported PASS. --stop-on-failure stopped at the assertion failure; it does not stop earlier error/risky outcomes as --stop-on-error/--stop-on-risky would.

| Group | Planned | Completed | Result | Exit |
| --- | --- | --- | --- | --- |
| A MobileUserCarUpdateTest | 19 | 5 | FAIL:1 error,3 risky,1 failure;14 Not Run | Composer/shell1; PHP script2 |
| B named route/auth assertions | 2 | 0 | Not Run — stopped after A | N/A |
| C MobileUserCarOwnershipTest | 5 | 0 | Not Run — stopped after A | N/A |
| Total | 26 | 5 | 0 PASS;1 failure;1 error;3 risky;21 Not Run | Failed |

**Assertion total NOT VERIFIED / not retained.** The tool's terminal output was truncated from a large exception trace (16,859 tokens reported), omitting the final summary and full risky-test diagnostics. Do not invent assertion counts or risky-test reasons. No rerun was authorized/performed to recover them. A future separately authorized run should capture its complete output to a local file from the start.

### Actual defects and warnings (no fixes)

1. Error: Tests\Feature\MobileUserCarUpdateTest::test_owner_can_update_all_editable_fields_with_existing_resource — `ErrorException: Undefined array key "deleted_at"`, tests/Feature/MobileUserCarUpdateTest.php:46. Focused read-only source inspection confirms the test compares `$before[$field]` and `$after[$field]` including deleted_at; the newly created fixture's original snapshot does not reliably contain that DB-default key. This is a test snapshot/fixture assumption error, not proof that PATCH mutated deleted_at.
2. Failure: Tests\Feature\MobileUserCarUpdateTest::test_existing_string_length_boundaries_and_permissive_year_rule_are_preserved — expected200, actual500 at test line105. Actual DB exception: SQLSTATE[22001]/1406, `Data too long for column 'make' at row 1`, during UserCarController::update save at line91. The requested255-length boundary is not supported by the test-migrated schema as exercised. Existing user_cars migration declares make/model/year string columns without explicit lengths; actual request/schema mismatch is confirmed. No schema/API/test change or full root-cause investigation was undertaken.
3. PHPUnit warning: `Option --do-not-cache-result cannot be used more than once`. User-required command supplied it and the existing runner also appends it. No runner modification or rerun; warning recorded separately from the functional/test failures.
4. Existing Composer Git dubious-ownership warning emitted; did not prevent guarded PHPUnit execution. No global Git config change.

Unexecuted locale/auth/ownership scenarios must not be marked validated. Earlier source acceptance and permanent environment acceptance remain preserved, but feature runtime acceptance has not passed.

### Post-execution identity / residue evidence

Executed only requested read-only post-task verification via `php "$env:TEMP\b59c2-post-residue.php"` — exit0. This temporary inspection script imports XML forced settings, uses existing tests/bootstrap.php under its canonical lock/baseline/SafeDatabaseManager gates without starting PHPUnit, reads the normal identity/table metadata report and COUNT(*) only for app_users/users/user_cars/personal_access_tokens; purges mysql before releasing the lock. No manual cleanup/destructive command or additional tests were run.

Actual result:
Local-only identity/diagnostic JSON is retained in the workspace environment plan and prepublication evidence copy; excluded from this published document. Accepted results and safety requirements remain recorded.

The permanent disposable database was retained. Authorized RefreshDatabase/test-managed migrations changed the initial empty schema from0 to42 tables, which were preserved; no claim that test migrations restore the previous empty schema. No observed row residue in the four relevant fixture/token tables. Other schema tables' row contents were not inspected, so no global zero-row claim. No integration/production connection or database provisioning. Schema left as-is; no manual migration/rollback/truncation/cleanup.

### Preservation and next step

All19 snapshotted source/infrastructure files retain matching before/after SHA-256, including all nine B5.9 feature/test files, ownership tests and existing guard infrastructure. No source edits, automatic fixes, reruns, builds, dependency installs, Android/Expo/server startup or Git mutations. Backend diff check exit0. Updated only four canonical project documents; existing Notion B5.9-C.2 card/workflow remains ChatGPT-managed, no duplicate task created.

Current state: B5.9-C.2 FAIL, not accepted. Next recommended task is separately authorized focused diagnosis/correction of the fixture snapshot and accepted-length/schema mismatch, with source review and then explicit focused rerun authorization. Preserve permanent environment and automatic execution-time gates; do not restart environment enrollment/acceptance for these feature/test failures. Not ready to advance the feature completion workflow to Expo static validation; no Expo validation executed automatically.

B5.8 eight BLOCKED cases unchanged; B5.9 Backend now5/26 completed in this attempt,21 Not Run, assertion total unverified; Android EU-01–EU-13 Not Run; ENV-04.5-B independently BLOCKED. Stop after report.
## B5.9-C.3 — Focused corrections (2026-12-12, static only)

**PARTIALLY IMPLEMENTED; BUG-02 decision blocks rerun.** No PHPUnit, DB connection/query/mutation, migration, build or environment acceptance repeated. Permanent environment and existing42-table schema remain accepted/preserved.

**BUG-01 corrected in source, not tested:** UserCar uses SoftDeletes; makeCar() previously saved and returned an unrefreshed model. Eloquent save syncs known attributes without fetching DB defaults, so the first raw snapshot lacked deleted_at. MobileUserCarUpdateTest.php now returns `$car->refresh()` after the existing timestamp save; installed Eloquent refresh loads persisted attributes and syncs originals. Added assertNull(before.deleted_at) to establish an active fixture. Existing protected-field before/after comparisons, soft-delete check, timestamps, ownership and no-op assertions remain. No null-coalescing workaround or removed assertion.

**BUG-02 confirmed mismatch; no unauthorized schema/business-rule change:**

| Field | Migration-generated column | Add rule | Edit/approved EC-04 rule | Safe current overlap |
| --- | --- | --- | --- | --- |
| make | nullable VARCHAR(191) | nullable string max255 | sometimes nullable string max255 | 191 |
| model | nullable VARCHAR(191) | nullable string max255 | sometimes nullable string max255 | 191 |
| year | nullable VARCHAR(191) | nullable string max20 | sometimes nullable string max20 | 20 |

Source evidence: AppServiceProvider sets Schema::defaultStringLength(191); create_user_cars migration declares strings without explicit widths; installed Blueprint::string uses that default. No later user_cars alteration found in scoped migration search. These widths are **source-derived, not newly queried physical column metadata**: C.2 retained SQL1406 for make but no INFORMATION_SCHEMA widths; this task permits static validation only, so actual per-column metadata remains unverified. The positive test sends255/255/20; negative tests use limit+1. Add and Edit both advertise255/255/20, matching approved B5.9 EC-04. Legacy Add has required inputs, minimum3 make/model and four-digit1900–current-year UI checks, with no maxima or independent Edit contract; it does not justify changing approved limits.

Reducing make/model validation or test boundaries to191 would change the approved contract and regress advertised Add behavior. The smallest contract-preserving direction is explicit255 columns for make/model, but that requires a schema change prohibited here. No migration created/applied, no schema/validator/controller/length-test change, no DB exception suppression. Lengths192–255 can therefore still cause the known DB error; this issue is not claimed fixed. Next required decision: authorize scoped physical-column metadata confirmation and a reviewed schema correction preserving255/255/20, or explicitly approve a business-rule change with Add/Expo/API consequences. Year does not require widening to preserve max20. Reported evidence precedes any schema action.

**BUG-03 unresolved exact cause:** retained ERRRF proves3 risky outcomes but full names/messages/assertion total were truncated; no full retained log available. The intervening source-ordered methods contain explicit assertions. No assertion-free markers or custom handler stack manipulation found in focused test/TestCase. Reviewed installed Laravel bootstrap/lifecycle and PHPUnit handler snapshot logic: Laravel installs handlers, teardown flushState/flushHandlersState restores handlers/re-enables PHPUnit, and PHPUnit emits risky events for stack differences. Pre-run application bootstrap plus per-test app recreation is a possible handler-lifetime cause, not proven for these3 outcomes. No speculative teardown/vendor/guard edits, warning suppression or assertion weakening. Capture complete risky diagnostics and assertion count on next authorized execution.

**BUG-04 corrected future command usage:** existing guarded runner already appends --do-not-cache-result; C.2 supplied it again. Keep runner as sole option source, no infrastructure modification. Corrected future commands (NOT EXECUTED), sequentially, stop on failing group:

```text
composer test:guarded -- --stop-on-failure tests/Feature/MobileUserCarUpdateTest.php
composer test:guarded -- --stop-on-failure --filter '/::(test_mobile_compatibility_routes_are_registered|test_user_car_patch_requires_mobile_authentication_and_uses_the_update_action)$/' tests/Feature/ApiRouteRegistrationTest.php
composer test:guarded -- --stop-on-failure tests/Feature/MobileUserCarOwnershipTest.php
```

For each next authorized run capture complete stdout/stderr locally (PowerShell `*> "$env:TEMP\b59c2-group-a.log"`, corresponding B/C names), immediately preserve `$LASTEXITCODE` and review before progressing. Do not rerun just to recover the historical assertion count.

Static review: refreshed fixture now supplies DB-default keys and aligns raw/fresh snapshots across protected/null/no-op checks; Backend diff check exit0. Untracked test edited sections inspected directly; ordinary tracked diff does not include this new test file. No interpreter/test/build validation; no corrected PASS claim. Snapshot comparison shows only intended test source changed; Controller/TestCase/runner/four Expo files unchanged. Guards/environment/baseline/migrations/Legacy/business code preserved; no Git mutations.

Exact files changed: yamak-backend/tests/Feature/MobileUserCarUpdateTest.php; YAMAK_ENVIRONMENT_CONFIGURATION_PLAN.md; B5.9_EDIT_CAR_ANALYSIS.md; PROJECT_CONTEXT.md; YamakExpoNew/docs/rebuild/REBUILD-PLAN.md.

Historical C.2 evidence unchanged:26 planned,5 executed,1 error,1 failure,3 risky,21 Not Run; assertion count unverified; Composer exit1/PHPUnit exit2. Next: resolve BUG-02 decision/metadata boundary before rerun; determine BUG-03 from complete future output. Existing Notion C.2 card reused for next execution; ChatGPT manages cards/six statuses. B5.8 eight BLOCKED; ENV-04.5-B independently BLOCKED; Android EU-01–EU-13 Not Run. STOP; not ready for C.2 rerun or advancing to Expo static validation. No new environment acceptance phase.
## B5.9-C.4 — Length compatibility migration (2026-12-12)

**IMPLEMENTED / STATIC VALIDATION PASSED; NOT APPLIED. Ready for separately authorized B5.9-C.2 rerun.** Owner approved retaining make255/model255/year20 validation, widening make/model only, leaving year unchanged. Permanent environment acceptance reused; no setup/provisioning/acceptance repeated.

### Physical metadata confirmed

`php "$env:TEMP\b59c4-column-metadata.php"` — exit0. Existing XML-forced settings and testing bootstrap enforce canonical lock, baseline identity and SafeDatabaseManager. Actual database yamak_test_disposable. Only user_cars metadata queried (plus normal automatic identity gates), not business records or unrelated tables/databases:

```sql
SELECT COLUMN_NAME, COLUMN_TYPE, CHARACTER_MAXIMUM_LENGTH, IS_NULLABLE, COLUMN_DEFAULT, CHARACTER_SET_NAME, COLLATION_NAME, EXTRA, COLUMN_COMMENT
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME IN (?, ?, ?)
ORDER BY ORDINAL_POSITION
SHOW INDEX FROM user_cars
```
Parameters: yamak_test_disposable/user_cars/make/model/year.

| Column | Actual type / max characters | Nullable/default | Charset/collation | Extra/comment |
| --- | --- | --- | --- | --- |
| make | varchar(191) /191 | YES / SQL NULL | utf8mb4 / utf8mb4_unicode_ci | empty/empty |
| model | varchar(191) /191 | YES / SQL NULL | utf8mb4 / utf8mb4_unicode_ci | empty/empty |
| year | varchar(191) /191 | YES / SQL NULL | utf8mb4 / utf8mb4_unicode_ci | empty/empty |

MariaDB COLUMN_DEFAULT metadata returned the string representation "NULL". Indexes: unique PRIMARY(id); nonunique user_cars_app_user_id_status_index(app_user_id,status); nonunique user_cars_status_index(status), all BTREE, no prefixes. No make/model/year indexes. Definitions match source findings; no material discrepancy. No metadata query mutated data/schema.

### New migration

Created `yamak-backend/database/migrations/2026_12_12_000001_widen_user_cars_make_and_model_columns.php`.

up() uses Schema::table with explicit string255/nullable/default(null)/charset utf8mb4/collation utf8mb4_unicode_ci/change() for make/model. Year, column positions, existing records and indexes are not altered by the definition. Empty extra/comment remain empty. Historical migration untouched. Nullable default remains implicit SQL NULL (installed MySQL grammar omits a default clause for PHP null), not literal string "NULL".

Reviewed installed Laravel v12.61.1 MySqlGrammar::compileChange(), null/charset/collation modifiers and MariaDbGrammar inheritance; native ALTER TABLE ... MODIFY VARCHAR widening is compatible with MariaDB10.4.32. Existing migrations use change(). No new dependency/upgrade. Actual DDL/data/index preservation remains unexecuted until the authorized test-managed lifecycle; no online/atomic/production deployment claim.

**Rollback is deliberately forward-only:** down() throws RuntimeException before SQL, requiring separately reviewed data-safe narrowing. It cannot silently truncate values longer than191. Standard rollback/refresh encountering it stops; documented limitation. Existing RefreshDatabase uses migrate:fresh, not narrowing down(), so the approved fresh test lifecycle can apply it. No migration/rollback execution occurred.

### Validation / preservation

Migration `php -l` exit0; Backend git diff --check exit0; new-file whitespace search exit1 (no matches). Compatibility/attribute/index preservation reviewed from source. All10 existing source hashes MATCH: Controller, corrected snapshot test, TestCase, guarded runner, four Expo sources, historical migration and AppServiceProvider. No Add/Edit rule, PATCH, ownership, authorization, null/partial/no-op, locale, response or soft-delete change;255/255/20 boundary tests preserved. No PHPUnit, builds, provisioning, schema/data mutation, environment/Expo change or Git mutation.

Files changed: the new migration plus YAMAK_ENVIRONMENT_CONFIGURATION_PLAN.md, B5.9_EDIT_CAR_ANALYSIS.md, PROJECT_CONTEXT.md and YamakExpoNew/docs/rebuild/REBUILD-PLAN.md. Existing42-table physical schema remains unchanged with191 columns until authorized test-managed migration execution.

### Current state / next step

Ready for separately authorized B5.9-C.2 A19/B2/C5 rerun, sequential stop-on-failure. Reuse C.3 commands without duplicate --do-not-cache-result (runner supplies it). Retain complete stdout/stderr and exit codes for assertion counts and unresolved risky-test diagnostics. No corrected tests claimed PASS. BUG-01 fixture refresh remains preserved; BUG-03 exact cause still unconfirmed pending full future output.

Original C.2 evidence preserved:26 planned,5 executed,1 error,1 failure,3 risky,21 Not Run; assertion count unverified; Composer exit1/PHPUnit exit2. B5.8 eight BLOCKED; Android EU-01–EU-13 Not Run; ENV-04.5-B independently BLOCKED. Permanent environment reuse policy/Notion workflow/six statuses retained; ChatGPT manages updates, reuse existing C.2 card. STOP; no automatic migration, PHPUnit rerun or Expo validation.
## B5.9-C.2 rerun after C.3/C.4 — 2026-12-12

**STOPPED — RISKY / unsuccessful.** Separate from the historical first attempt. No automatic fixes, reruns or Group B/C execution. Permanent environment remains accepted; no setup/enrollment/acceptance repetition.

Selection reconfirmed from source: A19 update methods, B exactly test_mobile_compatibility_routes_are_registered and test_user_car_patch_requires_mobile_authentication_and_uses_the_update_action, C5 ownership methods;26 total. Installed PHPUnit supports stop-on-error/risky and fail-on-risky. Runner supplies --do-not-cache-result once, no duplicate supplied.

Actual command (cwd yamak-backend), stdout/stderr captured completely before execution:
```text
composer test:guarded -- --stop-on-failure --stop-on-error --stop-on-risky --fail-on-risky --colors=never --testdox --log-junit D:\AALYASSIN\Projects\work\YamakProject\B5.9-C.2_rerun_evidence\group-a.junit.xml tests/Feature/MobileUserCarUpdateTest.php
```

| Group | Planned | Executed | Assertions | Result |
| --- | --- | --- | --- | --- |
| A | 19 | 1 | 26 | Risky1;18 Not Run;Composer1/PHPUnit1 |
| B | 2 | 0 | 0 | Not Run |
| C | 5 | 0 | 0 | Not Run |
| Total | 26 | 1 | 26 | PASS0/FAIL0/Error0/Risky1/Not Run25 |

Executed test: Tests\Feature\MobileUserCarUpdateTest::test_owner_can_update_all_editable_fields_with_existing_resource (line23). Exact reasons: "Test code or tested code removed error handlers other than its own" and "Test code or tested code removed exception handlers other than its own". Assertions completed without error/failure, but this is not a clean PASS. stop-on-risky halted Group A immediately. No duplicate-option warning; existing Git ownership warning did not prevent execution. Handler-lifecycle diagnosis/correction is the next bounded task, separately authorized; no infrastructure/source fix attempted.

Complete sanitized output, commands, JUnit assertion/count evidence, post-metadata and before/after hashes retained in workspace-root B5.9-C.2_RERUN_REPORT.md and B5.9-C.2_rerun_evidence/group-a.log, group-a.junit.xml, group-a.exit.txt, post-execution.json. No credentials/tokens present in the reviewed output. PHPUnit11.5.55/PHP8.2.12; actual execution-time gates passed with approved DB/server identity, SafeDatabaseManager/effective configuration and canonical lock PID [local-only]. The runner's preliminary phpunit_started=false field precedes the actual confirmed PHPUnit invocation; it is not evidence that no tests ran.

Post-task `php "$env:TEMP\b59c2-rerun-post.php"` exit0, existing guarded bootstrap and read-only scoped columns/fixture counts only: actual DB yamak_test_disposable; make/model varchar255; year unchanged varchar191. All three remain nullable/default NULL/utf8mb4/utf8mb4_unicode_ci/empty extra/comment. New compatibility migration applied via authorized test-managed lifecycle only; no standalone migration/rollback/cleanup. App_users/users/user_cars/personal_access_tokens each0 rows. Snapshot correction no longer errored in this test;255 boundary test was not reached and is not claimed validated. No global zero-row claim for other tables.

20/20 snapshotted source/infrastructure hashes MATCH, including all nine feature/test files and migration; no source edits or Git mutations. Only four canonical docs, complete local report and evidence artifacts added/updated. Existing environment/schema/data retained; no integration/production access, server/Android/Expo operations or manual DB cleanup.

Historical first-attempt evidence remains26 planned/5 executed/1 error/1 failure/3 risky/21 Not Run/assertions unverified/Composer1/PHPUnit2; do not replace it with rerun counts. Current rerun assertions26 are verified by stdout and JUnit. B5.8 eight BLOCKED; Android EU-01–EU-13 Not Run; ENV-04.5-B independently BLOCKED. Reuse existing Notion C.2 card; ChatGPT manages task updates/six statuses. Not ready to advance to Expo static validation. STOP after reporting; no fixes or further execution.
## B5.9-C.5 — Handler lifecycle correction (2026-12-12)

**IMPLEMENTED / STATIC + SYNTHETIC OFFLINE VALIDATION PASSED; ready for separately authorized C.2 rerun.** No PHPUnit, database connection, migration, provisioning or repeated environment acceptance. No corrected runtime PASS claimed.

### Confirmed source-level root cause

Retained report/group-a.log confirms26 assertions, no assertion failure/error, then both removed-other-handlers risky messages. Old normal runner required tests/bootstrap and booted Laravel before starting PHPUnit. PHPUnit also loads configured bootstrap before TestRunner. These pre-test application instances installed Laravel error/exception handlers outside the individual test lifecycle. PHPUnit TestCase snapshots full handler stacks before setUp. Per-test createApplication then boots Laravel again. Laravel tearDownTheTestEnvironment calls HandleExceptions::flushState($this)/flushHandlersState, which restores all current error/exception handlers and re-enables PHPUnit's error handler, removing the earlier application handlers too. PHPUnit compares stacks and emits exactly the retained messages. Installed vendor source confirms registration/restoration/snapshot order; no custom app/bootstrap/test handler registration found. This confirms the pre-test application ownership imbalance, not a missing-assertion issue.

### Two-file correction

- scripts/yamak-test-guarded.php: normal execution keeps preflight, canonical flock/current-process ownership and approved-baseline presence checks, then invokes PHPUnit in the SAME PHP process without booting Laravel first. Full application bootstrap is reserved for explicit verify-db. Output adds verification_stage, distinguishing preliminary pre-bootstrap checks from actual effective-application verification.
- tests/bootstrap.php: keeps direct/guarded preflight, cache/mode/lock/baseline gates, but normal PHPUnit entry returns without creating an application. Laravel handler registration therefore begins inside each individual test lifecycle, after PHPUnit's snapshot. No handler is manually installed/removed by the correction.

Existing Tests/TestCase::createApplication is unchanged: kernel bootstrap, effective DatabaseSafety/SafeDatabaseManager checks, named-connection validation and actual approved server/database identity checks all run before returning the app. Installed Laravel lifecycle calls refreshApplication before setUpTraits, so checks remain BEFORE RefreshDatabase migrations/transactions and test bodies. Same-process lock spans the entire run; safe manager/config/identity/cache/mode gates and lock release remain intact.

`composer test:guarded -- --verify-only --verify-db` still explicitly performs full Laravel verification; plain verify-only remains no-DB. Helpers directly requiring tests/bootstrap must pass both --verify-only and --verify-db arguments to request an application; implicit pre-test application creation is intentionally removed. No baseline bypass or replacement with historical acceptance. Laravel's legitimate per-test exception handling and teardown are preserved; no warning suppression, risky detection change, blanket restoration loops, vendor edits or TestCase lifecycle workaround.

### Actual validation

`php -l yamak-backend/scripts/yamak-test-guarded.php` exit0; `php -l yamak-backend/tests/bootstrap.php` exit0; Backend diff check exit0. Source reviewed installed Laravel HandleExceptions/bootstrap/lifecycle and PHPUnit Application/TestCase snapshot/comparison ordering.

`php "$env:TEMP\b59c5-handler-reproduction.php"` exit0: synthetic PHP built-in handler sequence only, no autoloader/Laravel application/PHPUnit/DB. Results: old_error_stack_changed=true; old_exception_stack_changed=true; corrected_error_stack_preserved=true; corrected_exception_stack_preserved=true. The old simulation registers global+test pairs and removes both; corrected registers/removes only the test-owned pair. No restoration loop added. This models the source-confirmed sequence, not a live framework/test execution.

Before/after hashes: only the intended launcher and bootstrap changed among20 snapshotted sources;18 others MATCH, including all nine feature/test files, corrected deleted_at snapshot, migration, Controller, TestCase, guard classes and Expo files. Baseline/environment/databases/vendor untouched. Live corrected PHPUnit behavior remains NOT VERIFIED pending next authorized rerun.

Exact modified files: yamak-backend/scripts/yamak-test-guarded.php; yamak-backend/tests/bootstrap.php; YAMAK_ENVIRONMENT_CONFIGURATION_PLAN.md; B5.9_EDIT_CAR_ANALYSIS.md; PROJECT_CONTEXT.md; YamakExpoNew/docs/rebuild/REBUILD-PLAN.md. Temporary synthetic script/output retained outside source. No Git mutations or unrelated operations.

### Current state / next step

Ready for separately authorized original A19/B2/C5 rerun, sequential stop-on-failure/error/risky, full output/JUnit capture, runner cache option once. No extra environment acceptance. Latest historical rerun stays1 test/26 assertions/1 risky/0 failure/0 error/25 Not Run/Composer1/PHPUnit1; first attempt stays5 tests/1 error/1 failure/3 risky/21 Not Run/assertions unverified/Composer1/PHPUnit2. Last observed schema make/model255/year191 and zero relevant row residue are historical, not rechecked here. B5.8 eight BLOCKED; Android EU-01–EU-13 Not Run; ENV-04.5-B independently BLOCKED. Notion workflow/six statuses preserved, ChatGPT manages updates; existing C.2 card reused. STOP; no automatic rerun or Expo validation.
## B5.9-C.2 — Final passing rerun after C.5 (2026-12-12)

**PASS — all26 approved focused Backend tests passed; ready for separately authorized Expo static validation.** Permanent environment reused without enrollment/provisioning/acceptance repetition. No source fixes or extra valid test reruns.

| Group | Tests | Assertions | Outcome | Composer / PHPUnit exit |
| --- | --- | --- | --- | --- |
| A MobileUserCarUpdateTest | 19 | 304 | PASS | 0 / 0 |
| B exact two route/auth assertions | 2 | 29 | PASS | 0 / 0 |
| C MobileUserCarOwnershipTest | 5 | 28 | PASS | 0 / 0 |
| Total | 26 | 361 | PASS26;Failures0;Errors0;Risky0;Skipped0;Not Run0 | 0 |

Selection confirmed from source/JUnit. GroupB includes only test_mobile_compatibility_routes_are_registered and test_user_car_patch_requires_mobile_authentication_and_uses_the_update_action. Groups executed sequentially with --stop-on-failure --stop-on-error --stop-on-risky --fail-on-risky, --colors=never --testdox and per-group --log-junit. Runner supplies --do-not-cache-result once. A/C invoked permanent composer test:guarded script directly; B used equivalent C:\xampp_new\php\php.exe C:\ProgramData\ComposerSetup\bin\composer.phar test:guarded entry to preserve the exact regex through Windows quoting. Exact commands, every test name/assertion count and complete sanitized stdout/stderr retained in workspace-root B5.9-C.2_AFTER_HANDLER_REPORT.md and B5.9-C.2_after_handler_evidence/group-{a,b,c}.log/.junit.xml/.exit.txt. No credentials/tokens in reviewed output.

GroupB initial tool launch was rejected before process creation by transient sandbox helper failure. A subsequent batch command suffered regex pipe quoting failure, shell exit255/no JUnit result/no remaining PHP process; diagnostic retained in group-b.shell-launch.log/.exit.txt, not counted as a PHPUnit result. Correct quoting via Composer's PHP entrypoint required no source/infrastructure change; successful GroupB then executed exactly2 tests. Existing Git ownership warning persisted but did not prevent valid executions; no global Git config modification. These launch issues remain separate from test outcomes.

The first update test is formal PASS with26 assertions and no risky/error-handler/exception-handler warnings. Snapshot deleted_at error did not recur. Length-boundary test passed, including255/255/20 persistence and permissive year semantics. All other approved partial/null/unsupported/protected/empty/no-op/auth/ability/ownership/missing/deleted/locale/compatibility tests passed. C.5 lifecycle correction is runtime verified within this focused scope; no full Backend suite, live HTTP/Android or production acceptance claim.

Post-task `php "$env:TEMP\b59c2-after-handler-post.php"` exit0: existing guarded bootstrap explicitly requests verify-only+verify-db, validates actual approved server/database via SafeDatabaseManager under canonical flock, then scoped column metadata and fixture/token COUNT checks. Actual DB yamak_test_disposable; make/model VARCHAR255; year unchanged VARCHAR191; nullable/defaultNULL/utf8mb4/utf8mb4_unicode_ci/empty extra/comment preserved. API limits remain255/255/20. App_users/users/user_cars/personal_access_tokens each0 rows. No global zero-row claim for other tables. New migration effective through authorized test-managed lifecycle; no standalone migration, rollback, manual cleanup or new database. Full post-execution.json retained.

20/20 source/infrastructure hashes MATCH, including all nine feature/test sources, migration and guard infrastructure; full hashes in passing report. No source/environment/baseline/Git changes, no server/Android/Expo operations, integration/production access or infrastructure redesign. Four canonical docs plus new report/evidence updated only. Existing dirty work and checkpoints preserved.

Earlier unsuccessful attempts remain separate/unchanged: first5 tests/1 error/1 failure/3 risky/21 Not Run/assertions unverified/Composer1/PHPUnit2; pre-C.5 rerun1 test/26 assertions/1 risky/25 Not Run/Composer1/PHPUnit1. Do not aggregate those counts into this final26-test pass. B5.8 eight BLOCKED cases, Android EU-01–EU-13 Not Run and ENV-04.5-B independently BLOCKED remain unchanged. Permanent environment reuse policy retained; future Backend features directly use approved guarded commands without a new environment phase. Existing Notion C.2 card/six statuses retained; ChatGPT manages updates.

Current state: B5.9-C.2 completed PASS. Next recommended task: separately authorized Expo static validation, without changing Backend or reopening environment acceptance. STOP; no automatic Expo validation or other task.

## B5.9 — Expo static validation (2026-12-12)

**COMPLETED WITH DOCUMENTED LIMITATIONS.** Edit Car source is compatible with the accepted Backend contract; no B5.9-specific source defect found. TypeScript retains one unrelated baseline diagnostic; lint is blocked before analysis by absent project configuration. Ready for scoped source checkpoint preservation with these limitations, not clean project-wide tooling or runtime acceptance.

### Source review

Reviewed `src/api/user-cars.ts`, `src/api/index.ts`, `src/hooks/use-my-cars.ts` and `src/app/(app)/my-cars.tsx`, with minimal existing HTTP-client and committed Add-source comparison.

- Authenticated PATCH `user-cars/{id}` under the mobile API base; exported optional nullable make/model/year payload only. Server remains authoritative for ownership/mobile ability. Client validates returned selected ID, `_id`, authenticated owner, nullable resource fields and response envelope before success.
- Edit clones original raw values. Unchanged null/empty/padded legacy fields are omitted; changed strings trimmed, deliberate clearing sent as null. Limits 255/255/20 count code points; Edit year remains an optional string. No-op disables Save Changes and is rechecked before request.
- Cancel discards draft without mutation, disabled while saving. Synchronous savingRef prevents duplicate Add/Edit submissions and is released in finally. Session-token/user key remount, mounted checks and hook cleanup prevent previous-account/stale completion updates.
- Confirmed success reconciles the selected row and refreshes GET. 422 maps editable fields and retains draft; 401/403 preserve existing handling; malformed/network/500 responses retain an uncertain-update message without automatic mutation retry. Neutral 404 closes the stale editor and requests GET refresh. Failed refresh preserves confirmed success with separate list error and GET-only Retry.
- Hook serializes GETs, queues post-mutation refresh, overlays newer confirmed values against older GET results and ignores prior-session responses. Source verified, not timing/race simulation.
- Add retains POST, trimmed required inputs, make/model max255, four-digit year1900–device year. `validateDraft` matches committed HEAD exactly. Generalized resource validator retains Add owner/resource checks without requiring an expected update ID. No Add regression found in source; no runtime regression claim.
- Edit action has descriptive accessibility label/role, disabled/busy states and48x48 target. Form labels distinguish optional Edit/required Add; Save Changes/Cancel and alert/live-region feedback are present. Focus order, actual announcements, keyboard/scroll behavior and device accessibility remain unverified.

### Installed-only tooling

Package Expo~57.0.25/TypeScript~6.0.3; installed TypeScript6.0.3, ESLint9.39.5 and eslint-config-expo. Standard Node launcher failed version lookup (exit1: no active version configured). Already-installed `C:\Users\<local-user>\AppData\Roaming\nvm\v22.22.3\node.exe` used directly; version lookup exit0/v22.22.3. No activation, install or system change.

Cwd YamakExpoNew; actual commands:

```text
C:\Users\<local-user>\AppData\Roaming\nvm\v22.22.3\node.exe node_modules/typescript/bin/tsc --noEmit --pretty false --incremental false
C:\Users\<local-user>\AppData\Roaming\nvm\v22.22.3\node.exe node_modules/eslint/bin/eslint.js --no-cache src/api/user-cars.ts src/api/index.ts src/hooks/use-my-cars.ts 'src/app/(app)/my-cars.tsx'
```

TypeScript **exit2**: only `src/components/app-tabs.web.tsx(27,38)` TS2322, `/explore` incompatible with generated routes. No B5.9-file diagnostics. Pre-existing status confirmed by unchanged file versus HEAD, committed `/explore` reference and earlier context entries recording the same diagnostic. No fix or clean-typecheck claim.

ESLint **exit2/BLOCKED before linting**: no `eslint.config.(js|mjs|cjs)`. Installed Expo CLI prerequisite source automatically creates configuration and may install dependencies when absent, so `expo lint` was not invoked. Direct local ESLint yielded a nonmutating diagnostic. No temporary rules/config, automatic fix, cache write or dependency download; no lint PASS claimed.

Complete output/exit files: `B5.9_EXPO_STATIC_evidence/typescript.log`, `typescript.exit.txt`, `lint.log`, `lint.exit.txt`. Initial output-path failure prevented compiler launch; the empty misplaced directory was removed and capture corrected. Sandbox helper launch errors were retried without escalation. No source changes.

### Preservation and handoff

25/25 source/config hashes MATCH, including the four Expo feature files/package.json and accepted Backend/infrastructure. Backend/Expo diff checks exit0 (existing LF/CRLF warnings only). Feature/main/Legacy/Delete refs unchanged. No Backend tests, environment acceptance/enrollment, DB/HTTP/network, Expo/Metro/server/Android, build/install or Git mutations.

Four canonical docs updated with this result; detailed report/output artifacts only added. Backend26/26 tests/361 assertions and both failed-attempt histories unchanged. Separate Windows batch-launch quoting issue remains preserved in `reports/B5.9-C.2_AFTER_HANDLER_REPORT.md`. Notion workflow/six statuses/current card retained; ChatGPT manages updates, no external calls.

Ready for scoped source checkpoint preservation with baseline TypeScript and missing-lint-config limitations explicitly recorded. No B5.9-specific blocker found. Not runtime UAT acceptance; no automatic staging/commit/push or Android UAT. B5.8 eight BLOCKED cases, Android EU-01–EU-13 Not Run and ENV-04.5-B independently BLOCKED unchanged. STOP.


## Source checkpoint publication boundaries (2026-12-12)

This repository documentation is publication-safe. Complete local diagnostic output, the approved six-field server identity, original unredacted documentation snapshots, root environment plan/analysis and raw logs remain local-only outside this repository; they are not checkpoint files. No real .env, credentials, approved baseline, lock/metadata, dump, vendor/node_modules or machine-identity artifact is included.

Portability limitation: accepted Backend TestExecutionGuard uses an explicit Windows-host canonical directory D:/AALYASSIN/Projects/work/YamakProject/.yamak-test-locks, and candidate collection requires the owner-approved C:/xampp_new executable/data paths. These source policy constants are intentionally preserved, not made configurable. A different host/checkout needs an explicitly reviewed host policy and its own separately approved local baseline; copying the repo does not transfer local identity approval. The existing approved baseline remains available locally and is not published. This is not a per-feature environment setup requirement on the accepted host.

Backend accepted evidence:26 tests/361 assertions, zero failures/errors/risky. Expo source compatibility accepted; project TypeScript exit2 solely known app-tabs.web.tsx(27,38) /explore TS2322, no B5.9 diagnostics; ESLint exit2 due missing config, no automatic setup/fix. Android Edit UAT EU-01–EU-13 remains Not Run; ENV-04.5-B independently BLOCKED. Source checkpoint is not final runtime acceptance, a main merge or deployment.

Windows batch-launch quoting limitation remains documented: composer.bat may split an alternation-containing --filter at the pipe; equivalent Composer PHP entrypoint preserved the exact GroupB selection. No shell/runner redesign in this checkpoint. Future focused Backend commands keep automatic lock/config/identity gates; no repeated enrollment/provisioning/acceptance per feature.
## B5.9 source checkpoint — published code receipts (2026-12-12)

This is source checkpoint preservation only: not final Edit Car runtime acceptance, main integration or production deployment. The owner authorized scoped commits/pushes without repeating tests, builds, environment acceptance or database work.

Verified repositories/remotes and unchanged local branch in both: feature/b5.9-edit-car.

| Repository | Commit message | Full SHA |
| --- | --- | --- |
| Backend (github.com/ahmadkashami/yamak-backend) | chore(test): establish reusable guarded testing environment | 923f987140ff834a7b0782a9d0bf36bf06797efa |
| Backend | feat(b5): implement and validate car editing API | 24285241a3909f5134cb073cc723f75ad9def9a0 |
| Expo (github.com/ahmadkashami/YamakExpo) | chore(env): configure reusable Expo integration environment | 6189c2b88b9971ec6ce8535467c21fd803940db9 |
| Expo | feat(b5): implement edit car flow | 7a1b0d55e366cda6db7bb7b58e96222a27e34ec3 |

Actual non-force push and independent ls-remote verification succeeded: Backend feature tip24285241a3909f5134cb073cc723f75ad9def9a0; Expo code feature tip7a1b0d55e366cda6db7bb7b58e96222a27e34ec3. A final documentation-only followup `docs(b5): record source checkpoint publication` carries these verified code receipts and publication-safe canonical docs; its own SHA/final remote tip is recorded by Git and the workspace-local final receipt rather than self-referencing its content.

Reviewed explicit allowlists: Backend19 infrastructure files plus6 feature/test/migration files; Expo8 environment files plus4 Edit source files and2 canonical docs. Backend scope includes guarded lifecycle/config/identity/lock manager, safe templates/ignore rules, integration helpers, owner-scoped PATCH/locale/routes/tests and widening migration. Expo scope includes fail-closed public configuration/local CLI scripts/templates/ignore, typed PATCH/shared Add-Edit form/session/list lifecycle and repository docs. Each staged file set matched its allowlist, staged content was checked for secrets and git diff --cached --check passed. Full private allowlists/commit receipts are workspace-local, not published diagnostic artifacts.

Excluded actual .env files, credentials/keys/tokens, approved local baseline, lock/metadata, machine identity artifacts, raw logs/dumps/temp files and vendor/node_modules. Git ignore rules confirmed for real .env variants; baseline remains available locally. Original unredacted repo docs were copied to a local-only checkpoint evidence directory before publication-safe redaction. Full workspace-root environment plan/analysis and execution reports remain local-only; PROJECT_CONTEXT.md and PROJECT_PLAN.md are the committed sanitized repository documentation. Accepted source Windows host paths remain unchanged, with portability limitation documented above.

Accepted evidence retained, no rerun: Backend26/26 tests/361 assertions/0 failure-error-risky; Expo compatible source/no B5.9 TypeScript diagnostic, unrelated app-tabs.web.tsx(27,38) TS2322 remains, ESLint blocked by missing configuration. Windows batch filter quoting issue preserved separately; use equivalent Composer PHP entrypoint when needed, not an environment redesign. Android EU-01–EU-13 Not Run, ENV-04.5-B independently BLOCKED, B5.8 eight BLOCKED remain. Future feature tests reuse permanent guarded environment/automatic gates without per-feature provisioning/enrollment/acceptance.

Protected refs verified at code publication: Backend main a701af080f745928475f724d91f660239fbdba97; Expo main fc12b6fcf49c724ffddad1ede3575c7932e966a2; Delete checkpoint15ffaf67f62b8e48e156c1dce07cdbe7dd5a940c. Legacy main248da863e15c0ed24e28a5ad57e7dc4963953c90 unchanged. No merge/rebase/cherry-pick/force push or local-only deletion.

Final acceptance prerequisites remain separately authorized Android runtime UAT with required integration safety gates, resolution/explicit acceptance of static-tool limitations and owner final feature acceptance. No runtime/production status inferred from source publication. Existing Notion card/six statuses retained; ChatGPT manages task updates. STOP after final publication receipt; do not proceed to deployment or UAT.
## Owner-authorized main integration — B5.9 (2026-12-12)

The owner explicitly authorizes integrating the accepted Edit Car and permanent environment infrastructure directly into main in BOTH repositories. This supersedes the earlier feature-only publication/no-main-merge restriction for this operation. It does not authorize production deployment/migration, Android UAT or final runtime acceptance.

Pre-merge review after fetching BOTH verified GitHub remotes: both feature working trees/indexes clean, no tracked/untracked/staged surprises; Backend local/remote main a701af080f745928475f724d91f660239fbdba97, Expo local/remote main fc12b6fcf49c724ffddad1ede3575c7932e966a2. Both mains are ancestors of the accepted feature tips and can integrate fast-forward-only without conflicts/divergence. Delete checkpoint is NOT an ancestor of B5.9. No main published before both repository checks passed.

Existing accepted commits are reused, not duplicated:
- Backend923f987140ff834a7b0782a9d0bf36bf06797efa — chore(test): establish reusable guarded testing environment.
- Backend24285241a3909f5134cb073cc723f75ad9def9a0 — feat(b5): implement and validate car editing API.
- Expo6189c2b88b9971ec6ce8535467c21fd803940db9 — chore(env): configure reusable Expo integration environment.
- Expo7a1b0d55e366cda6db7bb7b58e96222a27e34ec3 — feat(b5): implement edit car flow.
- Expocf61e7770222e576ecc714e3dbd8cbd26d9fae77 — docs(b5): record source checkpoint publication.

A documentation-only feature-branch followup records this authorization before switching to main. The same commit will be fast-forwarded into Expo main; immutable final documentation/main SHA and independently verified GitHub main receipts are recorded in the workspace-local environment plan, analysis and B5.9_MAIN_INTEGRATION_REPORT.md after publication. Git main identifies this documentation commit without a self-referential content hash. Backend main target is24285241a3909f5134cb073cc723f75ad9def9a0. No code/test/build/environment changes are needed.

Security scope remains the reviewed Backend25/Expo14 allowlist: actual .env/secrets/baseline/locks/identity/dumps/raw logs/temp/vendor/node_modules excluded. This followup stages ONLY PROJECT_CONTEXT.md and PROJECT_PLAN.md, reviewed for sensitive content. Local approved baseline and environment preserved; no database operations. Root reports/identity/full diagnostic evidence stay local-only; published repository docs stay sanitized. Accepted explicit Windows guard paths/portability limits are preserved, not redesigned.

Acceptance reused without reruns: Backend26/26 tests,361 assertions,zero failures/errors/risky; Expo source compatibility accepted/no B5.9 TypeScript diagnostics. Pre-existing /explore TS2322 and missing ESLint config remain documented, Windows batch filter quoting limitation retained. Android UAT is deferred (EU-01–EU-13 Not Run); ENV-04.5-B independently BLOCKED; B5.8 eight BLOCKED. Future authorized features reuse the permanent environment and automatic execution-time safety checks, without per-feature provisioning/enrollment/acceptance.

Only owner-approved main fast-forwards/non-force pushes are authorized here. Preserve both feature branches, B5.8 Delete checkpoint15ffaf67f62b8e48e156c1dce07cdbe7dd5a940c and Legacy248da863e15c0ed24e28a5ad57e7dc4963953c90. No B5.8 merge, feature deletion, rebase/cherry-pick, force push or bypassing branch protection. Successful source integration is distinct from final runtime acceptance; runtime work requires separate authorization. ChatGPT manages existing Notion workflow/status updates. STOP after verified integration report.
## B6.1 — Favorites source and requirements analysis (2026-12-12)

**ANALYSIS COMPLETE; IMPLEMENTATION NOT STARTED.** Canonical B6 plan: [B6_FAVORITES_PROJECT_PLAN.md](tasks/B6_FAVORITES_PROJECT_PLAN.md) at workspace root. Backend clean main `24285241a3909f5134cb073cc723f75ad9def9a0` and Expo clean main `615c72c6dda51fcc19bfad645f570917c49054a9` verified locally before documentation edits; no refs changed or remote refresh performed.

Source confirms local-only legacy IDs, duplicate append and hard-coded Locations intersection (not an API fallback); no Backend favorites route/model/migration/test found. Existing public vehicle detail GET can resolve saved provider Vehicle IDs. Expo has no Favorites implementation. Recommend no Backend changes, existing Context/SecureStore patterns, deduplicated serialized local mutations, real vehicle resolution, service filters and explicit partial failure handling. Storage capacity/account identity policy and final UI/heart placement remain proposed, not approved. Existing approved drawer/All Vehicles exclusions must be reconciled before adding entry points/hearts; proposed HTML contains demo marketplace cars/prices and is not final requirements authority.

Next: separately authorize B6.2 decision/design closure using the root plan. No implementation, DB access, tests/builds, Android/Expo startup, dependency changes or Git mutations performed. B5.8 eight blocked runtime cases, B5.9 Android EU-01–EU-13 Not Run and independent ENV-04.5-B blocker preserved; accepted earlier evidence not rerun. Permanent guarded testing environment reused for any later authorized work; no new environment acceptance task. ChatGPT manages Notion task https://app.notion.com/p/434504cf860e81259cbfc85c1907255e; no Notion update performed here. STOP after B6.1 report.
## B6.2 — Favorites functional decision closure (2026-12-12)

**FUNCTIONAL SCOPE CLOSED; B6.3 STORAGE READINESS BLOCKED — D2-STORAGE-01.** B6.1 is owner-accepted. Current authoritative decisions/layout/acceptance criteria: [B6_FAVORITES_PROJECT_PLAN.md](tasks/B6_FAVORITES_PROJECT_PLAN.md), section 11. Earlier B6.1 proposals remain historical. No repeated approval is needed for closed D1/D3-D6 or the approved Context architecture/storage behavior.

Approved D1: local provider Vehicle IDs only; existing detail GET; no Backend/API/schema/cloud sync/Legacy migration. D2: one React Context/storage module, unique positive safe integer IDs, hydration before empty/mutation, serialized writes, visible membership only after persistence success, retryable errors without overwriting unread storage; no Zustand, silent truncation or invented business cap. D3: account namespace using verified AuthProvider user.id (Backend appUserResource emits AppUser primary key; _id is its string form), saves retained across logout/login, previous session state immediately hidden on published auth transition and stale async work ignored. Auth contracts remain unchanged; Favorites locally blocks on missing/invalid id because existing restored-session validation checks only email.

Approved D4: Profile entry + authenticated /favorites outside Drawer/tabs + one accessible Vehicle Details header heart + Favorites removal/details navigation/back conventions. No fourth tab, Drawer/Home/All Vehicles hearts or Details redesign; other card hearts explicitly deferred. D5: existing theme/vertical VehicleItem/sibling accessible remove, real data and service filters/All, loading/empty/filtered-empty/pull-to-refresh/partial errors/Retry/Browse Map. Functional specification complete; final visual-reference approval is not claimed. D6: existing getVehicleById with bounded requests (technical setting: three), saved order, no duplicate in-flight ID lookup, successful rows retained, removable unavailable rows, no automatic deletion of offline/unresolved IDs, no fleet-page crawl, generation protection after removal/logout/account switch/unmount.

Storage source review: installed SecureStore57.0.4 accepts strings and delegates whole payloads to native Keychain/encrypted SharedPreferences; no supported growing-list capacity guarantee, and web implementation is empty. Platform size/errors and installed Android unchecked commit Boolean are source caveats, not runtime-reproduced failures. SecureStore is suitable for small native values; an uncapped collection cannot be declared reliable in one value. **New material decision D2-STORAGE-01:** recommend one AsyncStorage dependency for nonsecret account-scoped IDs; it is unencrypted and still subject to platform/device capacity. Dependency/compatible version not installed or selected here. Owner must approve this persistence alternative (or give another supported requirement) before B6.3. No arbitrary Favorites limit or chunking architecture is introduced to avoid that decision.

Approved sequence: B6.3 Local State & Persistence -> B6.4 Favorites Screen & Data -> B6.5 Navigation & Heart Wiring -> B6.6 Validation & Acceptance -> B6.7 Git Closure. No Backend implementation/tests needed if unchanged. Next: resolve only D2-STORAGE-01, then separately authorize B6.3. This task performs documentation/source review only: no application/Backend/reference changes, tests/builds, database access, startup, install, environment redesign or Git mutations. B5.8/B5.9 deferred runtime work and permanent environment acceptance remain preserved. Notion B6.2 https://app.notion.com/p/434504cf860e810784ffdfa82d501706 remains managed by ChatGPT; no Notion update made here.
## B6.3 — Favorites local state and persistence (2026-12-12)

**IMPLEMENTED / SOURCE REVIEW COMPLETE; runtime scenarios NOT RUN.** Owner accepted B6.2 D1-D6 and approved AsyncStorage for nonsecret IDs, closing D2-STORAGE-01. Authoritative implementation/storage/session details and pending acceptance: [B6_FAVORITES_PROJECT_PLAN.md](tasks/B6_FAVORITES_PROJECT_PLAN.md), section12. Earlier blocked/storage proposals remain historical and are superseded.

Installed only direct dependency @react-native-async-storage/async-storage2.2.0 through local Expo57 CLI/npm using existing Node22.22.3 and process-local EXPO_OFFLINE SDK mapping. Standard shim failed; sandbox npm registry EACCES retry succeeded with authorized network escalation. Package/lock review: one direct dependency, only three new lock entries (AsyncStorage2.2.0, merge-options3.0.4, is-plain-obj2.1.0), no changed/removed existing locked packages. Expo~57.0.25/React19.2.3/React Native0.86.3 preserved. npm also pruned234 local packages without lockfile removals and reported21 audit findings; no audit fixes/additional dependency work performed.

New files: src/favorites/favorites-storage.ts, favorites-context.tsx, index.ts. Existing src/app/(app)/_layout.tsx wraps its authenticated protected Slot with FavoritesProvider. One shared React Context plus dedicated storage module, no new state library. Exact key yamak:favorites:v1:${userId}, from validated useAuth().user.id; value ordered unique positive safe integer Vehicle IDs only. No auth/SecureStore/API contract changes. Installed native getItem conflates empty string with absence, so one-key multiGet preserves empty corrupt data for explicit parse rejection. Missing key is ready-empty; invalid JSON/shape/ID or read errors block readiness/mutations without repair writes.

Interface: favoriteIds (readonly), isReady, isLoading, isMutationPending, storageError, isFavorite, addFavorite/removeFavorite/toggleFavorite (Promise<void>), retryHydration. Add/remove are idempotent; committed order preserved. Visible membership changes after successful persistence only; mutation errors retain prior membership and reject to caller. Retry must repeat explicit action intent. No AsyncStorage.clear/delete, Legacy migration or arbitrary collection cap.

Session safety: render masks previous-session snapshots immediately; layout lifecycle invalidates old callbacks on switch/token change/unmount. Token is only an in-memory generation marker, never storage identity/payload. Session mutation queue derives from latest committed IDs. Module-level per-account storage queue survives remounts: new same-account hydration waits for started writes; old queued actions are skipped. Started native writes retain captured account key and cannot publish into another session. Logout retains saves; prior memory clears on the published auth transition without changing AuthProvider behavior. Invalid restored IDs never access a shared namespace.

Validation: source/API/peer/SDK mapping review and dependency diff comparison complete; git diff --check passed. Tests, lint/typecheck, builds, runtime storage/native module availability, Android/Expo startup and API/DB probes NOT RUN per owner restriction. Acceptance cases recorded for relaunch, duplicates, invalid IDs/corruption, read/write errors, rapid actions, switch/logout/relogin and delayed-write races. Existing B5.8/B5.9 deferred work/accepted historical evidence/permanent environment remain unchanged. No Backend/reference/other screen changes.

Current state: B6.3 source foundation complete, runtime acceptance pending. Next separately authorized task B6.4 Favorites Screen & Data; no screen/resolver/Profile entry/Details heart/card controls started. B6.5/B6.6/B6.7 remain pending; no staging/commit/push. Notion https://app.notion.com/p/434504cf860e814ab844c19d51cf6819 managed by ChatGPT; no update performed here. STOP after reporting.
## B6.4 — Favorites screen and vehicle resolution (2026-12-13)

**IMPLEMENTED / SOURCE REVIEW COMPLETE; runtime acceptance NOT RUN.** Current behavior/evidence/scenarios: [B6_FAVORITES_PROJECT_PLAN.md](tasks/B6_FAVORITES_PROJECT_PLAN.md), section13. New source files only: src/hooks/use-favorite-vehicles.ts and src/app/(app)/favorites.tsx. Existing accepted B6.3 persistence/provider/dependency source is unchanged. File-based routing discovers authenticated /favorites outside Drawer/tabs without a registration edit; no Profile entry or Details heart (B6.5) started.

Resolver consumes saved IDs/readiness plus current auth session, validates existing detail response envelope/identity and card/filter fields, preserves saved order, and exposes entries (id/vehicle/loading/error), isLoading/isRefreshing, refresh and retry(id?). A private shared queue limits detail requests to3, including obsolete active requests across refresh/remount; in-flight ID registry prevents duplicate lookups. Lifecycle/generation guards drop old queued work and ignore completions after removal/ID changes/account/token changes/logout/unmount/new refresh. Same-account successful cards survive refresh errors; unresolved IDs remain saved/removable/retryable. No fleet-page crawl, storage changes or automatic offline/404/500/error pruning.

Screen uses existing theme, vertical VehicleItem, ApiErrorRow, MapServiceChips, Back icon and safe areas. Unique real service IDs/All filter; unresolved entries remain visible because service match is unknown; disappeared selected service returns All. Separate states cover storage hydration/read error, ready-empty/Browse Map, vehicle loading, populated/partial/all-failed, filtered-empty, refresh and persistence-removal errors. Remove is a sibling button with pending/readiness guards and explicit intent retry; no optimistic removal or card navigation side effect. Existing back fallback /profile, card /vehicle/id and Browse Map /map. Screen-owned controls declare roles, labels, selected/disabled/busy and loading/error accessibility. No final visual/runtime approval claimed.

Validation limited to source/API/resource/local declaration review, whitespace checks and git diff --check.13 preservation-target SHA256 matches: dependency manifests, accepted layout/Profile/Details/My Cars, all Favorites foundation/auth files. Backend/Legacy working trees unchanged. No HTTP requests, DB operations, tests/lint/typecheck/builds, startup, dependencies, infrastructure/reference changes or Git mutations. Prior npm pruning234/audit21, native module availability, baseline TypeScript/ESLint and deferred B5.8/B5.9/runtime/ENV-04.5-B findings preserved. Future acceptance scenarios documented; none executed.

Current state: B6.4 source complete; next separately authorize B6.5 Navigation & Heart Wiring. B6.6 acceptance/B6.7 Git closure remain pending. Notion https://app.notion.com/p/434504cf860e81f68995d1cb66b61073 managed by ChatGPT; no update performed here. STOP after reporting, no automatic B6.5.
## B6.5 — Favorites navigation and heart wiring (2026-12-13)

**IMPLEMENTED / SOURCE REVIEW COMPLETE; runtime acceptance NOT RUN.** B6.3/B6.4 source acceptance retained. Current implementation/evidence/remaining scenarios: [B6_FAVORITES_PROJECT_PLAN.md](tasks/B6_FAVORITES_PROJECT_PLAN.md), section14. This task modifies only Profile, Vehicle Details and the three canonical docs; accepted Context/storage/resolver/Favorites screen remain unchanged.

Profile adds exactly one Favorites menu entry/heart icon -> authenticated /favorites, following existing styling/accessibility/typed-route fallback. Existing Profile actions, file-based routing and auth/onboarding protection preserved. Vehicle Details adds one separate44px header heart using installed expo-symbols outline/filled symbols. Back/Share remain separate and unchanged. Current positive safe integer route ID must match Vehicle.id and string _id; loading/error/unready storage disables actions. Selected state comes only from shared Context, retaining confirmed membership while a same-vehicle refresh is disabled.

Initial presses call Context.toggleFavorite; explicit failed-action Retry calls idempotent add/remove using captured intended membership. No automatic mutation retry, optimistic selection, direct storage access, Backend write, new provider or queue. Hydration errors expose safe Context error and Retry. Context global pending plus synchronous local guard protects rapid taps. Local operation metadata is tagged by route/account/token scope, invalidated in layout cleanup and on blur/unmount; delayed callbacks cannot update retired feedback. Accepted persistence may finish for its original vehicle/account after route departure; no rollback is invented. Returning/removal from Favorites reflects shared committed membership.

Heart/Retry declare accessible role/label and selected/disabled/busy states; targets are separate from Back/Share. Source review covered route uniqueness, identity/readiness, committed membership, intent retry, lifecycle and preserved request flow. git diff --check/whitespace checks passed.13 preservation-target hashes matched (dependency files, layout, Favorites screen/resolver, My Cars, all foundation/auth files); Backend/Legacy unchanged. No HTTP/DB, tests/lint/typecheck/builds, startup, dependency/environment changes or Git staging/commit/push. Prior native availability/npm pruning234/audit21/tooling/deferred B5.8/B5.9/ENV-04.5-B limitations remain.

Current state: B6.5 source complete; next separately authorize B6.6 Validation & Acceptance. Runtime navigation, icons/layout/RTL/accessibility, failure/race and shared-membership scenarios remain Not Run; no visual/runtime PASS or Git closure claimed. No Home/All Vehicles/Map hearts, Drawer changes or fourth tab. Notion https://app.notion.com/p/435504cf860e811782aae1d15998a479 managed by ChatGPT; no update performed. STOP; no automatic B6.6.
## B6.6-A — Favorites integrated static validation (2026-12-13)

**COMPLETED WITH DOCUMENTED LIMITATIONS.** Detailed commands/output/acceptance matrix/preservation: [B6_STATIC_VALIDATION_REPORT.md](reports/B6_STATIC_VALIDATION_REPORT.md), root B6 plan section15. No confirmed B6-specific source defect found; no corrections applied. All42 previously documented criteria mapped with static assessment separate from unrun runtime scenarios; all ten screen-state branches reviewed.

TypeScript6.0.3 using existing Node22.22.3, --noEmit --pretty false --incremental false: compiler exit2, only established app-tabs.web.tsx(27,38) /explore TS2322, no B6 diagnostics. Baseline file unchanged. ESLint BLOCKED/not executed/exit N/A: missing existing configuration and missing installed local entrypoint after prior pruning. No install/config generation/fix. git diff --check exit0; new-source whitespace scan no matches. Native AsyncStorage/actual storage races/durability/navigation/visuals/RTL/accessibility remain NOT VERIFIED, runtime cases NOT RUN.

Persistence/session/read-write ordering, resolver bound/ID/generation/order/partial failure and shared UI/navigation/intent retry source paths reviewed. AsyncStorage2.2.0/Expo57.0.25/React Native0.86.3 retained; only approved direct dependency/two transitive lock additions, no existing locked package changes. Auth/SecureStore/source preserved; Backend/Legacy unchanged. Historical pruning234/audit21/native availability and deferred B5.8/B5.9/ENV-04.5-B limitations preserved; no Backend tests/DB/HTTP/app startup/environment acceptance. Only report and canonical docs edited; dirty B6 source/dependency work untouched.

Next: separately authorized B6.7 source-checkpoint closure may proceed with documented baseline/tooling limitations; no clean global static/runtime/deployment acceptance claimed. B6.6-B Android deferred. No automatic fixes, UAT or Git mutations. Notion https://app.notion.com/p/435504cf860e8143979bee8b186f09c0 managed by ChatGPT; no update performed. STOP after report.

## B6.7 — Owner-authorized direct-main source publication (2026-12-13)

Owner authorizes committing/publishing only the reviewed12-path Expo B6 scope directly to synchronized main. Preflight local main, fetched origin/main and independent GitHub main all equal615c72c6dda51fcc19bfad645f570917c49054a9. Remote verified: https://github.com/ahmadkashami/YamakExpo.git. GitHub Actions inventory total_count0; no tracked .github/.eas workflows, EAS deployment configuration, active Git hooks or publication scripts found; GitHub Pages disabled. No automatic production deployment trigger identified in available source/metadata. No deployment authorized or executed.

Commit subject: feat(b6): implement account-scoped vehicle favorites. Published scope is limited to package.json, package-lock.json, src/favorites/favorites-storage.ts, favorites-context.tsx, index.ts, src/hooks/use-favorite-vehicles.ts, src/app/(app)/_layout.tsx, src/app/(app)/favorites.tsx, src/app/(app)/(drawer)/(tabs)/profile.tsx, src/app/(app)/vehicle/[id].tsx, PROJECT_CONTEXT.md and docs/rebuild/REBUILD-PLAN.md. Workspace-root B6 plans/reports/diagnostics remain local-only. Unrelated DATA-01 sections in the canonical working files are excluded from the index and preserved unstaged. package-lock.json is the explicitly approved dependency lockfile; runtime/test locks, actual environment files, tokens/credentials, DB data, server-identity baseline, raw logs and node_modules are excluded.

Accepted B6.6-A evidence reused without rerun: all42 criteria source-reviewed, no confirmed B6-specific defect; TypeScript exit2 only baseline /explore TS2322, no B6 diagnostics. ESLint blocked by absent config and installed entrypoint. Historical npm pruning234/audit21 unresolved. AsyncStorage native availability NOT VERIFIED; Android/runtime acceptance NOT RUN; actual visual/accessibility/RTL behavior NOT VERIFIED. No test/build/install/DB/environment acceptance/UAT repeated.

Backend main24285241a3909f5134cb073cc723f75ad9def9a0, Legacy248da863e15c0ed24e28a5ad57e7dc4963953c90, B5.8 checkpoint15ffaf67f62b8e48e156c1dce07cdbe7dd5a940c and accepted B5.9 integration remain preserved. No Backend commit/push, branch switch/rebase/force/history rewrite, DATA-01 execution or unrelated correction. Exact immutable commit/publication receipts are recorded in the workspace-local B6_GIT_CLOSURE_REPORT.md after commit and independent remote verification; subsequent receipt documentation identifies the implementation commit. Final source publication is separate from runtime acceptance. Next project task: separately authorized B6.6-B Favorites Android acceptance, retaining all existing B5.8/B5.9/ENV-04.5-B deferrals. Notion https://app.notion.com/p/435504cf860e812aa84bf1317aa00bac remains ChatGPT-managed; no Notion update performed here.

### B6.7 immutable implementation receipt

Source integration commit: `6e6c8deb79f8805f2f2c728031af9b89808f9cf1` — `feat(b6): implement account-scoped vehicle favorites`. It is a direct child of accepted B5.9 main615c72c6dda51fcc19bfad645f570917c49054a9 and contains exactly the12 approved Expo paths above. This documentation-only follow-up records the immutable implementation SHA; its own final main tip is identified by Git and the workspace-local B6_GIT_CLOSURE_REPORT.md to avoid a self-referential SHA. Both commits are authorized for one normal origin main push. Local/fetched/independent remote main matched the B5.9 base before committing; final local-versus-remote publication verification is recorded in that local report after push. No final runtime acceptance is implied. DATA-01 remains working-tree-only and excluded from both commits. Recommended next task remains separately authorized B6.6-B; no validation rerun.
## DATA-01 — Permanent realistic integration dataset (2026-12-13)

Analysis complete; implementation NOT executed. See [YAMAK_TEST_DATA_PLAN.md](../../yamak-backend/docs/testing/YAMAK_TEST_DATA_PLAN.md) for verified local source/target identities, complete table counts/schema comparison, privacy rules, realistic manifest, mappings and DATA-02 gates. Local source yamakdb_prod_test contains no provider/car/request dataset; preserve permanent yamak_integration_test and supplement additively. Target has 24 requests across six statuses, no cars or vehicle-service links. Both databases lack the current car-column widening migration (make/model remain 191); schema remediation requires separate authorization. Existing IDs/records/tokens remain unchanged. Source read-only; no Production, migrations, runtime tests, environment changes or Git mutations. DATA-02 requires explicit authorization and plan preconditions; STOP after DATA-01 report. Notion updates remain ChatGPT-managed.

## DATA-02 — Permanent realistic dataset implemented (2026-12-13)

**IMPLEMENTED / DATABASE VERIFICATION PASSED; runtime acceptance NOT RUN.** See [DATA-02_IMPLEMENTATION_REPORT.md](../../yamak-backend/docs/reports/DATA-02_IMPLEMENTATION_REPORT.md) and [YAMAK_TEST_DATA_PLAN.md](../../yamak-backend/docs/testing/YAMAK_TEST_DATA_PLAN.md), section13, for actual counts, mappings, backup/recovery and limitations. This later authorization superseded DATA-01's analysis-only boundary for the completed DATA-02 task.

Existing integration-only car widening migration applied: make/model now nullable VARCHAR(255), year unchanged; migration ledger24 ->25. Restricted encrypted local backup covers42 tables/138 baseline rows; decryption/checksum/coverage passed, restore rehearsal Not Run. Added72 realistic dataset records; target total138 ->211 including the migration ledger, requests24 ->32. Permanent new accounts Ahmad Khaled6, Omar Hassan7, Mohammed Ali8(empty); three new provider vehicles and three customer cars, distinct service/driver links, coherent new histories, two ads and three scoped inbox notices. Source records copied0; existing display-name corrections0. Credentials, full fixture manifest and backup stay local-only outside Git.

All original target rows,24 requests and relationships preserved by fingerprints;50 declared FK checks plus branch_service.service_id passed; keys/indexes unchanged. Controlled repeat apply made zero inserts/updates. Source/disposable row+schema fingerprints unchanged (read-only verification only). No Production, source/disposable writes, tokens, application/runtime/HTTP/Android tests, environment/safety redesign, new DB or Git mutations. B6 source and prior limitations preserved.

Limitations: eight original terminal history entries lack reasons (left unchanged); new histories passed. Ad images are inline placeholders; runtime/UI/phone testing and restored-backup acceptance unverified. New contacts use .invalid emails/NULL phones/device tokens; standalone preparation invoked no external delivery. Existing destinations are not certified safe for future runtime workflows. Next separately authorize DATA-03 verification; no automatic UAT or Git closure. Notion task https://app.notion.com/p/435504cf860e81ee81f2cee54ff03b14 remains ChatGPT-managed; no update made. STOP.

## DATA-03 — Permanent integration dataset accepted (2026-12-13)

**COMPLETED — PERMANENT INTEGRATION DATASET ACCEPTED WITH DOCUMENTED LIMITATIONS.** Reusable local-only account/provider/car/request inventory and feature matrix: [YAMAK_TEST_DATA_REFERENCE.md](../../yamak-backend/docs/testing/YAMAK_TEST_DATA_REFERENCE.md). Evidence and acceptance limits: [DATA-03_VERIFICATION_REPORT.md](../../yamak-backend/docs/reports/DATA-03_VERIFICATION_REPORT.md); plan section14. DATA-02 accepted evidence was reused rather than repeating preparation/migration/environment/backup/full audit.

Target-only, identity-verified READ ONLY checks passed:72 prepared fingerprints, original24 requests and related25 request-service/25 history/1 history-reason rows unchanged; meaningful prepared names, duplicates, ownership/provider/service links, six statuses, new terminal reasons and safe synthetic contacts/destinations verified. Ahmad Khaled6:2 cars/6 requests/2 notices; Omar Hassan7:1/2/1; Mohammed Ali8:0/0/0. Current encrypted backup checksum matches accepted evidence; restore rehearsal Not Run and recoverability NOT claimed. Source/disposable unchanged status is retained DATA-02 evidence; neither connected now.

Data readiness is separate from runtime acceptance. Partial areas: Home/ad imagery, Vehicle Details contact/media, legacy Request Details reasons and broader empty states. Eight original terminal-history reason gaps retained, prepared histories passed; NULL phones/device tokens, disabled push and inline ad placeholders preserved. Favorites remain local AsyncStorage. Full13-feature matrix and scenario IDs are in the reference. Existing B6 and other runtime/tooling deferrals unchanged.

No dataset writes, migrations, backups/restores, new DB, token/login/HTTP/application/Android operations, environment changes or Git mutations. Private credentials/manifests/backup stay outside Git; existing documentation preserved. Next: reuse permanent dataset for separately authorized testing using the reference; no per-feature preparation or automatic runtime/Git closure. Notion https://app.notion.com/p/435504cf860e81069c3ee6ebe283d8d6 remains ChatGPT-managed; no update made. STOP.

## B7.1 — Notifications and FCM source analysis (2026-12-13)

**COMPLETE / ANALYSIS ONLY.** Findings, exact existing contracts, UI approval gaps, lifecycle/security risks, proposed architecture/tasks and all-Not-Run scenarios: [B7_NOTIFICATIONS_PROJECT_PLAN.md](../../yamak-backend/docs/tasks/B7_NOTIFICATIONS_PROJECT_PLAN.md). Local main HEADs: Expo1466a008eae5db24420e9e91b97cb277fc7cdd80, Backend24285241a3909f5134cb073cc723f75ad9def9a0, Legacy248da863e15c0ed24e28a5ad57e7dc4963953c90. No remote refresh.

Backend authenticated inbox GET returns flat owned OR broadcast array, ascending ID; no read/detail/mark-all/count/pagination endpoints. Profile PATCH accepts nullable FCM/Expo token fields, without installation lifecycle. Manual sends do not create inbox records or enforce notifications_enabled. Shared broadcast read state needs per-user design. Legacy static indicators/today date and data.list mismatch are source findings, not runtime reproduction. Expo has no notification screen/module/provider; Map bell remains inert. Dedicated approved SCREEN-015 reference not found; prototype remains PROPOSED.

DATA-03 inbox evidence reused: Ahmad6 two notices, Omar7 one, Mohammed8 empty; no broadcast, NULL tokens/push disabled. Inbox data readiness is separate from push readiness. No application source, database, HTTP/Firebase/delivery/token, installs, tests/lint/typecheck/build/startup, environment changes or Git mutations. Existing B6/DATA content and runtime/tooling limitations preserved.

Next: B7.2 functional/design/architecture decision closure; no implementation/dependency/final push architecture approved. Notion https://app.notion.com/p/435504cf860e8115ae45e9d8abe0ac95 is ChatGPT-managed; no update here. STOP.

## B7.2 — Notifications architecture and behavior closure (2026-12-13)

**DESIGN CLOSURE COMPLETE; implementation NOT STARTED.** Owner ND-01–ND-08 and exact resulting schema/contracts/UI/acceptance specification: [B7_NOTIFICATIONS_PROJECT_PLAN.md](../../yamak-backend/docs/tasks/B7_NOTIFICATIONS_PROJECT_PLAN.md), section14, superseding B7.1 proposals and next-step wording.

Inbox independent of push; one additive user_notification_reads receipt per user/notification with unique pair, FKs/cascade and immutable read_at. Historical personal true flags remain true/time unknown; shared broadcast flags do not fabricate per-user history. No backfill or changes to old records/mine response. Additive GET inbox (cursor/perPage20/max50, created_at DESC/id DESC), GET unread-count, PATCH numeric-ID/read and PATCH read-all; owner/AppUser/mobile ability enforced. Mark-all captures exact eligible IDs, serializes same-user writes and excludes later arrivals. Counts server-authoritative; new list includes effective isRead/readAt and destination=null.

One session-bound Context, stale owner/token/operation guards, no notification persistence/dependency. Map bell initial entry plus badge; protected Notifications screen, mark-all, real dates, read styling, refresh/Load more and distinct loading/empty/error/Retry. No Profile entry/tab/Drawer expansion. Current payloads lack target identity; remain readable/non-navigating; no text parsing/arbitrary URLs. Future authorized request target would reuse owner-scoped Request Details. Final visual-reference approval pending; push/token/device lifecycle separately deferred, senders/producers unchanged.

DATA-03 inbox evidence and permanent IDs6/7/8 reused without DB/fixtures/environment acceptance. All runtime scenarios Not Run. No application edits, migration/DB/HTTP/Firebase/token/delivery, installs/tests/builds/startup or Git publication. Existing B6/DATA text preserved. Next separately authorized B7.3 Backend schema/read foundation, then queries/mutations/ownership verification; visual/push deferrals do not block backend design. Notion https://app.notion.com/p/435504cf860e81f5abc4fe01bfa65e83 remains ChatGPT-managed; no update here. STOP.

## Development-stage clarification and revised B7.2 (2026-12-13)

**OWNER-AUTHORITATIVE FOR B7 AND FUTURE TASKS:** YAMAK mobile is under development; no production mobile application release exists. Legacy Mobile is a functional reference, not a mandatory architecture/API compatibility contract. This supersedes prior mandatory Legacy compatibility rules, including the earlier B7.2 unchanged-mine/no-backfill specification. Prefer clean existing-contract improvements and justified database design over parallel compatibility endpoints/layers. Inspect actual Backend/dashboard/integration consumers first. Preserve permanent data, authorization, security and referential integrity; no destructive DB operations. Do not infer production infrastructure or unknown consumers are absent.

Revised B7.2 specification: [B7_NOTIFICATIONS_PROJECT_PLAN.md](../../yamak-backend/docs/tasks/B7_NOTIFICATIONS_PROJECT_PLAN.md), section14. Improve existing GET /api/mobile/v1/user-notifications/mine into the sole paginated list/metaData/unreadCount contract, newest-first cursor pagination20/max50; no parallel /inbox or Legacy serializer. Add missing read-one/read-all/count endpoints only. Canonical resource removes duplicate _id/unneeded userId; server visibility enforced. One per-user read relationship is authoritative for personal and broadcast records. Additive preservation copies known personal is_read=true into relationships with nullable historical read_at, never invented timestamps; broadcasts cannot be attributed to users. Original notification records/flags retained, no destructive cleanup and no dual runtime fallback. Retained importer requires bounded personal-state alignment; no new runtime producer/push work.

Confirmed consumers: Legacy notification screen and Backend MobileParityTest (old flat assertions) / ApiRouteRegistrationTest. Tests require canonical-contract updates; no mandatory Legacy client work. Dashboard notificationActions uses push users/topics routes, not inbox; no inbox caller found in inspected Drivers/Expo source. Shared push/profile contracts preserved. Unknown deployment/integration consumers remain unverified; source inspection is not proof of absence.

ND-01–ND-08 retained with revised ND-02/03/04. Map entry/shared session Context/read isolation and concurrency/UI requirements unchanged. Final visual approval and all push decisions remain deferred. Permanent DATA-03 accounts6/7/8 and evidence preserved; no database access/preparation/environment acceptance. All runtime criteria Not Run; revised matrix includes preservation, improved mine and shared-consumer checks. Only design/docs changed; no source implementation/migration execution/tests/builds/network/Git publication. Next separately authorized B7.3 source foundation, canonical contract and consumer-test alignment. STOP.

## B7.3-A — Notification read-state source foundation (2026-12-13)

**IMPLEMENTED / STATIC SOURCE REVIEW COMPLETE; database/runtime verification NOT RUN.** Exact files/schema/implementation/validation/limits: [B7_NOTIFICATIONS_PROJECT_PLAN.md](../../yamak-backend/docs/tasks/B7_NOTIFICATIONS_PROJECT_PLAN.md), section15. New Backend migration2026_12_13_000001_create_user_notification_reads_table.php: unsigned BIGINT id/notification/user, nullable timestamp read_at; cascade FKs, unique user+notification, notification index only, no automatic timestamps. Both parent source definitions use unsigned BIGINT IDs. Query Builder valid-owner join includes eligible soft-deleted historical personal is_read=true/nonbroadcast rows; anti-join inserts missing receipt with NULL unknown time, never changes notification data/existing receipts. No swallowed integrity errors.

UserNotificationRead: explicit fillable, timestamps=false, datetime cast, belongsTo notification/AppUser. Parent reads/notificationReads added only; existing auth/casts/token fields retained. Notification importer uses withTrashed matching and firstOrCreate inside existing outer transaction; same SQL personal eligibility, no broadcast inference, no timestamp overwrite. Receipt-specific cleanup guard refuses populated-history parent truncation before FK disabling. down() forward-only throws, following existing data-preserving precedent; no automatic history drop. MySQL DDL failure recovery remains separately reviewed, not silent repair.

Static source/whitespace checks passed; Backend routes/controllers/services/safety config/tests/dependencies and Expo src/config/dependencies unchanged. Existing B6/DATA/context text preserved; permanent accounts6/7/8 and DATA-03 evidence reused without access. No migration/DB/import/rollback/PHP/test/build/HTTP/Firebase/native startup, environment changes or Git publication. Runtime criteria Not Run; actual SQL/schema/constraints/idempotency/transactions await separately authorized validation using existing integration/disposable targets.

Next separately authorize B7.3-B query/pagination. Existing mine remains unchanged now; no API/resource/read/count/Expo/badge/push/producer/device work begun. Section14 accepted development-stage decisions remain; no mandatory Legacy contract. Notion https://app.notion.com/p/435504cf860e8100a8b7cc628c972c33 remains ChatGPT-managed; no update here. STOP.

## B7.3-B — Canonical notification list and cursor pagination (2026-12-13)

**IMPLEMENTED / STATIC SOURCE REVIEW COMPLETE; database/HTTP/runtime Not Run.** Exact implementation and compatibility limits: [B7_NOTIFICATIONS_PROJECT_PLAN.md](../../yamak-backend/docs/tasks/B7_NOTIFICATIONS_PROJECT_PLAN.md), section16. Only Backend UserNotificationController.php and new Mobile/UserNotificationResource.php changed in this slice. Existing mine now returns data.list/metaData/unreadCount; no parallel endpoint or Legacy serializer. Active persisted/nondeleted AppUser and mobile ability required; grouped owner OR broadcast visibility/soft deletes applied to all queries, expiry informational. Single current-user receipt join drives isRead/readAt; old is_read not selected/used. Canonical allowlist/UTC dates/null destination, no owner/device/internal fields.

Raw perPage1–50/default20, encrypted cursor max4096, locale lang only; invalid/unknown/body parameters422. Crypt payload version/user/snapshot/last timestamp/null/last ID validated generically. Snapshot ceiling, newest-first dated/null-last ID tie-breaker, strict continuation, limit+1 and global unread count implemented. Late-commit/delete/sort-change limitations retained.

Installed Laravel begins transaction without isolation; current config has none/engine null. Endpoint explicitly sets next-transaction REPEATABLE READ, requires independent mysql transaction and same PDO, verifies both tables InnoDB, forces all reads to writer connection. No global/session/env changes. First-page5/continuation4 fixed SELECTs plus control/auth/safety queries; no N+1. Existing outer transaction/unsupported engine/driver fails closed; future B7.3-D must account for test transaction boundaries. Actual MariaDB/table/isolation/access behavior Not Run, schema migration not executed here.

Source/whitespace/git diff checks passed. B7.3-A foundation and existing B6/DATA text preserved; routes/tests/dashboard senders/services/dependencies/safety config and Expo application source unchanged. Existing flat-array MobileParityTest updates deferred to B7.3-D. No DB/migration/import/test/build/PHP bootstrap/HTTP/Firebase/startup/environment/Git publication. Next separately authorized B7.3-C mutations/count, not begun. Notion https://app.notion.com/p/435504cf860e8114a646c4067f2092d4 remains ChatGPT-managed; no update here. STOP.

## B7.3-C — Notification reads and unread count (2026-12-13)

**IMPLEMENTED / STATIC SOURCE REVIEW COMPLETE; DB/HTTP/automated/runtime Not Run.** Contracts/locking/errors/preservation: [B7_NOTIFICATIONS_PROJECT_PLAN.md](../../yamak-backend/docs/tasks/B7_NOTIFICATIONS_PROJECT_PLAN.md), section17. Only Backend UserNotificationController.php additions and routes/api_mobile.php changed in this slice: GET unread-count, PATCH read-all, numeric PATCH notification/read under existing authenticated mobile group. Static routes precede dynamic; success200 data unreadCount / notification+unreadCount / markedCount+unreadCount. Active persisted/nondeleted AppUser+mobile ability; mutation rechecks active user under exclusive lock. Unknown business input422; foreign/missing/deleted one-item target indistinguishable404; storage failures retain existing500 path.

Current-user receipts alone determine read state/global count. Read-one inserts only missing receipt with UTC time; null/real historical times retained. Mark-all captures exact visible unread IDs in one SELECT after user lock, protects all parents before receipts, inserts only missing captured pairs in500-ID chunks with one timestamp. No parent/is_read mutation. User exclusive → ascending shared parent locks → ascending exclusive receipt locks/inserts. Mutations explicitly READ COMMITTED for fresh final count and post-capture arrivals, stabilized affected resource via locks; standalone count REPEATABLE READ. Same writer PDO/InnoDB/independent-transaction guards retained; mutation guard includes app_users. Listing RR/cursor unchanged. No automatic deadlock retry/ignored FK/unique/storage errors; failures rollback. Later arrivals stay unread; count only authoritative at its observation.

SHA256 matched all five B7.3-A files, canonical resource and mine/decodeCursor method text. Routes changed only for three additions; dashboard senders/services/auth/token/config/tests/dependencies and Expo application source unchanged. Source/whitespace/git diff checks passed. Existing B6/DATA/document bytes preserved; permanent accounts6/7/8/environment evidence reused without access. No migration/DB/importer/PHP/test/build/HTTP/Firebase/native/environment/Git publication actions. Next separately authorized B7.3-D test alignment/verification, accounting for outer-transaction refusal and actual MariaDB concurrency; all runtime cases Not Run. Notion https://app.notion.com/p/435504cf860e814d84fbeb68dbb6d6bb remains ChatGPT-managed; no update here. STOP.

## B7.3-D — Backend test preparation and readiness (2026-12-13)

**TEST SOURCE PREPARED / STATIC REVIEW COMPLETE; all runtime outcomes Not Run.** Detailed inventory/traceability/barriers/commands/limits: [B7_BACKEND_TEST_PLAN.md](../../yamak-backend/docs/testing/B7_BACKEND_TEST_PLAN.md); canonical [B7 plan](../../yamak-backend/docs/tasks/B7_NOTIFICATIONS_PROJECT_PLAN.md), section18. New Backend MobileUserNotificationInboxTest.php:39 methods/71 statically expected provider-expanded cases; MobileParityTest canonical list/meta/count assertions aligned, profile/car coverage retained; ApiRouteRegistrationTest new routes plus action/auth/order/numeric checks. Four proposed guarded focused commands select74 expected invocations total, not executed/discovered.

Tests\TestCase already declares connectionsToTransact=[]; existing RefreshDatabase therefore supplies committed fixtures with no outer transaction. No base/guard/lock/config/runner changes. New suite asserts level0, tracks/deletes only exact disposable fixture IDs, purges peer, retains safety teardown. Existing guarded migrate:fresh will reset yamak_test_disposable only after separate execution authorization; never integration. Schema metadata real; historical preservation SQL exercised twice with only duplicate table creation stubbed, not a full populated migration lifecycle pass. Forward-only rollback test verifies refusal, not destructive rollback.

Prepared deterministic same-process peer/query barriers cover post-capture broadcast arrival, lower-ID late commit, changed active identity/parent and post-second-batch failure rollback. Secondary config/actual DB/server verified through existing safety guarantees. True simultaneous-request lock contention/uniqueness CON01–04 remain Blocked/Not Run under process-owned lock and synchronous Windows PDO; sequential repeats are not concurrency coverage. Full populated migration lifecycle separately scoped. No new environment/database/dependency or repeated acceptance.

PHP syntax lint passed on three test files; static review/diff/whitespace passed. Implementation and guarded infrastructure SHA256 preserved; B6/DATA/context prior bytes retained. No DB/migration/importer/PHPUnit/HTTP/build/Firebase/delivery/native startup/Git publication or application corrections. Ready for separately authorized focused guarded execution with stated gaps; do not run automatically. Notion https://app.notion.com/p/435504cf860e81829e6eddF35b8d79cf remains ChatGPT-managed; no update here. STOP.

## B7.3-D.1 - Guarded focused notification Backend test execution (2026-12-15 18:32:26 +03:00)

**STOPPED ON FIRST FAILING GROUP (Group A).** Group B was unintentionally dispatched in parallel before Group A result was observed (operator sequencing error) and also failed with the same symptom; Groups C/D were refused by guard (exclusive lock held) and did not start PHPUnit. No application/test/guard/config corrections made.

- Runner/DB: existing composer test:guarded only; disposable yamak_test_disposable only. Post-run --verify-only --verify-db exit 0 confirmed actual DB identity (yamak_test_disposable, KW0AALYASSIN:3306 MariaDB 10.4.32, table_count 43, safe manager/guard active). No integration/prod/yamakdb_prod_test access. No standalone migrations.
- Group A (MobileUserNotificationInboxTest.php): exit 1. 21 tests, 122 assertions, 1 failure (	est_list_visibility_and_global_count_use_receipts_only, expected 200 got 422 VALIDATION_ERROR "Unsupported notification parameters", 	ests/Feature/MobileUserNotificationInboxTest.php:250). 18 methods / 50 planned invocations Not Run.
- Group B (MobileParityTest --filter test_mobile_profile_user_cars_and_notifications): exit 1. 1 test, 16 assertions, 1 failure, same 422 symptom (MobileParityTest.php:180). Unintended post-A execution.
- Group C (ApiRouteRegistrationTest --filter test_notification_inbox_routes_use_mobile_auth_and_canonical_actions): Not Run (pre-gate lock held).
- Group D (ApiRouteRegistrationTest --filter test_mobile_compatibility_routes_are_registered): Not Run (pre-gate lock held).
- Totals: 22 executed, 138 assertions, 2 failures. 52 planned invocations not run.
- Evidence: guard gates passed for A/B; verify-only DB check passed; guard/runner/safety hashes unchanged; git worktree unchanged by execution (same pre-existing B7 files). Lock acquirable after run.
- Limitations preserved: CON-01..04 blocked/not run; full populated migration lifecycle unverified; Android runtime/push delivery out of scope.
- Report: B7_BACKEND_TEST_EXECUTION_REPORT.md. Notion https://app.notion.com/p/435504cf860e810698c4ddba88a86dda remains ChatGPT-managed; no update made.
- Next: evidence review / explicit scoped decision required before any correction. No rerun/correction/Expo implementation started. STOP.

## Mandatory Workspace/Repository Verification (2026-12-15, permanent rule)

- Canonical workspace: D:\AALYASSIN\Projects\work\YamakProject.
- Canonical projects: Backend D:\AALYASSIN\Projects\work\YamakProject\yamak-backend; Expo D:\AALYASSIN\Projects\work\YamakProject\YamakExpoNew; Legacy (reference only) D:\AALYASSIN\Projects\work\YamakProject\yamak-mobile.
- Before every future task perform a lightweight read-only identity check for each relevant repo: absolute path, git rev-parse --show-toplevel, git remote get-url origin, git branch --show-current, git rev-parse HEAD, git status --short.
- Reconcile against this context and latest accepted project plans. Recorded baselines (not reset targets): Backend main 24285241a3909f5134cb073cc723f75ad9def9a0; Expo main 1466a008eae5db24420e9e91b97cb277fc7cdd80. Preserve all existing uncommitted B7/DATA changes.
- If path/repo identity/branch/unexpected HEAD differs from approved records: **STOP and report**. Never automatically reset, checkout, clean, stash, clone, or overwrite existing work.
- B7.3-D.2/current diagnosis scope: inspect canonical yamak-backend only; confirm inspected source matches the repo used in B7.3-D.1 execution; do not inspect/modify duplicate/backup/archived/obsolete Backend as active project. Legacy Mobile reference only.
- Permanent DB policy: integration yamak_integration_test; automated testing yamak_test_disposable. Do not access either DB during diagnosis-only tasks unless explicitly authorized.


## B7.3-D.3 - Notification body-validation correction (2026-12-15, source-only)

- Canonical backend verified: `D:\AALYASSIN\Projects\work\YamakProject\yamak-backend`, git root/origin/branch/main `24285241a3909f5134cb073cc723f75ad9def9a0`, uncommitted B7/DATA preserved (no reset/checkout/clean/stash). Mandatory lightweight verification performed.
- Changed files only: `app/Http/Controllers/Api/Mobile/UserNotificationController.php`, `tests/Feature/MobileUserNotificationInboxTest.php`. Added `validateNotificationBody()`; `mine()` and `validateOperationParameters()` use it (mine allows empty JSON array `{}`/`[]` body via flag; PATCH ops require empty `{}` only). Query allowlists unchanged (`mine`: perPage/cursor/lang; others: lang). Same 422 envelope/message retained.
- GET (mine, unread-count): absent/`[]`/`{}` allowed; `[1]`,`{"a":1}`,`null`,"x",`1`,`true`, malformed JSON or non-JSON content rejected. PATCH (read/read-all): absent/`{}` allowed; `[]` and other invalid bodies rejected (existing tests preserved). Locale/SetLocale not the cause; no authz/visibility/cursor/locking/migrations/receipts/dashboard/env/guard/Expo changes.
- Regression tests added: `test_get_notification_endpoints_accept_absent_and_empty_json_bodies`, `test_get_notification_endpoints_reject_invalid_bodies_and_unsupported_query_parameters` in `MobileUserNotificationInboxTest.php`. Static count: 41 test methods / ~73 provider-expanded invocations expected (was 39/71 baseline); B/C/D selections unchanged. No PHPUnit/DB/runtime executed.
- `php -l` passed (controller + two inbox/parity test files); `git diff --check` clean for changed files. Documentation updated: `../../yamak-backend/docs/testing/B7_BACKEND_TEST_PLAN.md`, `../../yamak-backend/docs/tasks/B7_NOTIFICATIONS_PROJECT_PLAN.md`, `PROJECT_CONTEXT.md`, `PROJECT_PLAN.md`. `../../yamak-backend/docs/reports/B7_BACKEND_TEST_EXECUTION_REPORT.md` and B6/DATA preserved.
- Notion https://app.notion.com/p/437504cf860e819e8ee0d06066f6dfe8 is ChatGPT-managed; no update made.
- Next (separately authorized): guarded sequential rerun, one command at a time, stop on failure/refusal. Do not execute rerun here. STOP.


### B7.3-D.4 — guarded sequential regression rerun (2026-12-15, executed)

- Canonical backend verified (`yamak-backend`, `main`, HEAD `24285241a3909f5134cb073cc723f75ad9def9a0`, origin `https://github.com/ahmadkashami/yamak-backend.git`); uncommitted B7/DATA preserved. Correction and two new regression methods confirmed present.
- Four approved guarded commands dispatched strictly sequentially (one at a time, awaited, exit code inspected). All passed: A `OK (73 tests, 506 assertions)` exit 0; B `OK (1 test, 30 assertions)` exit 0; C `OK (1 test, 20 assertions)` exit 0; D `OK (1 test, 27 assertions)` exit 0. Totals: 76 tests, 583 assertions, 0 failures/errors/risky/skipped/incomplete. Previously failing GET `/mine` paths now pass; GET body matrix and PATCH strictness preserved. Expected negative-path application logs in Group A were not PHPUnit failures.
- Guarded safety verified: all gates targeted `yamak_test_disposable`; post-run verify confirmed `actual_database=yamak_test_disposable`, `table_count=43`, MariaDB `10.4.32-MariaDB`, SafeDatabaseManager active, lock acquirable. No protected/production DB access. No source/guard/env/test changes during D.4.
- Created `../../yamak-backend/docs/reports/B7_BACKEND_TEST_RERUN_REPORT.md`; updated B7 plan docs and this context/rebuild plan. `../../yamak-backend/docs/reports/B7_BACKEND_TEST_EXECUTION_REPORT.md` and B6/DATA history preserved. Notion `https://app.notion.com/p/437504cf860e818491a1f04e68273029` is ChatGPT-managed; no update made.
- CON-01..CON-04, full populated migration lifecycle, Android runtime acceptance, and push delivery remain Blocked/Not Run or out of scope. Focused passing tests do not imply full concurrency/production readiness. Recommended next step: explicit scoped decision; no automatic correction/Expo implementation.

### B7.4 — Expo notification inbox source implemented (2026-12-15, static only)

- Expo source slice complete under accepted B7.2 §14: `src/api/notifications.ts` + barrel, `src/notifications/notifications-context.tsx` + `index.ts`, protected `src/app/(app)/notifications.tsx`, and one `NotificationsProvider` wrapper in `(app)/_layout.tsx` below auth/onboarding gating. No Backend, Map bell, drawer/tab/profile, auth guard, dependency, native config, DB, migration, HTTP, device token, Firebase, push, startup or Git publication work.
- Typed API reuses the existing client and models the real Backend success envelope and canonical notification resource: `/mine?perPage=20` with optional exact opaque `cursor`, `/unread-count`, `/{id}/read`, `/read-all`. No offset paging, Legacy fallback or client identity/read/date fields. `ApiError` messages are surfaced without assuming every 401 is expiry.
- Session-bound provider masks previous-account rows/count/cursor/errors on identity/token/session-generation change, clears on logout/unmount, stores no token copy, and uses generation/list/count sequences to reject stale responses and newer-mutation conflicts. Count loads on session activation; list loads on screen entry. Refresh starts a new cursor sequence; load more uses only the exact current `nextCursor`, dedupes IDs and preserves order/rows on failure. Global count is always server-provided.
- Mutations are serialized with no optimistic success. Mark-one reconciles the returned resource and count; mark-all applies the server count without guessing which loaded rows were captured. Confirmed success triggers a separate authoritative refresh; its failure does not negate the confirmed mutation. Failures keep prior state and remain retryable.
- Screen uses existing theme/list/error/back patterns with Back/Home fallback, header count and Mark all, readable title/body/date cards, data-driven read state, accessible mark-read action, pull-to-refresh, Load more footer and separate initial/empty/refresh/load-more/count/mutation states. No inferred destination and no final visual approval claim. `unreadCount` is exposed for B7.5; no visible badge yet.
- Validation: known baseline TypeScript error only (`src/components/app-tabs.web.tsx(27,38) TS2322`); targeted ESLint on B7.4 files clean. Full `expo lint` auto-generated config/installed tooling (reverted) and still failed on pre-existing hook/ref findings elsewhere; not fixed here. `git diff --check` clean apart from the existing LF→CRLF notice.
- Not Run/limits: HTTP/runtime/device, tests, DB/migration, Android/Expo startup, push delivery, true account-switch races and SCREEN-015 approval. CON-01..CON-04 and populated migration lifecycle stay deferred. Notion `https://app.notion.com/p/437504cf860e8131bae4c152f789ad21` is ChatGPT-managed; no update made. STOP.

### B7.3-D.6 — populated migration lifecycle attempt recorded (2026-12-15, stopped)

- Canonical identities reverified: Expo `main` / `1466a008eae5db24420e9e91b97cb277fc7cdd80`, Backend `main` / `24285241a3909f5134cb073cc723f75ad9def9a0`. No Expo source, dependency, native, Map/badge, push or Git work in this task.
- One guarded `yamak_test_disposable` test established the real pre-target state using supported `migrate:fresh` over byte-identical earlier migration copies, added eight synthetic fixtures, and ran the actual canonical migration file. Guarded identity, schema, ledger, historical receipt and exact original-row checks passed; the test stopped on its own composite fingerprint assertion because it included `receipt_table_exists` (`1 test, 102 assertions, 1 failure`, exit 1).
- No retry/correction/second guarded command; full lifecycle remains uncertified. Cleanup/guard/source evidence and limits are in `../../yamak-backend/docs/reports/B7_POPULATED_MIGRATION_VERIFICATION_REPORT.md`. D.5 and integration migration remain separate; B7.5 not started. Notion `https://app.notion.com/p/437504cf860e810bbbdfe69b4538f973` is ChatGPT-managed; no update made.

### B7.3-D.6.1 — successful guarded lifecycle rerun recorded (2026-12-15)

- Canonical identities unchanged: Expo `main` / `1466a008eae5db24420e9e91b97cb277fc7cdd80`, Backend `main` / `24285241a3909f5134cb073cc723f75ad9def9a0`. No Expo source, dependency, native, Map/badge, push or Git work.
- D.6 failure source-confirmed as an invariant/schema-state fingerprint mix. Only the backend lifecycle test was corrected to fingerprint complete ordered original user/notification rows; schema/count/ledger transitions are asserted separately. PHP syntax and `git diff --check` passed.
- One guarded rerun on `yamak_test_disposable`: exit 0, `OK (1 test, 150 assertions)`. Actual canonical migration, 25 pre-target copies, schema/FKs/indexes, historical null receipts, exact original-data preservation, duplicate/cascade/forward-only refusal, and receipt-only endpoint behavior passed; cleanup and guard release evidence passed.
- Disposable full lifecycle accepted. Integration migration remains separately authorized, CON-01..CON-04 Blocked/Not Run, B7.5 not started. Evidence: `../../yamak-backend/docs/reports/B7_POPULATED_MIGRATION_RERUN_REPORT.md`. Notion `https://app.notion.com/p/437504cf860e815d9281f8d849fcb176` is ChatGPT-managed; no update made.

## B7.3-D.5 — concurrent-request feasibility review (2026-12-19)

- Source/documentation review complete: **C — Blocked under current environment and safety constraints**. CON-01..CON-04 remain **Blocked / Not Run**; no concurrency test implementation or execution.
- Accepted prior evidence reused without reruns: D.4 **76 tests / 583 assertions PASS** plus D.6.1 **1 test / 150 assertions PASS** = **77 successful tests / 733 assertions across separate accepted executions**. Populated disposable migration lifecycle accepted. Authoritative pre-target migration count **25**, correcting historical narrative **22**; original failure and success reports preserved.
- Exact scenarios: CON-01 same-user concurrent reads of one notification; CON-02 second same-user mutation blocks/resumes; CON-03 simultaneous different-user broadcast reads; CON-04 simultaneous unique receipt inserts. Existing peer callbacks prove coordinated transaction interleavings, not simultaneous kernel requests. Same-user endpoints serialize before insertion; CON-04 also requires a distinct database-level race, with no API-response claim for that probe.
- Blocking PDO prevents same-thread waiter/releaser progress; canonical flock/current-PID ownership rejects child connections. Installed Laravel process scheduling supplies no authorized worker participation or verified owner-death/session containment. No guard bypass or marker-based ownership proposed. A safe worker enhancement is not yet established as feasible (classification B not asserted).
- Candidate only: one real lock owner, supervised isolated kernel workers, independently verified connections/observer and bounded nonblocking barriers. Every connection must retain SafeDatabaseManager, approved server and exact disposable identity; worker death/quiescence and deterministic cleanup must be proven. No application source change required. Potential future guard/runner/test-support files are identified in the report, not authorized for editing.
- Current state / next step: source-only **B7.3-D.5.1 worker ownership and abnormal-exit containment design review**, separately authorized, before any implementation or experiments. Integration migration, Android/push acceptance and B7.5 remain separate. No DB, PHPUnit, HTTP, workers, migration, dependencies, Expo implementation or Git publication in D.5.
- Evidence: `../../yamak-backend/docs/reports/B7_CONCURRENCY_FEASIBILITY_REPORT.md` (workspace root). Notion https://app.notion.com/p/437504cf860e81bca88cc6893c28b426 is ChatGPT-managed; no update made. STOP after reporting.

## B7.3-D.5.1 — worker ownership and crash containment review (2026-12-19)

- Bounded source-only review complete. **Recommendation B — Defer**: a safe solution requires worker admission, abnormal-exit containment and persistent fail-closed recovery beyond a small helper. This is the D.5.1 recommendation gate; prior D.5 feasibility **C** remains unchanged. CON-01..CON-04 remain **Blocked / Not Run**.
- Current guard requires actual current-process canonical flock ownership. Candidate workers need independently verified private-channel admission, fixed purpose, SafeDatabaseManager enforcement and per-PDO actual disposable/server identity; no inherited marker or fake owner. Installed Symfony stop/timeout/taskkill paths require a surviving parent; finally/destructors do not establish forced-parent-death containment. Native containment alone would not prove database-session rollback/quiescence before another run.
- Any future implementation would also need unresolved-run/fixture recovery state checked by all supported entry paths before new setup. Existing source supplies neither this gate nor verified crash containment; no new infrastructure/dependency/environment is recommended now. Estimated ordinary-path work is several days, with substantially larger uncertain crash/recovery work and ongoing shared-guard maintenance.
- Accepted evidence preserved without reruns: **76 tests / 583 assertions + 1 test / 150 assertions = 77 successful tests / 733 assertions across separate accepted executions**; populated disposable lifecycle accepted; **25** pre-target migrations authoritative; **B7.4 Expo source acceptance** and its documented limits retained. Previous failure/success/design reports unchanged.
- Current state / next task: owner decision on documented deferral with four concurrency limitations retained; no automatic further design or implementation. No final owner closure assumed. Integration migration and B7.5 remain separate and unauthorized here.
- Evidence: workspace-root `../../yamak-backend/docs/reports/B7_CONCURRENCY_WORKER_DESIGN_REPORT.md`. Only this report and four canonical documents changed; no application/test/guard/runner/Expo implementation. Source/document checks only; runtime validation Not Run. No DB, PHPUnit, workers, HTTP, dependencies, environment change, staging/commit/push. Notion https://app.notion.com/p/43b504cf860e81b29b99e18c7f365533 is ChatGPT-managed; no update made. STOP.

## B7.3-E Phase 1 — integration receipt migration readiness (2026-12-19)

- Source review/runbook complete; **execution NOT READY / HOLD**, not applied. Owner accepted D.5.1 completion and **Recommendation B — Defer**. CON-01..CON-04 remain **Blocked / Not Run**; no concurrency infrastructure; existing guard/runner preserved.
- Accepted results retained: **77 successful tests / 733 assertions across separate executions** (76/583 focused plus 1/150 populated lifecycle); populated disposable lifecycle and **B7.4 Expo source implementation accepted**. Pre-target migration-copy correction remains **25**, not 22; no current integration counts inferred.
- Current candidate full SHA256: `C9C1DEF92405FDAE3F163D5F6ABD5ECA601791A791766350147B85666A79820A`. Accepted lifecycle report records only `C9C1DEF9...` and unchanged-source evidence; prefix matches, but strict historical byte-for-byte certification needs the retained full digest/archive. Migration source unchanged.
- Installed Laravel supports single-file `artisan migrate --env=integration --database=mysql --path=<exact canonical receipt migration file> --realpath --no-interaction`. Proposed only: existing integration guards prove actual DB name, not six-field identity on migration PDO. Disposable runner must never target integration. Old DATA-02 backup/migration scripts have obsolete assumptions and are not reusable as-is.
- Runbook specifies identity/ledger/table stop gates, read-only eligibility/schema/receipt queries, complete original-data fingerprints, fresh restricted backup/DPAPI verification and failure policy. No rollback, retry, ledger edit, restore or overwrite. Writer exclusion across backup/migration, actual migration-connection identity, historical full digest and current target-only backup/audit procedure remain unresolved. Reuse permanent `yamak_integration_test`; no reset/repopulation or environment re-acceptance.
- Current state / next step: owner resolution of bounded readiness gates, then separate explicit authorization for database reads, fresh backup, single migration and read-only verification. No automatic apply. Historical reports preserved; only new runbook and four canonical documents changed.
- Evidence: workspace-root `../../yamak-backend/docs/reports/B7_INTEGRATION_MIGRATION_RUNBOOK.md`. Source/document checks only; DB/backup/migration/tests/runtime Not Run. No application/guard/runner/dependency/Expo/B7.5 changes or staging/commit/push. Notion https://app.notion.com/p/43b504cf860e8118abddcdba7bea72d9 is ChatGPT-managed; no update made. STOP.

## B7.3-E.1 — readiness gate resolution review (2026-12-19)

- Source/documentation review complete. **Recommendation B — A small additional correction or verification task is required. Migration remains HOLD.** This checkpoint updates the preceding E Phase 1 status without deleting historical decisions.
- Gate 1 **Execution-time verification required**: defined a single-owner maintenance procedure covering all HTTP/mobile/dashboard, queue/scheduler/CLI/direct-client writers and respawn launchers for baseline through post-checks. No service stopped or live writer inventory claimed; unknown/uncontrolled writers block apply.
- Gate 2 **Blocked** in current direct CLI: Laravel lost-connection retry can reconnect and invoke runQueryCallback without repeating beforeExecuting. Proposed smallest correction is a separately reviewed local-only fixed-target wrapper installing admission before providers can connect, comparing the actual migration PDO to approved server/database identity, pinning PDO and refusing reconnects, then invoking the normal exact-file migrator in the same process. No guard/migration/application change authorized or made; a separate artisan subprocess would lose the pinned-PDO proof.
- Gate 3 **Source-ready**, with mandatory execution-time checks: exact target-only fresh dump, private ACL/DPAPI/readback integrity, complete original-row multiset fingerprints/ledger/E snapshot and post-comparison/recovery procedure documented. Local execution adapter still needs separate preparation; old DATA-02 scripts/counts are not rerun. Restore remains unrehearsed.
- Gate 4 **Blocked** for independent historical certification: current full SHA256 `C9C1DEF92405FDAE3F163D5F6ABD5ECA601791A791766350147B85666A79820A`; bounded local report/Git/temp/text-history searches found no independent accepted-run full hash/archive. OpenCode SQLite history was not opened under no-database boundary; search is not exhaustive. Accepted abbreviated prefix is insufficient. Recover trusted evidence or separately authorize one current-source populated lifecycle revalidation with full pre/post source hashes/archive; no test executed here and no old history reconstructed.
- Next proposed task **B7.3-E.2**: separately authorize local adapter preparation/offline review for identity and target-only backup/audit; resolve provenance artifact or focused disposable revalidation separately. No adapter command invented or implemented. Owner-approved writer exclusion and all live checks still precede any apply authorization.
- Preserved: accepted concurrency deferral/CON-01..04 Blocked/Not Run; **77 successful tests / 733 assertions across separate executions**; populated lifecycle; authoritative **25** pre-target copies; **B7.4 source acceptance**; all prior source/guard/runner/reports/dirty work. Configure Once — Populate Once — Reuse Everywhere.
- Evidence: workspace-root `../../yamak-backend/docs/reports/B7_INTEGRATION_MIGRATION_READINESS_REPORT.md`, with exact proposed sequence and four-gate matrix; runbook pre/post queries retained. Only report/runbook/four canonical docs updated. Source/file checks only; DB/backup/migration/PHPUnit/service/runtime Not Run. No application/guard/test/Expo/B7.5 implementation, new environment/dependency or staging/commit/push. Notion https://app.notion.com/p/43b504cf860e81959ec9d37a189998e8 is ChatGPT-managed; no update. STOP.

## B7.3-E.2 — adapter implementation stopped on offline failure (2026-12-19)

- **STOPPED / INCOMPLETE — offline validation FAILED; integration migration remains HOLD.** Owner explicitly required STOP on offline failure. No correction or retry, guarded lifecycle execution, current-source archival or integration operation followed the failure; subsequent edits record the failure only.
- Local unvalidated draft outside both repositories: `B7_INTEGRATION_LOCAL/adapter.php`, `safety.php`, `inspect.ps1`, `offline.php`, `decisions/new-ui/README.md`. Fixed target/path/hash, proposed operator receipt/ACL gates, actual-PDO admission/pinning, reconnect/replacement/fallback refusal and normal single-file migrator dispatch implemented in draft form. Existing migration/test/guard/runner/business logic unchanged. Do not use the adapter for integration execution.
- Static checks passed: PHP syntax for three PHP files and PowerShell parsing for inspector. First plain-PHP offline execution exited **255**, `RuntimeException: evidence-directory`: synthetic temp directory retained a Windows short-path representation while evidence file path was resolved. No fix/retry. Full offline case-count/PASSED receipt absent; later PDO/manager/reconnect scenarios were not reached. Evidence: `B7_INTEGRATION_LOCAL/evidence/offline-validation.log` and `.exit.txt`.
- Complete pre-execution/current migration SHA256: `C9C1DEF92405FDAE3F163D5F6ABD5ECA601791A791766350147B85666A79820A`; final preservation comparison unchanged. This is not an after-lifecycle hash. No exact source archive/new accepted current-source baseline established; missing historical provenance not recovered.
- The one existing guarded lifecycle command was **Not Run**, conditional on offline success. No new tests/assertions/lifecycle cleanup result. Prior **77 successful tests / 733 assertions across separate executions**, populated lifecycle, **25** pre-target-copy correction, B7.4 source acceptance and concurrency deferral/CON-01..04 Blocked/Not Run preserved.
- Deferred final integration sequence remains: verify target/hash/authorization; exclude all writers; fresh restricted verified target-only backup and complete original fingerprints/ledger/E; verify and pin actual migration PDO; execute exact file once; verify schema/receipt/data preservation; owner-controlled safe resume. No live exclusion, backup integrity or integration PDO pass claimed.
- Next only with renewed authorization: correct canonical path handling and resume offline validation/review before any lifecycle command. No automatic implementation continuation. Source/document preservation checks only after stop; no database/backup/migration/PHPUnit/services/dependencies/environment/Expo/B7.5 or Git publication operations.
- Evidence: `../../yamak-backend/docs/reports/B7_INTEGRATION_MIGRATION_ADAPTER_REPORT.md`; local README explicitly marks adapter not ready. Prior reports retained; runbook/four canonical docs append this stop. Notion https://app.notion.com/p/43b504cf860e81cb9b70e22a4d3712c2 is ChatGPT-managed; no update. STOP.

## B7.3-E.2.1 — Windows path correction and authorized rerun (2026-12-19)

- Path defect corrected locally; complete offline validation **PASS: 50 checks, native PHP exit 0**; exactly one unchanged guarded disposable lifecycle revalidation **PASS: 1 test / 150 assertions, exit 0**. No retry/second guarded command. Integration migration remains **HOLD**.
- Root cause: evidence file alone was realpath-resolved while the supplied directory retained its Windows 8.3 alias; case-sensitive textual comparison rejected equivalent paths. Both identities now use strict canonical resolution, case-insensitive separator-boundary containment and canonical file hashing. Relative/unresolved/ambiguous/ADS/traversal/link-ancestor paths are refused. Gate/run/migration paths share the policy. Inspector rejects reparse ancestors before child traversal. Source edits confined to B7_INTEGRATION_LOCAL/{safety.php,adapter.php,inspect.ps1,offline.php}; README updated.
- Attempts preserved under `B7_INTEGRATION_LOCAL/evidence/E2.1`: static 01 passed; offline 01 exited 255 on fixture creation; diagnostic PowerShell -File exited 1 because scripts are disabled; static 02 passed; offline 02 exited 0. No policy bypass/change. Actual short/long alias equivalence and existing Windows junction rejection passed. Native file-symlink creation denied by host permissions; new junction fixture creation unavailable, explicitly not passed. Original E.2 failure report/log/exit 255 unchanged.
- Full before/after/archive SHA256: `C9C1DEF92405FDAE3F163D5F6ABD5ECA601791A791766350147B85666A79820A`. Exact archive: `B7_INTEGRATION_LOCAL/evidence/E2.1/source/2026_12_13_000001_create_user_notification_reads_table.php`; source-before.json/source-after.json record complete hashes and byte equality. New verified current-source baseline, not recovered old historical provenance.
- Guarded run confirmed actual `yamak_test_disposable`, approved six-field identity and canonical lock owner PID 3688; 25 pre-target copies; exact 8-notification/3-user preservation/fingerprint match; schema/historical NULL receipts/duplicate/cascade/forward-only refusal/endpoints passed. Temporary lifecycle directory absent; unchanged teardown completed. Composer ownership warning did not prevent runner/test success; no Git config changes or second probe. No separate post-teardown database residue audit/lock-reacquire claim.
- Historical accepted **77 tests / 733 assertions across separate executions** retained; this additional revalidation **1 / 150** recorded separately. Populated lifecycle acceptance, authoritative **25** correction, B7.4 source acceptance, concurrency deferral and CON-01..04 Blocked/Not Run unchanged. Current-source lifecycle need not be repeated.
- Remaining blocker: adapter inspector uses Windows PowerShell -File, the mechanism observed blocked by host policy; inspector runtime/integration PDO not tested. Require owner-approved supported execution before relying on it; no bypass authorized. Then real writer exclusion, fresh target-only restricted backup/complete audit, actual migration PDO identity and post-preservation gates remain mandatory. No integration/source/production access, backup, service stop or integration apply occurred.
- Final integration sequence remains: resolve supported inspector execution; verify scope/target/hash/authorization; maintain full writer exclusion; verified fresh encrypted backup plus original fingerprints/ledger/E; verify/pin actual migration PDO; exact-file migrate once; schema/receipts/original preservation checks; owner-controlled normal-operation resume. No automatic migrate/rollback/repair/restore, staging/commit/push or Expo/B7.5 work.
- Evidence: `../../yamak-backend/docs/reports/B7_INTEGRATION_MIGRATION_ADAPTER_RERUN_REPORT.md`. Runbook/four canonical docs and local README updated; earlier report/evidence/guards/runner/migration/lifecycle test and dirty source preserved. Notion https://app.notion.com/p/43b504cf860e81319550eaa16fb18ab4 is ChatGPT-managed; no update. STOP.

## B7.3-E.3 — authorized execution blocked at inspector policy gate (2026-12-19)

- Owner conditionally authorized the exact integration receipt migration. **Status BLOCKED; zero migration attempts.** This is E.3 execution paused for owner intervention, not another analysis task. No database access occurred before the stop.
- Read-only Windows PowerShell policy inspection exited 0 in both sandbox and normal owner contexts: effective **Restricted**, all five scopes Undefined. Inspector is NotSigned and its existing -File invocation cannot run under Restricted. No policy change/bypass, administrator elevation, adapter edit or repeated successful tests.
- Exact owner action and expected outputs are in `../../yamak-backend/docs/reports/B7_INTEGRATION_MIGRATION_EXECUTION_REPORT.md`: normal Windows PowerShell as the owner, workspace root; if workstation policy permits reviewed local scripts, owner configures CurrentUser RemoteSigned (no admin/machine-wide/Bypass change), verifies effective policy and executes inspector listener mode with exit 0. If prohibited or failing, stop for approved policy support. Sandbox policy must not be altered. Resume same E.3 by rechecking inspector in normal owner context, then remaining mandatory gates; existing migration authorization remains conditional.
- Current migration and accepted E.2.1 archive full SHA256 match `C9C1DEF92405FDAE3F163D5F6ABD5ECA601791A791766350147B85666A79820A`. No actual integration identity/ledger/table/receipt/row-count evidence collected; do not infer current database state. Writer exclusion, fresh backup/integrity, fingerprints, pinned actual migration PDO, single apply and post-verification all **Not Run**. No services paused; no restoration needed.
- Runbook/five other requested context documents updated; existing permanent dataset acceptance/history and prior dirty source preserved. No backup, policy/service/database mutation, source/disposable/production access, tests, seeding, migration/guard/runner/Expo/B7.5 changes or Git staging/commit/push. Prior 77/733 plus separate E.2.1 1/150 accepted evidence reused; no new test pass claimed.
- Evidence: `B7_INTEGRATION_LOCAL/evidence/E3/policy-inspection.json` and execution report. Notion https://app.notion.com/p/43b504cf860e81529cf6ee89cefa6669 is ChatGPT-managed; no update. **STOP for owner action; do not apply migration automatically.**

## B7.3-E.3 resumed — pre-dispatch stop, database unchanged (2026-12-19)

- Owner policy intervention recorded and independently verified in normal owner context: **RemoteSigned**, approved MySQL listener PID **26484**, inspector exit **0**; no agent policy change/bypass. Actual target-only audit PDOs matched `yamak_integration_test` and all six approved server fields.
- Owner explicitly confirmed all target writers held; Apache/PHP/database CLI processes were rechecked absent, MySQL remained running. No other client sessions/active transactions, configured replication channels or matching scheduled jobs; event scheduler OFF. Listener/session snapshots alone were not treated as exclusion. No unidentified/unrelated process was stopped.
- Fresh private target-only backup **PASS**: actual dump exit 0, **42 tables / 211 physical rows / 25 ledger rows**, **1 eligible historical personal receipt**, 50 existing FK checks. Complete original schema/row-multiset fingerprints matched before/after dump. Protected owner/SYSTEM ACL, DPAPI encryption plus decrypt/hash roundtrip and full schema/row coverage passed. Plaintext SQL and temporary client credentials removed. Restore rehearsal remains Not Run. Private evidence: `B7_INTEGRATION_LOCAL/runs/E3-20261219T104909Z/`.
- Preparation helper attempt 01 stopped on its own unresolved trusted-root path before DB/backup access; corrected only that helper expression, preserved exit 1 evidence; preparation attempt 02 passed. Not a migration retry. Existing adapter received only a private framework-output capture line (syntax passed); migration/lifecycle test/shared guards/runner/business logic unchanged.
- **One adapter invocation exited 1 with RuntimeException before result.json reservation/migration dispatch. No retry.** Exact pre-dispatch reason remains UNKNOWN because existing catch preserved only class. Pure receipt/private-inspector/config checks subsequently passed but do not establish the thrown reason. No migration framework output or execution reservation exists; **zero migration dispatches**.
- Independent read-only failure audit **PASS**, exit 0: all **42 tables / 211 rows**, original schema/data fingerprints and ledger exactly unchanged; target ledger count **0**, receipt table **absent**, no partial migration or new receipts, 50 FK checks valid. No rollback/ledger edit/restore/overwrite/repair or mutation endpoints.
- Current and accepted archive SHA256 still `C9C1DEF92405FDAE3F163D5F6ABD5ECA601791A791766350147B85666A79820A`. Prior historical 77/733 and separate E.2.1 1/150, B7.4 source acceptance, 25-copy correction and CON-01..04 deferral retained; no successful tests repeated and no source/production/disposable DB accessed.
- **Final migration status BLOCKED / not applied.** Owner asked to restore Apache/previous writers after unchanged-state verification; restoration receipt will be appended when confirmed. Do not retry adapter/migration automatically. Any further attempt needs explicit authorization and current maintenance/backup/audit evidence; old run gates are not a reusable approval.
- Existing execution report updated with all attempts and measurements; historical reports retained. Evidence: `../../yamak-backend/docs/reports/B7_INTEGRATION_MIGRATION_EXECUTION_REPORT.md` and E3/run-local receipts. No Git staging/commit/push, seeding, new environment/dependencies or B7.5. Notion remains ChatGPT-managed; no update. STOP.

### B7.3-E.3 restoration receipt (2026-12-19)

Owner confirmed Apache restarted and normal operations restored. Independently verified approved Apache PIDs 21216/26104 listening on ports 85/443 and approved MySQL PID 26484 still running; no application endpoint acceptance claimed. Failed run closed; gates.json archived byte-identically as gates.failed.json and old gate path removed, so ended maintenance evidence cannot be accidentally reused. Encrypted backup retained; plaintext/client temporaries absent. Final status remains **BLOCKED before migration dispatch; target ledger 0/table absent, original data/schema verified unchanged before writer release**. No adapter/migration retry. Future attempt requires explicit authorization and fresh maintenance/backup/audit; no new task created.

## B7.3-E.3.1 — pre-dispatch diagnosis and safe diagnostics (2026-12-19)

- **Historical failing predicate remains UNKNOWN**: original handler recorded only RuntimeException class and discarded gate/stage; absent reservation/framework output bounds the stop before dispatch but does not identify a predicate. Original E.3 execution report, archived failed receipt, encrypted backup and prior evidence preserved. No invented PDO/config/baseline cause; no DB/live replay.
- Local correction in B7_INTEGRATION_LOCAL: safety.php adds trusted gate IDs/expected conditions and allowlisted safe observations; adapter.php records execution stage, dispatch flag and structured failure JSON with exit 1. Known configuration fields, counts and match booleans can be observed without values/credentials. Unknown messages/stack traces/DSNs/private payloads withheld. A validated new run may retain failure.json; early closed/archive rejection never writes into old evidence.
- Explicit reuse rejection now requires gates.json and refuses result.json, run-closed.json, gates.failed.json or prior failure.json before inspector/bootstrap. This closes a proven receipt-state gap, **not claimed as the E.3 root cause**. Target/source/identity/pinning/reconnect/freshness/writer/backup/preservation gates remain unchanged and fail closed.
- New diagnostics-offline.php focused coverage; existing offline.php suite retained. Static attempt 01: four PHP syntax exits 0, inspector PowerShell parse errors 0. Complete existing offline attempt 01 **PASS: 50 checks / exit 0**. Focused diagnostics attempt 01 **PASS: 45 checks / exit 0**, including class-only information-loss reproduction, redaction, predicate observations, dispatch flag, invalid/archived/consumed receipt rejection through pure functions and early CLI handler. Synthetic fixtures only; zero DB connections/application kernel bootstraps; no real failed-receipt reuse. Historical runtime predicate not reproduced.
- Evidence: `../../yamak-backend/docs/reports/B7_INTEGRATION_MIGRATION_FAILURE_DIAGNOSIS_REPORT.md`, local README and `B7_INTEGRATION_LOCAL/evidence/E3.1/`. Current-source archive and previous 77/733 plus separate E.2.1 1/150 remain historical, not rerun. CON-01..04 deferred, B7.4 source acceptance and 25-copy correction unchanged.
- **Readiness: diagnostics source/offline-ready; migration HOLD.** Only a separately authorized fresh attempt with real new maintenance, encrypted backup/current audit and active receipt may proceed; the old backup is not fresh and the archived receipt must never be reused. Capture first safe stage/gate JSON and stop on failure. A read-only authorization alone does not authorize invoking the apply adapter. No new execution mode/task or preparation performed here.
- No database/backup/migration/PHPUnit/services/maintenance/policy/dependency/environment/shared-guard/runner/migration-source/business-logic/Git publication/B7.5 operations. Original execution report unchanged; runbook/relevant plans/context updated. Notion https://app.notion.com/p/43b504cf860e81f5bc10d45642ff0272 remains ChatGPT-managed; no update. STOP; no automatic migration retry.

## B7.3-E.3 owner-approved KISS resumption (2026-12-19)

- Approved policy: prefer native Laravel exact-file execution only if actual approved-server/database identity and reconnect/replacement safeguards are satisfied; otherwise reuse corrected local adapter without expansion. Exact-file selection alone is insufficient. No repeated successful tests, new infrastructure or analysis-only task. Existing adapter/helpers reused unchanged.
- Fresh target identity and source/archive hash passed. Owner confirmed all writers held and Apache safe to pause; only identified default XAMPP Apache processes were paused/restored, MySQL retained. Shutdown completion reverified before backup; no other writers/clients accepted.
- Fresh private backup/audit **PASS**: 42 tables / 211 rows / 25 ledger entries / 1 eligible personal historical receipt; actual dump exit 0; full table/row coverage and unchanged fingerprints; 50 FK checks valid. Owner/SYSTEM ACL, DPAPI encryption/decrypt-hash readback passed. Plaintext/client temporaries removed; backup retained; restore rehearsal Not Run. Run: `B7_INTEGRATION_LOCAL/runs/E3-KISS-20261219T112245Z/`.
- One authorized corrected-adapter invocation **exit 1**, stage **private-inspector**, gate **inspection-failed**, child exit 1, dispatch_started=false. Native inspector-only reproduction confirmed **Get-Acl could not auto-load Microsoft.PowerShell.Security** (`CouldNotAutoloadMatchingModule`) in PHP-launched Windows PowerShell. Direct owner-shell inspector passed; no execution-policy failure or security change. Deeper module-loading cause unproven; old class-only failure not retroactively diagnosed. No adapter/migration retry or expansion.
- Read-only failure audit **PASS**, exit 0: all original schema/data fingerprints and ledger unchanged; target ledger **0**, receipt table **absent**, no partial migration; 50 relationships valid. Current source/archive SHA256 `C9C1DEF92405FDAE3F163D5F6ABD5ECA601791A791766350147B85666A79820A` retained. No migration-specific schema/receipt success claimed.
- Normal Apache operation restored and ports 85/443 observed; approved MySQL PID 26484 remained running; maintenance released. Gate archived byte-identically as gates.failed.json and current run closed against reuse. Existing data reference remains original/unmigrated as verified; no tokens/application data created.
- **Final BLOCKED: runtime security-module auto-loading in the PHP-launched private inspector. Migration not applied.** Resolve approved execution context before any separately authorized fresh attempt; no bypass, automatic retry or destructive recovery. Existing execution report updated with exact command/exit/evidence; original reports/tests/archives preserved. No production/source/disposable access, repeated tests, staging/commit/push or B7.5. Notion remains ChatGPT-managed. STOP.

## B7.3-E.3 — owner native migration and read-only post-verification PASS (2026-12-19)

- Owner reported successful exact native Laravel migration: `2026_12_13_000001_create_user_notification_reads_table — 91.02ms DONE`. Agent did not rerun migration or tests, develop tools, invoke adapter, modify data, execute backup or change services. Independent target-only READ ONLY verification exited **0** at 14:46 Asia/Riyadh; all recorded post-checks passed.
- Actual `yamak_integration_test` and all six approved server fields matched. Target ledger entry exactly **1**, batch **3**; **26** total ledger rows with all original 25 entries unchanged and only target appended. Correct InnoDB receipt table/four columns/types/nullability/defaults, three required indexes (including composite unique), and two required cascade FKs verified from actual metadata.
- Exact historical eligible set matched saved/current history: **1 receipt**, **read_at NULL**, **0 broadcast receipts**. **52** declared relationship checks and existing undeclared branch-service check passed. Current state **43 tables / 213 rows**; original **42 tables / 211 rows** preserved, with only one migration ledger row and one receipt added. Complete original non-ledger schema/row-multiset fingerprints and notification flags/timestamps/ownership unchanged; original ledger rows checked separately.
- Reference baseline hash matched `a9ab362302f04ba230b9a2e20e57b6254bd89b0bd288a2a38e94bb1c85a0b102`; retained ciphertext checksum matched without decryption. Reference backup is existing evidence, **not claimed fresh for the owner run**. Actual owner execution-PDO identity/pinning/reconnect guarantees, complete command/exit/source-hash receipt at execution time, writer exclusion, fresh immediate pre-execution backup/audit and restoration sequence remain **not independently verified**. Post-state PASS does not retrospectively certify those steps. Restore rehearsal/runtime/UI/push/concurrency acceptance not implied.
- **Permanent owner KISS policy:** native Laravel/framework and existing accepted mechanisms first; smallest exact scope; stop custom migration-adapter development and do not introduce bespoke routine migration infrastructure. Preserve target/writer/backup/data-safety requirements and honestly document unsupported/unverified guarantees. No repeated successful tests, environment re-acceptance, analysis-only task chains, new dependencies or unrelated changes. Exceptional custom tooling requires an explicit justified owner decision. Retain old adapter/evidence as history; **do not rerun the now-applied migration**.
- Current status: **B7.3-E migration applied by owner; independent post-verification PASS with documented procedural limitations**. Earlier failed attempts preserved. Prior accepted 77/733 and separate E.2.1 1/150, B7.4 source acceptance, authoritative 25-copy correction and CON-01..04 deferral unchanged. B7.5 not started.
- Evidence: existing `../../yamak-backend/docs/reports/B7_INTEGRATION_MIGRATION_EXECUTION_REPORT.md` section 9 and `B7_INTEGRATION_LOCAL/evidence/OWNER-NATIVE-POST-20261219T114427Z/verification.log` / `.exit.txt`. Existing plans/context/data reference updated; no source changes, new reports/tools, staging/commit/push. Notion remains ChatGPT-managed. STOP.

## B7.5 - Map Notification Action & Unread Badge (2026-12-19)

- Approved scope implemented (no discrepancy): wire existing Map bell to existing protected /notifications inbox and show unread badge from existing shared notification state. No push, no backend/DB/migration, no new tabs/drawer/profile entry, no new deps.
- src/app/(app)/(drawer)/(tabs)/map.tsx uses useNotifications().unreadCount; bell pushes /notifications (s never typed-route workaround consistent with existing code); badge shown only for known count > 0 (99+ cap, full-count a11y label). Unknown/null => no fabricated zero.
- Preserved existing navigation/session isolation/Favorites/B7.4 inbox behavior. No duplicate API or polling.
- Focused static verification: TS check has only pre-existing src/components/app-tabs.web.tsx(27,38) TS2322; git diff --check LF/CRLF warnings only. ESLint CLI unavailable (missing eslint.config.*), runtime/manual/device/HTTP not run.
- Status: B7.5 source implemented/static-partial; final visual/runtime acceptance still separate. No tests rerun, no Git commit/push/merge.

- **Owner acceptance (2026-12-19):** B7.5 Completed - Owner Accepted (Source Only). Source wiring accepted; no runtime/device/HTTP/push/visual-final acceptance implied.


## B7.6c - Final Verification Handoff (2026-12-19)

- Completed bounded C01-C05 source corrections and offline module verification; no runtime/owner acceptance claimed. Full evidence and retry limitations: `../../yamak-backend/docs/tasks/B7_NOTIFICATIONS_PROJECT_PLAN.md`, B7.6c Final Verification section.
- Backend revoke now checks installation account AND bound Sanctum token. Client pending revoke is discarded on auth/session changes or renewed registration; late obsolete failures cannot restore it. Retry is memory-only and cannot safely continue after local auth clear, expired/deleted token, account/session change, superseding registration or process restart.
- Obsolete stored/pinned-token 401s preserve newer auth. Auth UI clears before storage awaits; serialized token-conditional cleanup protects a newer login's persisted credentials. Logout never waits for network revoke; existing 3-second abort bound verified with mocks.
- Canonical notifications currently have `destination: null`; all push taps use the authenticated inbox. Payload request targets cannot establish ownership. Existing backend owner-scoped request authorization unchanged.
- Corrected offline limitation: local logout cannot invalidate a still-valid server token. Its installation may remain deliverable until revoked, expired or safely reassigned. No durable cleanup/retry or push send path is implemented. Storage cleanup failure can leave persisted credentials; network abort cannot undo server work.
- Validation: repository `npm test` command covers both Node test files; final **33/33 PASS**, including **21 mocked backend controller assertions**. Existing TypeScript transpiler executes actual TS/TSX modules with external/hook doubles; PHP fixture executes actual revoke controller without app bootstrap/DB. PHP syntax PASS. TypeScript FAILED only on unchanged baseline `app-tabs.web.tsx(27,38)` TS2322. Lint BLOCKED: existing ESLint configuration absent; no installation/config generation.
- Files: Expo `src/auth/{auth-context.tsx,auth-storage.ts}`, `src/notifications/{push-safety.ts,push-installation.ts,push-routing.ts,push-safety.test.mjs,push-behavior.test.mjs,test-fixtures/push-revocation.php}`, `package.json`; backend `app/Http/Controllers/Api/Mobile/PushInstallationController.php`; existing plans/context only.
- Current state / next step: B7.6c bounded verification complete with stated limitations; STOP. No B7.6d work or new task authorized. No Git/build/emulator/credential/token/send/migration/live operations performed.

## B7.6d - Backend delivery source checkpoint (2026-12-20)

- Backend-only source slice: canonical inbox is created before mocked Expo delivery; eligible installations come only from `AppPushInstallation::scopeDeliverable()`; payload contains generic `kind`/`notificationId`/`targetType`/`sentAt` data and no private title/body.
- Durable send-attempt source (migration, model, service) records idempotency key, provider ticket/error, acceptance time, receipt status and confirmed-delivery time separately. Invalid-token cleanup is limited to the exact unrefreshed registration and never modifies newer registrations or inbox rows.
- Validation: syntax PASS; guarded disposable PHPUnit **5/5, 53 assertions PASS** with mocked provider calls. No live send, integration/disposable migration application outside PHPUnit, Expo source change, dependency, credential, build, device/runtime acceptance, permanent DB mutation or Git operation.
- Limitations: no HTTP producer/endpoint wired, no receipt polling (receipt status is externally supplied), no owner acceptance; B7.6e not started. Notion remains ChatGPT-managed.

## B7.6e — runtime push preflight checkpoint (2026-12-20)

- Integration identity check PASS with actual DB `yamak_integration_test`; ledger: receipt migration Ran [3], push registration/delivery Pending. Exact native single-file commands prepared in `../../yamak-backend/docs/tasks/B7_NOTIFICATIONS_PROJECT_PLAN.md`; not executed.
- Emulator-5554 online, com.yamak.assist installed, Expo integration env check PASS. Owner approved restoring only `adb reverse tcp:8000 tcp:8000`; verified with existing tcp:8081. No other environment/source/Git change.
- Status **BLOCKED / NOT VERIFIED** pending owner migration authorization, writer exclusion, fresh backup, device registration and one-push authorization. No live send, arrival/badge/tap evidence or owner acceptance. Notion remains ChatGPT-managed.
## B7.6e - Secure Android Firebase configuration (2026-12-20)

- Implemented in `YamakExpoNew/app.config.ts`: `android.googleServicesFile` uses `process.env.GOOGLE_SERVICES_JSON` first, then `D:/AALYASSIN/SecureCredentials/YAMAK/Dev/Android/google-services.json` for local development. Removed the obsolete repository-local path from `app.json`. This supersedes earlier instructions to copy the file into the checkout.
- Verified the existing secure JSON exists, parses, and contains an Android client matching `com.yamak.assist`; no credential contents displayed or copied. Existing Android settings, Maps/notification plugins, iOS configuration and integration API routing preserved. No Firebase recreation, keystore regeneration or dependency change.
- EAS prerequisite: supply `GOOGLE_SERVICES_JSON` as a file environment variable containing the approved existing JSON in the environment used by the intended build profile. EAS exposes the uploaded file path to dynamic config; the Windows fallback is local-only. Remote variable provisioning and cloud build availability were not verified or changed. Existing FCM V1 credentials remain a separate requirement. Reference: https://docs.expo.dev/eas/environment-variables/usage/#file-environment-variables
- Validation: focused offline config evaluation PASS for local fallback, simulated EAS override and preservation of existing Android/iOS/settings/plugins. Typecheck FAILED on existing `src/components/app-tabs.web.tsx(27,38)` TS2322; lint BLOCKED because installed ESLint CLI/config are absent. Repository diff check reports pre-existing trailing whitespace at `PROJECT_CONTEXT.md:5552`; focused changed-file diff check recorded separately. No build, startup, live API, migration, token registration or push send.
- Current state / next step: configuration source complete; B7.6e runtime push remains BLOCKED / NOT VERIFIED under the existing migration, backup/writer-exclusion, device-registration and one-push authorization gates. Configure/verify the EAS file variable before a separately authorized cloud build. Future iOS setup remains supported and deferred; no Android-only platform restriction added. Notion remains ChatGPT-managed.
