# B6 Favorites Project Plan

> Supporting feature history. The [repository project plan](../PROJECT_PLAN.md) governs the current manual testing policy and cleanup stop gate. Earlier automated commands and next steps are historical, not execution authorization.


> Current status (2026-12-13): B6.6-A integrated static validation completed with documented limitations; see section 15 and B6_STATIC_VALIDATION_REPORT.md. TypeScript retains baseline TS2322; ESLint is blocked; no B6-specific defect identified. Runtime B6.6-B remains deferred. B6.7 source closure requires separate authorization.

## 1. Overview and status

B6.1 / SCREEN-014 — source and requirements analysis completed, 2026-12-12. Implementation NOT STARTED; UI decisions remain proposed. Source inspection only: no application changes, DB access, tests, builds, startup, dependency installation or Git mutations.

Verified local repositories: Backend clean main at `24285241a3909f5134cb073cc723f75ad9def9a0`; Expo clean main at `615c72c6dda51fcc19bfad645f570917c49054a9`; Legacy main at `248da863e15c0ed24e28a5ad57e7dc4963953c90`. Existing origin/main refs agree for Backend/Expo; no fetch or remote freshness claim.

Canonical context: `../PROJECT_CONTEXT.md`, `../PROJECT_PLAN.md`, `../../../yamak-backend/docs/testing/YAMAK_ENVIRONMENT_CONFIGURATION_PLAN.md`. Notion handoff: https://app.notion.com/p/434504cf860e81259cbfc85c1907255e — ChatGPT manages updates; no Notion changes performed here.

## 2. Requirements and boundaries

Confirmed rebuild requirement: local persisted favorite vehicle IDs, coherent add/remove heart controls, list and empty state, duplicate prevention, and service filtering (13-SCREEN-BY-SCREEN-REBUILD-PLAN.md:811-822; 09-business-rules.md:47-50; rebuild import CSV:11). No server favorites or cross-device synchronization requirement exists. Favorite entities are service-provider vehicles, not the customer's user-cars, services themselves, or used-car marketplace listings. Legacy stores untyped numeric IDs and renders static Location records; this does not establish multiple entity types.

Preserve existing authentication, onboarding, API envelopes, public vehicle visibility and all unrelated screens. B5.8 eight blocked runtime cases, B5.9 Android EU-01–EU-13 Not Run, and independently blocked ENV-04.5-B remain deferred. Accepted B5.9 Backend evidence and Expo tooling limitations remain historical evidence, not revalidated here.

## 3. Existing architecture and source evidence

All paths below are workspace-relative; line ranges refer to inspected source snapshots.

### Legacy

- `yamak-mobile/src/store/Favorites.store.ts:5-40`: Zustand persisted `number[]`, AsyncStorage key `favorites`, append without deduplication, remove all matching IDs, clear function. Separate nonpersisted duplicate store is unused by Favorites screen; do not port it. Storage is device-global, with no user identifier or ownership enforcement. No favorites HTTP request/response exists.
- `yamak-mobile/src/screens/FavotiesScreen.tsx:11-50`: reads saved IDs, always filters hard-coded `Locations`, then optional static service ID; zero IDs render NoFavorites, otherwise horizontal filters and vertical list. This is NOT a fallback used only when API data is absent. Existing inventory documentation describing a fallback is inaccurate against this source.
- `yamak-mobile/src/components/favorites/FavFilterList.tsx:5-40`: adds All (id 0), horizontal service chips. `FilterItem.tsx` implements selection presentation.
- `yamak-mobile/src/components/favorites/FavoriteList.tsx:10-28`: FlatList, alternating cards; empty filtered result says hard-coded English No Favorites Yet. No hydration indicator, retry, network loading or error handling.
- `yamak-mobile/src/components/favorites/FavCard.tsx:22-70`: static avatar, name/address/phone and remove control; card is a View, with no details-navigation action. Actual legacy Favorites does not open details despite proposed flow documentation.
- `yamak-mobile/src/components/favorites/NoFavorites.tsx:10-39`: localized illustration/text and Browse Map navigation.
- `yamak-mobile/src/components/map/CardDetail.tsx:17-26,54-58,80-88`: implemented heart membership/toggle against persisted IDs. No active CardDetail consumer was found in the src search; Map.tsx:94-95 instead navigates marker presses to details. Presence of the component does not prove reachable working heart interaction: MapScreen.tsx:15-17 reads `.list` from service vehicles although the actual endpoint returns a bare array. No working runtime flow is claimed.
- `yamak-mobile/src/navigations/DrawerNavigator.tsx:89-90` and `ProfileStack.tsx:35`: registered Favorites entry/route. Existing canonical context PROJECT_CONTEXT.md:623 records the legacy token-gated navigation; Favorites itself has no extra auth/ownership check. No account scope is present in the store. The clear function has no call site found in the inspected src search.

Actual source flow: enter registered Favorites route -> read local IDs -> intersect with static locations -> optionally filter static service -> remove ID; zero IDs -> Browse Map CTA. Map CardDetail contains add/remove code; end-to-end add reachability is unverified. Vehicle Details has no favorites implementation.

### Backend

- `yamak-backend/routes/mobile.php:3` delegates to `api_mobile.php`; `routes/api_mobile.php:20,49-60`: mobile/v1 public services and vehicle GETs appear before Sanctum/mobile-area protected routes. `:60-73` protects profile/user-cars/requests; it adds no favorites API.
- Case-insensitive search of routes, app, database and tests for favorite/favourite returned no matches. No favorites controller, validator, resource, model relation, migration or test was found. This is source evidence, not inspection of a deployed schema.
- `app/Models/Vehicle.php:13-57`: company, branch, current driver, drivers and services; no favorite relationship. `app/Models/AppUser.php:48-60`: cars, notifications, requests; no favorites relationship.
- `database/migrations/2026_05_20_030000_create_drivers_and_vehicles_tables.php:32-71`: vehicles, driver_vehicle and vehicle_service persistence; these are not favorites tables.
- `app/Http/Controllers/Api/Mobile/VehicleController.php:12-51`: list filters online + current driver, pagination; `:54-58`: detail loads a bound Vehicle without those list filters, delegates resource formatting to Dashboard VehicleController. Do not infer that an offline saved vehicle has been deleted.
- `tests/Feature/MobileParityTest.php:191-244`: existing source assertions cover list/service vehicle envelopes, not favorites. Tests were inspected, not executed.

| Backend capability | Classification | Interpretation |
| --- | --- | --- |
| Retrieve saved favorites | Missing | Local persistence owns saved IDs; no server work required |
| Add favorites | Missing | Local mutation, no POST required |
| Remove favorites | Missing | Local mutation, no DELETE required |
| Check favorite status | Missing | Local membership check |
| Duplicate prevention | Not applicable | No server favorites writes; implement local idempotence |
| Favorites user ownership | Not applicable | No server favorites records; device/account policy needs decision |
| Mobile-token favorites authorization | Not applicable | No favorites endpoint; existing protected app shell remains |
| Resolve saved vehicles | Already implemented | Public vehicle detail GET and existing resource |
| Batch lookup by saved IDs | Missing | Per-ID detail calls suffice initially; not a justification for a new endpoint |

No partially implemented server favorites capability was found.

### Expo

No favorites route, service, hook, state, toggle or indicator was found under src. `src/app/(app)/vehicles.tsx:32` explicitly excludes favorites; `src/app/(app)/vehicle/[id].tsx:205` Header has current navigation/share behavior but no favorite control. A design comment is not an implemented feature.

Reuse:
- `src/api/vehicles.ts:105-146,208-254`: Vehicle type, existing list/service/detail functions; `getVehicleById` for saved IDs. Do not filter only the Home first page or online-only list.
- `src/components/home/VehicleItem.tsx:10-74`: vertical card option, nullable data and accessibility label, callback for details. Wrap with a separate sibling remove button; avoid nesting a second press target inside its single Pressable. `VehiclesList.tsx:94-107` skeleton and `ApiErrorRow.tsx:5-21` retry row are available; the whole VehiclesList owns Home loading, so do not reuse its data hook for saved IDs.
- `src/hooks/use-vehicle-details.ts:25-78` and `use-map-vehicles.ts:50-94`: request-generation guards/refetch patterns; Map hook also invalidates on cleanup. Add generation invalidation for saved-ID changes, removal, unmount and session changes.
- `src/components/map/MapServiceChips.tsx:16-38`: real Service data, selection/accessibility. Reuse where compatible, with a small screen-local All option; do not alter Map behavior to accommodate Favorites.
- `src/app/(app)/_layout.tsx:1-55`: authentication/onboarding protected Slot. Existing React Context pattern (`src/auth/auth-context.tsx:15-29`) supports shared state without new state library.
- `src/auth/auth-storage.ts:1-55` and `src/onboarding/onboarding-storage.ts:1-77`: SecureStore read/write patterns and explicit failure handling. Package.json contains SecureStore, no AsyncStorage/Zustand/i18next dependency. Existing UI uses English labels and bilingual service names, not a general translation framework. Follow that convention; do not add one for B6.

### Design authority and discrepancies

`docs/rebuild/new-ui/main/favorites/index.html:13-35` is explicitly PROPOSED/requires approval. It shows two sample marketplace cars/prices, details links and Browse Vehicles; those prices and car-sale semantics do not match provider Vehicle resource. Do not copy demo data or infer pricing requirements. UI-CATALOG.md:36 also marks Favorites PROPOSED.

Historical SCREEN-014 route proposal `(app)/(tabs)/favorites.tsx` does not match current `(app)/(drawer)/(tabs)` structure. Recommend an authenticated stack route `/favorites`, reached from Profile; keep the three existing tabs. Approved drawer spec:31,293,312 excludes Favorites; approved all-vehicles spec:35,308,316 excludes hearts. Those constraints require explicit scope approval before adding either. Legacy FavCard does not implement details navigation; adding it is supported by rebuild/proposed flow, not legacy parity. Service filters are in the rebuild plan but absent from the proposed HTML. No approved final SCREEN-014 design was identified.

## 4. Gap analysis

| Capability | Legacy | Backend | Expo | Required Work |
| --- | --- | --- | --- | --- |
| Persistence | Device AsyncStorage IDs | No favorites persistence | Missing | One shared persisted ID state |
| Add/remove/status | Map component toggle + list remove | No endpoints | Missing | Idempotent state actions and approved heart entry |
| Duplicate prevention | Append defect | N/A | Missing | Dedupe hydration and additions |
| Real saved records | Static Locations intersection defect | Vehicle detail available | API module ready | Resolve every saved ID independently |
| Navigation | Drawer/Profile registered | N/A | No route/entry | Approved authenticated route/Profile entry |
| Details from favorite | Absent in actual card | Existing detail | Existing vehicle route | Reuse navigation, pending UI decision |
| Service filters | Static services/All | Vehicle.services + services GET | Chips available | Filter real saved records, All and no-match state |
| Empty/loading/errors | Empty only, no hydration/error UI | Normal API errors | Reusable primitives | Hydration, partial errors, Retry, empty and filtered-empty |
| Account privacy | Device-global key | No favorite ownership | Auth shell only | Explicit local account policy before implementation |
| Accessibility/localization | Partial translation, unlabeled remove | N/A | Existing labels/theme patterns | Named remove/toggle, selected state, usable targets and established language convention |
| Refresh/races | No network refresh | Existing read APIs | Guard patterns available | Manual refresh, bounded lookups, stale-write/response protection |

Confirmed defects: legacy duplicate append; static-ID collision/missing-real-record behavior; missing Favorites-card details action relative to documented proposed flow; obsolete documentation describing fallback. No new Expo Favorites regression is claimed: feature is not implemented. Missing-ID generic 500 handling is an existing documented vehicle API limitation, not proven live here.

Optional enhancements outside minimum: server synchronization, batch endpoint, sorting/search, undo/toasts, cached full vehicle snapshots, global localization work. Do not add them automatically.

## 5. Recommended decisions (proposed, not approved)

D1: Keep favorites local-only for provider Vehicle numeric IDs; no Backend source, table, migration or API changes.

D2: Prefer the installed SecureStore with one small React Context plus storage module, following existing project patterns. Store only validated unique positive safe integer IDs. No dependency installation is needed. SecureStore collection size/platform behavior must be reviewed before implementation; do not silently truncate or impose an invented business limit. AsyncStorage is an alternative only with an approved dependency requirement. No automatic migration from Legacy AsyncStorage is assumed.

D3: Recommend account-scoped local keys using a verified stable AppUser identifier; clear in-memory state immediately on sign-out/account change and invalidate pending work. This deliberately improves legacy device-global behavior and needs owner approval. Verify the actual authenticated user identifier before defining the key; do not use email or token as identity. If no stable ID is available, stop for a focused decision rather than widening the profile contract. No cross-device guarantees.

D4: Recommend `/favorites` authenticated stack route and Profile entry, no fourth tab/drawer change. Use Vehicle Details as the initial save/remove surface; this changes its approved UI and needs explicit approval. Keep All Vehicles hearts absent unless separately approved. Rebuild requests card hearts, so record/resolve this placement conflict before claiming full SCREEN-014 acceptance.

D5: Reuse vertical VehicleItem with sibling remove, details navigation and real service filters. Empty CTA may open existing Map (legacy) or Vehicles (prototype); recommend Map, subject to final design approval. Do not render marketplace price/model placeholders.

D6: Resolve unique IDs using existing detail GETs with a small bounded worker count and no overlapping duplicate lookup for the same ID/generation. Preserve saved order. Do not fetch all fleet pages or infer deletion from a missing first-page result. Keep unresolved IDs with a removable unavailable row and Retry; do not erase on 500/network/401. Successful rows remain visible when others fail. No offline-online list restriction should be invented for detail results.

## 6. Expected contracts and behavior

Existing API base `/api/mobile/v1`:
- `GET /vehicles/{vehicle}` -> `{ success, message, data: Vehicle|null, errors }`; no favorites-specific payload, user ID or mutation request.
- `GET /vehicles` -> data `{ list, metaData }`, online/current-driver filtered; unsuitable as the complete favorites source.
- `GET /services/{service}/vehicles` -> data `Vehicle[]`, online/current-driver filtered; not a favorites endpoint.
- `GET /services` provides real services if needed; filtering may derive available services from resolved vehicles, with a distinct All option.

Vehicle includes id/_id, company/branch, services, drivers/currentDriver, workStatus, geoLocation, modelName/labelNumber and iconMap; nullable fields follow existing API types. No price is defined. Unknown detail IDs may surface sanitized generic 500 per existing API documentation; do not reinterpret all 500s as deletion.

Load persisted IDs before showing empty state or enabling mutations. Read failures show retry and do not overwrite unread storage. Serialize writes; rapid changes cannot allow an older storage write to win. Prefer commit after successful write, with pending controls disabled and visible retryable storage failure; do not report persistence success after rejection. Membership must remain coherent across all consumers. Refresh must not restore removed IDs; stale completion after unmount/account switch must be ignored. No server idempotency key is needed for local actions/public GETs. Existing auth/error handling remains unchanged; no 401-based auto-clear rule is added.

## 7. Required tasks in execution order

1. **B6.2 — Requirements/design decision closure:** approve D1-D6, storage capacity approach, stable identity/account behavior, route placement and exact heart surfaces; reconcile approved screen restrictions. Produce a reviewable final Favorites UI/behavior scope. No implementation is authorized by B6.1.
2. **B6.3 — Local state/persistence:** one context/storage module, hydration/error states, ID validation/deduplication, serialized writes and session invalidation under approved policy.
3. **B6.4 — Favorites route/data/UI:** existing detail API, bounded resolver hook, list/filter/empty/partial-failure/refresh behavior, accessible sibling remove and details navigation.
4. **B6.5 — Approved entry/toggle wiring:** Profile entry and only approved save/remove surfaces; shared membership and pending state. Do not modify excluded screens implicitly.
5. **B6.6 — Scoped validation and manual acceptance:** authorized controlled checks first, then separately authorized Android runtime scenarios; preserve current baseline tooling limitations. Documentation closure records implemented/tested/owner-approved states separately.

Proposed affected files (not modified now): new `YamakExpoNew/src/favorites/{favorites-context.tsx,favorites-storage.ts,index.ts}`, `src/hooks/use-favorite-vehicles.ts`, `src/app/(app)/favorites.tsx`; existing protected/provider layout, actual parent navigator as required, Profile screen, and approved Vehicle Details/toggle surface. Reuse current VehicleItem/ApiErrorRow/skeleton/theme without mandatory changes to those files. No new favorites API service is needed. Exact navigator placement must be checked during authorized implementation. Canonical context/rebuild docs updated at meaningful phase closure.

## 8. Acceptance criteria and future test scenarios

- Fresh storage shows empty only after hydration; existing IDs survive relaunch; corrupt values are handled explicitly and valid IDs are deduplicated without fabricating records.
- Add same ID repeatedly yields one saved ID; removing absent ID is safe; rapid add/remove and delayed writes leave latest successful state persisted; write/read failures are visible and retryable.
- Approve and verify account policy: sign-out/account switch/unmount cannot expose previous in-memory IDs or accept stale responses; no token or secret enters favorites storage.
- Resolve IDs outside first fleet page, offline vehicles, nullable branch/driver/image, missing/deleted IDs, network failures and generic server errors. Partial failure retains successes and unresolved removable entries; retry does not create duplicates or delete saves.
- Remove during fetch/refresh, overlapping retries, screen departure and session changes cannot resurrect rows. No API request for malformed IDs or empty saved set; bounded requests and no duplicate in-flight lookup per ID/generation.
- All/service selection uses actual services and distinguishes no favorites from no matching records. A failed/unresolved row is not silently hidden as a confirmed service mismatch.
- Profile entry opens Favorites; back and authenticated deep links follow existing shell; empty CTA opens approved destination; populated card opens `/vehicle/{id}`; remove does not also navigate.
- Toggle state agrees across approved surfaces and after returning to Favorites; pending writes prevent duplicate actions; accessibility announces action/selected state and controls remain separate press targets.
- Validate established English/bilingual service conventions, long names, RTL layout where supported, loading, empty, filtered-empty, storage error, partial API error and refresh on Android after separate authorization.
- No changes to My Cars, requests, approved unrelated UI, auth contracts or Backend routes. No production access.

All scenarios are **Not Run** in B6.1. Reuse existing testing patterns; no new framework is prescribed. Backend tests are unnecessary if Backend remains unchanged. If later authorized Backend work becomes necessary, reuse `C:\xampp_new`, host `127.0.0.1`, automated DB `yamak_test_disposable`, integration DB `yamak_integration_test`, and `composer test:guarded` with its automatic execution-time gates. Do not recreate environments/databases or repeat environment acceptance.

## 9. Risks and limitations

Source analysis proves code structure, not end-to-end behavior or deployed schema. No runtime/auth/storage/API acceptance performed. Favorites UI is proposed; account policy and exact save surface are unresolved. SecureStore size and stable identity need focused implementation readiness checks. Per-ID reads scale with saved count; bounded requests are the minimal initial approach, with no speculative batch API. Existing unknown-ID API error behavior limits definitive deletion detection. Legacy static location IDs cannot be safely migrated to real provider IDs without verified mapping. Historical documentation is preserved; this plan records corrections without rewriting prior evidence. Backend/Expo status was checked locally only; remote refs were not refreshed.

## 10. Current state and next step

B6.1 analysis/documentation complete. Favorites implementation, automated validation, owner UI approval and runtime acceptance remain pending. Recommended next task: separately authorize **B6.2 — approve minimal Favorites behavior/design and D1-D6**, especially local account scope, storage choice/capacity and permitted heart placement. Preserve all deferred B5.8/B5.9 work. STOP; do not begin implementation.

## 11. B6.2 — Behavior and functional design decision closure (2026-12-12)

**Current authoritative B6 scope.** B6.1 is owner-accepted. D1, D3-D6 and the state architecture/storage behavior portions of D2 are approved by the owner's delegated decision workflow below; do not seek repeated approval for them. Earlier proposed decisions, alternative placements and next steps in sections 1-10 are preserved as B6.1 history and superseded here. **Functional decision documentation complete; B6.3 storage readiness BLOCKED by D2-STORAGE-01.** No application implementation is authorized by this closure. Final visual-reference approval is not claimed.

Notion B6.2: https://app.notion.com/p/434504cf860e810784ffdfa82d501706 — ChatGPT manages updates; no Notion updates made in this task.

### 11.1 Approved decision matrix

| Decision | Approved initial scope | Status |
| --- | --- | --- |
| D1 Backend | Local-only service-provider Vehicle IDs; existing getVehicleById; no Backend changes/endpoints/tables/migrations/cloud sync/automatic Legacy migration | Closed |
| D2 State/storage | One shared React Context and dedicated storage module; unique positive safe integer IDs only; no Zustand/additional state library; SecureStore only where suitable; no silent truncation/arbitrary business cap | Architecture closed; persistence selection requires D2-STORAGE-01 |
| D3 Account | Existing stable AppUser ID; local account namespace; saves survive logout/login to same account; immediately hide previous-session memory and invalidate stale work; no email/token key | Closed |
| D4 Navigation/toggle | Profile entry, authenticated /favorites outside Drawer/tabs, accessible heart in existing Vehicle Details header, Favorites removal and details navigation, existing back conventions | Closed |
| D5 Screen | Existing theme, vertical VehicleItem with separate remove, real data, All/real service filters, loading/empty/filtered-empty/pull-to-refresh/partial errors/Retry/Browse Map | Functional layout closed; no final visual-reference approval |
| D6 Resolution | Existing detail reads, bounded concurrency, saved order, no duplicate in-flight lookups, keep IDs and successes on failures, removable unavailable rows/Retry, ignore stale results | Closed |

Exact exclusions: no fourth tab, Drawer changes, Home/All Vehicles hearts, Vehicle Details redesign, other card-level hearts, marketplace examples/prices/fabricated locations, fleet-page crawl, automatic removal of offline/unresolved vehicles, auth/API behavior changes, new testing environment or protected reference-file edits. Owner's limited D4 placement resolves B6.1's approved-screen conflict: only one header heart is authorized, and other card hearts are explicitly deferred.

### 11.2 Stable account identity — verified source

Use `useAuth().user.id`, validated as a positive safe integer within Favorites. Backend `yamak-backend/app/Http/Controllers/Api/Dashboard/AppUserController.php:35-39` emits `id = $user->id` and `_id = (string) $user->id`. Login `Api/Mobile/AuthController.php:152-187` queries AppUser and returns this resource. Expo `src/api/auth.ts:11-18` models numeric id and string _id; `src/auth/auth-context.tsx:17-23,46-49,69-75` restores/exposes/copies that RegisteredUser. Profile save `src/app/(app)/profile/edit.tsx:445-451` spreads the current user before replacing name/phone, preserving identity. No new profile call or contract is necessary.

Namespace specification: `yamak_favorites_v1_user_<decimal-id>` in the dedicated Favorites storage module, with ordered JSON array of unique validated vehicle IDs. Only the AppUser ID is account identity; never email, token, vehicle ID or a fallback shared namespace. Deployment configuration must continue to isolate test/production app data; no environment redesign is authorized.

Important existing validation limitation: `src/auth/auth-storage.ts:12-20` validates restored users by email only, so a stale/malformed persisted user may lack a valid id even though the TypeScript type requires it. Favorites must fail closed locally: no namespace read/write, no mutation and a safe unavailable/retry message until a valid authenticated identity exists. Do not change global session validation, sign the user out automatically, guess `_id`/email fallback or change auth contracts.

Favorites visible state must be derived from both current authenticated identity and current session generation. A render for another account or unauthenticated state must expose no previous IDs even before effect cleanup executes. B6.3 should place the provider inside the existing authenticated gated subtree so logout unmounts it; identity/session changes also invalidate all async work. `AuthProvider.signOut` currently awaits clearSession before publishing unauthenticated state (`auth-context.tsx:86-93`); preserve this existing auth behavior. Favorites hides immediately when the auth transition is published; no old state may survive that transition. Do not persistently delete Favorites on logout. A user snapshot edit with unchanged ID/token must not reset Favorites.

Native storage calls already issued cannot necessarily be cancelled. Capture immutable account key and generation, never retarget an old operation to the new account; ignore its completion in current UI. Drop queued old-session mutations before starting them. Serialize per-key writes across generations so a late prior-session completion cannot overwrite a newer same-account write or be missed by rehydration; wait for an already-started write to settle before rereading that key. An already-issued successful write can remain under its original account key; this is not authorization to expose its result in another session. API fetch cleanup also invalidates the generation.

### 11.3 SecureStore readiness review and material decision

Installed `expo-secure-store` is **57.0.4** (`node_modules/expo-secure-store/package.json:1-4`), with Expo package ~57.0.25. Reviewed actual installed source; no native execution performed:

- `src/SecureStore.ts:150-181,237-243`: string key/value API; permitted key syntax; no collection schema, byte budget, chunking or size guarantee. getItemAsync returns null for absent entry and throws for read errors. The module must distinguish those cases.
- `ios/SecureStoreModule.swift:89-124`: stores the entire UTF-8 value in one Keychain item; OS status errors propagate. No supported growing-list capacity is established by this source.
- `android/src/main/java/expo/modules/securestore/SecureStoreModule.kt:178-240`: encrypts a full value, JSON-encodes it and writes SharedPreferences. In this installed version saveEncryptedItem returns commit()'s Boolean, but its setItemImpl caller does not inspect that Boolean. This is a source-level durability caveat, not a reproduced disk failure and not authorization to patch the dependency.
- `src/ExpoSecureStore.web.ts:1` exports an empty object; no usable web persistence implementation is provided by this package. Do not invent a web fallback in B6.

Official [Expo SecureStore guidance](https://docs.expo.dev/versions/latest/sdk/securestore/) warns of platform rejection for large values, including historical iOS failures around 2048 bytes; this is not a universal current hard cap. It describes Android uninstall loss, possible iOS reinstall retention and platform-specific storage. The SDK57 documentation URL was attempted but unavailable through the browsing tool; the accessible latest page is SDK58. It supplies general platform cautions only; installed 57.0.4 source remains version-specific evidence. No API compatibility or exact capacity claim is inferred from SDK58.

**Conclusion:** SecureStore is usable for small native values but is not established as a reliable single-value store for this collection with no agreed size bound. IDs alone still grow: a JSON array of 121 maximum safe integer IDs requires 2058 ASCII bytes (17*n+1); this illustrates the payload issue, not a Favorites limit. No expected count/size distribution was supplied, and no guarantee of unlimited storage can be made for any local store. Native errors must be exposed, not converted into silent truncation or success. Chunk manifests/multi-key transaction schemes solely to retain SecureStore would add complexity outside the minimal design. Existing auth/onboarding SecureStore use remains unchanged.

**D2-STORAGE-01 — material blocker requiring a new storage decision:** recommend using `@react-native-async-storage/async-storage` in the one dedicated Favorites storage module, retaining the approved Context and ordered account-scoped IDs. This dependency is absent from Expo package.json. It is a collection-oriented asynchronous persistent key-value alternative rather than Keychain storage; official [AsyncStorage project documentation](https://raw.githubusercontent.com/react-native-async-storage/async-storage/main/README.md) describes it as unencrypted. Account-key isolation prevents cross-account display by the application; it does not encrypt data or protect a compromised device. Store only IDs, no credentials. It also has finite device/platform quotas and must report read/write failures; do not promise unlimited capacity. Select an Expo57-compatible published version and review its actual platform limits during separately authorized dependency readiness/implementation; current upstream main is not a pinned compatibility contract.

Required owner decision before B6.3 implementation: approve this single storage dependency for Favorites IDs and its unencrypted local-ID tradeoff, or provide a different supported persistence requirement. No package was installed, no lockfile changed and no dependency version is invented here. This is a new decision triggered by the requested suitability review; D1/D3-D6 do not need reapproval. Do not begin B6.3 with an unresolved storage backend or silently claim SecureStore capacity acceptance.

### 11.4 Final functional layout specification

This is the authorized functional layout, using existing theme/spacing/type/component conventions; it is not a final visual reference or a request to edit approved reference files.

1. **Entry and frame:** one Favorites row in Profile, consistent with existing Profile rows. `/favorites` is a direct `(app)` route outside `(drawer)` and its tabs, behind existing auth/onboarding gates. Header contains existing-style Back and Favorites title. Match My Cars back convention (`my-cars.tsx:308-313`): router.back when available, otherwise replace /profile. Keep three tabs and Drawer unchanged.
2. **Before readiness:** show loading indicator/skeleton while account-specific storage hydrates; no empty flash and no mutations. Identity unavailable or read/parse failure shows safe error and Retry with mutations disabled; do not overwrite failed/unread data. Absence of a key is a valid empty collection. Deduplicate successfully parsed arrays preserving first occurrence; malformed IDs are never queried. Invalid array entries can be discarded in memory with an explicit recovery notice, never silently auto-written; malformed JSON/non-array is a load error. No automatic repair write on hydration.
3. **Ready empty:** existing-themed empty content with a concise Favorites message and Browse Map button opening the existing /map route. No sample cards, fake providers, invented prices or count. Do not call vehicle APIs for an empty ID set.
4. **Ready nonempty:** All chip followed by real services derived from successfully resolved vehicles, stable order, with service names following existing English/bilingual conventions. Reuse MapServiceChips where compatible and add a screen-local All action without changing Map's API. FlatList/pull-to-refresh below chips. Keep saved-ID order for all loaded and unavailable entries. Filter resolved rows by actual Vehicle.services; show unresolved removable entries separately in saved relative order with a status explaining that service matching is unknown. Do not hide unresolved IDs as confirmed nonmatches.
5. **Vehicle row:** existing vertical VehicleItem, existing real nullable field behavior and image fallback, details route `/vehicle/<id>` on card press. Provide a separate sibling remove button with label identifying vehicle when available; no nested Pressable, no accidental details navigation. No new location permission dependency: use null userCoords when none is already available; never fabricate distance. Show busy/disabled remove state until persistence finishes.
6. **Resolution/error states:** on first resolution, show loading placeholders for unresolved pending entries. Failed detail requests become removable unavailable entries identifying the saved ID safely, generic existing sanitized error text and Retry. Show successful rows alongside partial-error notice; no false all-empty screen. Retry failed IDs; pull-to-refresh re-resolves saved IDs without hiding available successful data. Retain the last successful row on refresh failure with a stale/error indication. No error type automatically deletes an ID.
7. **Filtered-empty:** when ready resolved rows do not match selected service, display a distinct no-matching-favorites message and All action; unresolved entries remain visible. Service choices are derived from resolved data; if selected service disappears after removal/refresh, return to All. Filter choice is transient, not another persisted preference.
8. **Storage mutation errors:** retain previously committed membership/list; show retryable error associated with add/remove action. Retry the same intended action, not a blind toggle that can reverse meaning. Do not announce success on a rejected write. Serialize mutations and derive each candidate from the last committed collection, avoiding lost updates. No duplicate additions; removing absent ID is a no-op.
9. **Vehicle Details header:** add exactly one accessible heart alongside existing header actions, preserving Back/Share and the existing detail layout. Selected state reflects shared committed membership. Disable on invalid/loading vehicle, identity/storage not ready or mutation pending; announce Add to Favorites or Remove from Favorites and selected/busy/disabled states. Route-level or existing inline error presentation must expose storage failure and Retry without introducing a redesign. No Home/All Vehicles/card hearts.
10. **Accessibility and refresh:** distinct named card/remove/filter/Retry/Back actions, existing target-size/theme conventions, selected filters and heart state announced; no icon-only unlabeled actions. Keep established language conventions and logical spacing. Pull-to-refresh may also retry hydration if storage is not ready; no API data may cross account/session generations.

### 11.5 Data and persistence contract

Ordered unique positive safe integer Vehicle IDs only. Reads use existing `getVehicleById`; no Backend mutation/ownership/idempotency contract is added. Resolve with at most **3 concurrent detail requests**, an implementation tuning value, not a collection limit. Maintain an in-flight set keyed by ID within the active session; repeated Retry/refresh coalesces rather than overlaps the same lookup. Obsolete in-flight requests retain their concurrency slot until settled; stale results cannot publish, including after remove/re-add. Invalidations schedule a fresh active lookup as needed after old work settles. Invalidate after removal, unmount or session/identity change; never resurrect removed rows.

Hydration must finish before membership mutation or displaying empty. Per-account writes are serialized; visible membership commits only after successful persistence. Retain saved data across logout; clear session memory without deleting keys. Write retry cannot overwrite unread data. No automatic Legacy migration, no fallback to fleet pages, no auto-pruning offline/500/unresolved records. Existing public API and authentication/error handling remain unchanged.

### 11.6 Exact implementation sequence and expected files

| Task | Authorized functional contents for later implementation | Current status |
| --- | --- | --- |
| B6.3 Local State & Persistence | One Context/storage module, validated account identity, hydration, mutation serialization, retry errors, stale-session isolation | Pending; BLOCKED by D2-STORAGE-01, no implementation authorization here |
| B6.4 Favorites Screen & Data | /favorites, bounded resolver, saved order, vertical cards/sibling remove, real filters, all specified states, refresh/Retry | Pending |
| B6.5 Navigation & Heart Wiring | One Profile entry, one Vehicle Details header heart, protected shared provider placement, existing back behavior | Pending |
| B6.6 Validation & Acceptance | Scoped authorized controlled checks and separately authorized runtime/owner acceptance | Pending |
| B6.7 Git Closure | Review explicit approved paths, stage/commit/push only on explicit authorization | Pending; no Git actions authorized now |

Expected files: new `YamakExpoNew/src/favorites/favorites-context.tsx`, `favorites-storage.ts`, `index.ts`; `src/hooks/use-favorite-vehicles.ts`; `src/app/(app)/favorites.tsx`. Existing `src/app/(app)/_layout.tsx` for a shared provider around gated content (wire initially in B6.3 only as needed for that module); `src/app/(app)/(drawer)/(tabs)/profile.tsx` for Favorites entry; `src/app/(app)/vehicle/[id].tsx` for header heart. Optional small Favorites-only row component if needed for separate unavailable/remove actions; avoid general component refactoring. If approved, package.json and the existing lockfile change solely for the selected storage dependency. No auth module change is planned. Reuse VehicleItem, skeleton, ApiErrorRow, MapServiceChips, APIs and theme without compulsory edits; do not alter Drawer/tabs/Home/All Vehicles/reference files. Canonical docs record each meaningful phase.

### 11.7 Acceptance criteria additions and readiness

All section 8 scenarios remain future **Not Run** checks, refined as follows:

- Validated `user.id` keys isolate accounts A/B; missing/invalid ID never reads a shared key. Profile name/email edits do not change namespace. Logout/login same account retains saved IDs; another account never sees them, even one render or delayed completion.
- Old queued writes do not start after invalidation; already-issued A write never targets B; same-account relogin waits for that key's prior write before hydration. Remove/re-add while lookup is pending does not publish an obsolete response. Reads/writes/API cleanup obey generation guards.
- Read failure/corrupt JSON does not overwrite raw storage. Deduplication is stable; no mutation before readiness, no silent ID truncation and no invented count cap. Large collection/storage quota/write rejection is visible and preserves last committed membership; eventual storage choice must be checked against real supported platforms.
- Duplicate concurrent actions cannot lose changes; rejected add/remove keeps old visible state and Retry repeats intent. Confirm persistence across relaunch, not just in-memory state.
- Maximum three lookup workers and one active lookup per ID, including refresh/retry overlap; no requests for empty/invalid IDs and no fleet crawl. Partial successes stay visible, unresolved rows remain removable, offline vehicles remain saved.
- Profile-only entry and Details-only heart; no fourth tab or Drawer/Home/All Vehicles changes. Back fallback is /profile, Browse Map is /map, cards open existing details and remove never navigates. Final visual-reference approval remains separate from these functional requirements.

No tests, builds, runtime, DB access, dependency installation or application source changes performed for B6.2. Documentation validation is diff/source review only. No Backend tests required while Backend is unchanged. Permanent environment reuse and all deferred B5.8/B5.9 runtime work remain unchanged.

**Current state / next step:** B6.2 approved functional scope documented; material storage selection D2-STORAGE-01 remains open. Request only approval of AsyncStorage for nonsecret account-scoped IDs (or an alternative persistence requirement), then B6.3 can be separately authorized. Do not reapprove the closed behavior decisions. Do not implement or install dependencies under B6.2.

## 12. B6.3 — Local State & Persistence (2026-12-12)

**IMPLEMENTED / SOURCE REVIEW COMPLETE; runtime acceptance NOT RUN.** Owner accepted B6.2 D1-D6 and approved AsyncStorage for nonsecret account-scoped IDs. D2-STORAGE-01 is closed. This section supersedes earlier storage blockers/proposed key formats; B6.1/B6.2 history is preserved. B6.4 has not started.

### 12.1 Dependency installation and preservation

Installed `@react-native-async-storage/async-storage` **2.2.0**, the version selected by the installed Expo57 compatibility map (`node_modules/expo/bundledNativeModules.json:7`) and recommended by the [SDK57 AsyncStorage documentation](https://docs.expo.dev/versions/v57.0.0/sdk/async-storage.md). Installed package peer range `^0.0.0-0 || >=0.65 <1.0` includes the project's React Native0.86.3. Compatibility selection/source inspection is not native runtime acceptance.

Standard `npx expo install @react-native-async-storage/async-storage` failed because the Node shim has no active version. Reused existing Node22.22.3 without activation/global changes:

```powershell
$env:Path = 'C:\Users\AAlYassin\AppData\Roaming\nvm\v22.22.3;' + $env:Path
$env:EXPO_OFFLINE = '1'
& 'C:\Users\AAlYassin\AppData\Roaming\nvm\v22.22.3\node.exe' node_modules/expo/bin/cli install @react-native-async-storage/async-storage --npm
```

Process-local EXPO_OFFLINE uses the installed SDK mapping and skips Expo metadata network checks; npm still downloads the selected package. Initial sandbox registry access failed EACCES; same authorized install succeeded with network escalation, exit0. No Metro/Expo app startup, native build or additional direct dependency installation. npm reported added3/removed234 local packages and21 audit findings (11 moderate/8 high/2 critical). No audit command/fix was run. The local pruning is recorded separately from the tracked dependency diff; no clean security audit or preservation of every prior extraneous node_modules package is claimed.

Reviewed package/lock diff: exactly one new direct dependency; three added lock entries only: AsyncStorage2.2.0, required merge-options3.0.4 and its is-plain-obj2.1.0. Existing lock package entries unchanged, no entries removed. Existing Expo~57.0.25, React19.2.3 and React Native0.86.3 declarations preserved. SecureStore/auth, Backend, reference files and unrelated application source unchanged. Existing dirty B6.1/B6.2 canonical documentation additions retained.

Installed API inspected: default AsyncStorage export; Promise-based multiGet/setItem; native errors reject, web errors reject. Important installed2.2.0 native getItem behavior (`src/AsyncStorage.native.ts:59-74`) maps stored empty strings to null. Favorites deliberately uses one-key `multiGet` to retain the difference between a missing key and an empty corrupt JSON string; it validates the returned account key/value shape. Native multiGet missing-key null behavior and web source were inspected. No dependency patch is made. AsyncStorage remains unencrypted and finite-capacity; quota/native/module-availability errors require later validation. No collection cap, native capacity configuration or claim of unlimited storage is introduced.

### 12.2 Implemented files and architecture

Application/dependency changes:
- `YamakExpoNew/package.json`
- `YamakExpoNew/package-lock.json`
- `YamakExpoNew/src/favorites/favorites-storage.ts`
- `YamakExpoNew/src/favorites/favorites-context.tsx`
- `YamakExpoNew/src/favorites/index.ts`
- `YamakExpoNew/src/app/(app)/_layout.tsx`

Documentation changes: this root plan, `../PROJECT_CONTEXT.md`, `../PROJECT_PLAN.md`.

One shared FavoritesContext, barrel exports, dedicated AsyncStorage module. FavoritesProvider wraps the existing protected Slot inside UserLocationProvider after existing authentication/onboarding decisions. No auth gate/contract/SecureStore behavior changed. No Favorites screen, resolver, navigation entry, heart, card control, Backend feature, migration or cloud sync implemented.

### 12.3 Authoritative storage contract

Exact key: **`yamak:favorites:v1:${userId}`**, where userId is validated `useAuth().user.id` (positive safe integer). Token presence/authenticated status is required, but token and email never enter storage keys or values. Payload is only an ordered JSON array of unique positive safe integer Vehicle IDs, for example `[12,25,80]`.

Missing key hydrates to an empty ready list. JSON parsing, array shape and every ID are validated; duplicates are deduplicated with first-occurrence order preserved. Empty strings, malformed JSON, non-arrays or arrays containing invalid IDs fail hydration; raw data is left untouched and readiness remains false. This fail-closed behavior supersedes the optional partial invalid-ID recovery discussed in section11.4. Hydration never writes a repair. No migration from Legacy or earlier proposed key is performed, and no AsyncStorage.clear/delete operation exists.

### 12.4 Context interface and error behavior

`FavoritesProvider`, `useFavorites` and `FavoritesContextValue` are exported from `src/favorites/index.ts`.

```typescript
favoriteIds: readonly number[]
isReady: boolean
isLoading: boolean
isMutationPending: boolean
storageError: Error | null
isFavorite(vehicleId: number): boolean
addFavorite(vehicleId: number): Promise<void>
removeFavorite(vehicleId: number): Promise<void>
toggleFavorite(vehicleId: number): Promise<void>
retryHydration(): void
```

No mutation before valid-account hydration. Invalid incoming vehicle IDs reject without storage writes. Add existing/remove absent are no-ops; add appends and remove preserves remaining order. Rapid actions are queued and derive from the latest committed IDs. Membership/snapshot changes publish only after successful setItem completion. Pending covers all queued/current mutations, not just the last call. Load failures expose a safe error and Retry; invalid identity exposes an account error without namespace access. Mutation failure keeps prior committed membership, exposes storageError and rejects that action's Promise. Consumers in later phases must handle rejection and retry the same explicit add/remove intent, not blindly toggle after a failed toggle. retryHydration only retries an unready collection and coalesces concurrent hydration attempts; it cannot overwrite a ready collection.

### 12.5 Session and write-safety rules

- Snapshot is associated with a memoized current session (validated AppUser ID plus in-memory auth token generation marker). When identity/token changes, old IDs/readiness/errors are masked in that render, before effect cleanup. Token is never persisted by Favorites or used as storage identity. Profile edits with unchanged id/token do not reset the session.
- A layout-effect lifecycle object invalidates old callbacks on account/session changes and unmount, including effect replay. Hydration/mutation callbacks verify the captured lifecycle before starting and before publishing. Previously captured callbacks cannot mutate a different active session.
- Per-session mutation queue prevents lost updates during rapid operations. Old queued actions are skipped after invalidation.
- Module-level per-account storage queue survives provider remounts and orders reads and writes. New same-account hydration waits for any already-issued write from the previous session. Reads recheck lifecycle before touching storage; queued writes recheck immediately before setItem.
- Already-issued native writes cannot be cancelled: they retain their captured original account key, may finish there, and never publish into a new session. Same-account hydration queues behind them, so that late completion cannot overwrite a newer session's subsequent mutation. Old not-yet-started actions cannot write later.
- Logout unmounts protected content and clears visible memory; Favorites keys are retained for subsequent same-account login. Existing AuthProvider publishes logout only after its own clearSession succeeds; that auth behavior is unchanged. Favorites isolation follows the published auth transition and never displays prior-account data in the new session.

These are source-reviewed mechanisms, not runtime-proven race guarantees. Queue ordering covers this single shared provider/JS process, not unsupported concurrent external writers.

### 12.6 Static validation and required acceptance

**Passed:** focused source review, installed API/peer/SDK mapping inspection, package+lock preservation comparison, `git diff --check`. No existing locked dependency record was changed or removed. Backend working tree remains unchanged. New files also require explicit whitespace review because they are untracked; no staging is authorized.

**Not Run (owner restriction):** tests, TypeScript/lint tools, builds, application execution, native module linking/availability, Android/Expo startup, API/DB probes or runtime storage operations. Do not interpret installation/source review as scenario acceptance. Prior tooling failures and B5.8/B5.9 deferred acceptance remain unchanged.

All following acceptance scenarios remain **Not Run**, to be exercised under B6.6 or separate authorization:

| Scenario | Required result |
| --- | --- |
| Relaunch/same-account login | Ordered saved IDs rehydrate; no false empty before readiness |
| Duplicates | Stored duplicates normalize in memory without automatic write; repeated add produces one ID |
| Invalid IDs | Zero/negative/fractional/NaN/infinite/unsafe/string IDs rejected; invalid stored element blocks hydration |
| Corruption | Empty string/malformed JSON/non-array produces retryable load error; no overwrite |
| Read/write failure | Unread data untouched; failed write keeps prior visible IDs; retry works and pending clears |
| Rapid mutations | Sequential add/remove/toggle derives from committed predecessor, no lost update or duplicate |
| Account switch | No prior IDs for even a render; old read/write completion cannot publish into new account |
| Logout/relogin | Keys retained; old queued actions skipped; new same-account hydration waits for started write |
| Pending-write races | Delay successful/failing old write across remount; latest session sees ordered durable result and cannot be overwritten by late old work |
| Invalid restored identity | Email-only malformed session never selects a shared key; storage/mutations blocked |
| Capacity/native availability | Platform quota/unavailable module handled accurately; no truncation/cap; actual linking checked later |

### 12.7 Current state and next step

B6.3 foundation implemented with source/diff review only. Storage decision resolved; runtime validation remains pending. Ready for separately authorized **B6.4 — Favorites Screen & Data** using this Context and existing getVehicleById; no screen/resolver started. B6.5 Navigation & Heart Wiring, B6.6 Validation & Acceptance and B6.7 Git Closure remain pending. No Backend tests required while Backend is unchanged; retain permanent guarded environment policy without repeated environment acceptance. Notion B6.3 https://app.notion.com/p/434504cf860e814ab844c19d51cf6819 is managed by ChatGPT; no Notion updates performed. STOP after B6.3 report.

## 13. B6.4 — Favorites Screen & Data (2026-12-13)

**IMPLEMENTED / SOURCE REVIEW COMPLETE; runtime acceptance NOT RUN.** B6.3 persistence architecture is reused without modification. B6.5 Profile entry/Details heart wiring has not started. This section is the current implementation handoff; earlier evidence remains historical.

### 13.1 Exact task changes

- New `YamakExpoNew/src/hooks/use-favorite-vehicles.ts`.
- New `YamakExpoNew/src/app/(app)/favorites.tsx`.
- Updated this root plan, `../PROJECT_CONTEXT.md`, and `../PROJECT_PLAN.md`.

No other file changed for B6.4. Existing dirty B6.3 source/dependency files and B6.1-B6.3 documentation were preserved. The new route is a file-based direct child of `(app)`, outside Drawer/tabs; existing root Stack and protected Slot discover it without explicit navigator registration. No Profile entry, Details heart, Home/All Vehicles control or Drawer change added.

### 13.2 Resolver interface and API compatibility

`useFavoriteVehicles()` consumes the accepted FavoritesContext and current authenticated AppUser identity/token generation. It exposes:

```typescript
entries: { id: number; vehicle: Vehicle | null; isLoading: boolean; error: Error | null }[]
isLoading: boolean
isRefreshing: boolean
refresh(): void
retry(vehicleId?: number): void
```

`retry(id)` retries that failed row; omitted id retries failed rows only. Loading rows do not schedule duplicate retries. `refresh` supersedes the current request generation and resolves all currently saved IDs while retaining known successful records. Entries are projected in saved-ID order, never response-completion order. API calls occur only for validated positive safe integer IDs after storage readiness and valid authenticated identity. Empty IDs perform no lookup. Hook does not modify storage or fetch fleet/service-list pages.

Existing API source: `src/api/vehicles.ts:245-254` defines envelope/getVehicleById; Backend Dashboard VehicleController.php:54-79 confirms numeric id, matching string _id, service list, nullable branch/iconMap and numeric geoLocation. Response validation requires an object, success=true, string message, errors=null, matching numeric id/string _id, plus the card/filter fields: valid service IDs/names/logo, nullable branch or branch name, icon and coordinates. It validates consumed fields rather than adding a new schema library or pretending to validate every unused Vehicle property. Invalid/null/mismatched responses become safe unavailable errors. Existing sanitized ApiError instances retain their message; unexpected errors use generic text. No 404/500/network/offline result removes saved IDs. No request was executed during this task.

### 13.3 Bounded requests and lifecycle safety

The hook-local module owns a small private queue with three shared request slots and an in-flight ID set. This keeps the bound across refreshes and screen remounts while old uncancelled requests settle. Same-ID lookups cannot overlap, including across obsolete generations; other eligible IDs can use available slots. No additional dependency or general service layer was introduced.

Each job captures the active resolver lifecycle and generation. ID/readiness/authenticated-account/token changes establish a new cycle; layout cleanup invalidates previous jobs. Refresh increments generation. Removed/obsolete queued jobs are discarded before starting requests; started requests retain their slot but cannot publish stale results. Latest same-ID jobs wait for old work to settle. Unmount invalidates callbacks and pending jobs. Render-time projection hides prior-account data and removed IDs before cleanup; same-account remaining saved IDs can retain their previous successful record while the next cycle resolves. Removal then re-addition cannot accept an obsolete response.

Errors retain any previously successful Vehicle and expose refresh failure with stale-data text. First-time unresolved rows remain explicit/removable/retryable. Refresh state clears after the current generation settles. These mechanisms were source-reviewed only, not race-tested. Existing HTTP transport/timeouts remain unchanged; an outstanding request holds its slot until its Promise settles. No cross-device or external storage-writer guarantee is added.

### 13.4 Screen and service-filter behavior

The screen uses existing YAMAK theme tokens, safe area/back icon, vertical VehicleItem, ApiErrorRow and MapServiceChips. `userCoords=null` avoids requesting location or fabricating distance. Header Back follows router.back when available, otherwise /profile. Successful card presses open existing `/vehicle/[id]` using numeric Vehicle.id. Browse Map opens /map. No marketplace price, invented provider/location or placeholder business record is rendered; unresolved rows identify the actual saved vehicle ID.

Filters are a horizontal All action plus existing MapServiceChips, with a first-seen unique service-ID map derived from resolved saved vehicles in saved order. Existing bilingual service naming and selected states are reused. MapServiceChips itself is unchanged. Removing/refreshing away the selected service resets selection to All. No-match state is distinct from ready-empty. Unresolved entries remain visible under selected service and explicitly state that service matching is unknown; they are never treated as confirmed mismatches. A failed refresh retains the last successful service/card data.

| State | Implemented presentation |
| --- | --- |
| Storage hydration | Loading indicator/text, no premature empty collection |
| Storage read/identity error | Existing safe error and hydration Retry, no enabled removal |
| Ready-empty | No favorites yet and Browse Map |
| First vehicle lookup | Explicit saved-ID loading entries/indicators |
| Populated | Vertical real VehicleItem cards in saved order |
| Partial lookup failure | Summary Retry, successful cards, failed unavailable entries/per-row Retry |
| All lookups failed | Distinct all-failed summary; IDs remain saved/removable/retryable |
| Filtered-empty | No-matching-service message and Show all action; unresolved entries still shown |
| Refresh | Pull-to-refresh/refresh text; successful cards remain visible |
| Storage mutation failure | Card/membership retained, safe error and Retry removing that exact vehicle |

Removal calls existing removeFavorite and never performs optimistic membership edits. Context readiness/global pending plus a screen-local pending guard prevent repeated taps. Card and remove actions are siblings; removal cannot bubble into card navigation. Failure retains the row and retries explicit removal intent. Local removal error/pending state is session-tagged, with lifecycle checks preventing an old completion from replacing a new session's state. Existing Context storage error remains visible if a failed action outlives screen-local state.

Accessibility source includes named Back/card/remove/Retry/All/service actions, button roles, selected/busy/disabled states, 44px minimum screen-owned action targets, loading labels, alert error text and refresh live-region text. Existing component accessibility is reused unchanged. VoiceOver/TalkBack, target sizes on-device, RTL, small-screen layout, clipping, visual-reference approval and actual navigation remain NOT VERIFIED.

### 13.5 Validation, preservation evidence and remaining scenarios

**Passed — source review only:** existing API/resource compatibility; saved-order projection; three-slot scheduling; duplicate ID blocking; lifecycle/generation guards; partial/stale-data retention; removal intent/persistence sequencing; filter uniqueness/unknown membership; hydration/empty separation; accessibility declarations. `git diff --check` passed; explicit new-file whitespace review found no trailing whitespace. Existing file-based route conventions and installed React Native FlatList declarations were inspected locally. No HTTP documentation fetch was performed under this task's no-HTTP restriction.

Before/after SHA256 matches for all13 inspected preservation targets: package.json/lockfile, authenticated layout, Profile, Vehicle Details, My Cars, all three Favorites foundation files and all four auth module files. Backend and Legacy working trees remain unchanged. No new dependencies, no environment/reference changes or fixes for unrelated tooling findings.

**Not Run:** tests, lint/typecheck, builds, Android/Expo startup, native AsyncStorage availability/linking, HTTP requests, DB operations and runtime/visual acceptance. B6.3 npm pruning234/audit21 findings remain historical and untouched; no audit fixes performed. Native module availability limitation, existing TypeScript/ESLint findings, B5.8 eight blocked cases, B5.9 Android EU-01-EU-13 Not Run and independent ENV-04.5-B blocker remain unchanged. No repeated permanent environment acceptance.

Future authorized acceptance scenarios (all Not Run):
- Hydrate empty/nonempty and read-corrupt/failure without an empty flash; retry safely.
- Out-of-order detail completions preserve saved order; mismatched id/_id, null data, invalid envelopes/services fail safely.
- More than three saved IDs, repeated Retry/refresh, unmount/remount and delayed same-ID requests maintain the bound and do not overlap duplicate lookups.
- Remove during lookup, remove/re-add, changed saved IDs, account/token switch, logout and newer refresh cannot resurrect stale rows or expose another account's data.
- Mixed/all lookup failures, 404/500/network errors and offline records retain IDs; failed refresh retains prior cards/services with error/Retry.
- Real duplicate service IDs yield one chip; no-match is distinct from ready-empty; unknown service entries remain visible; vanished selected service returns All.
- Removal rejection retains card and retries the same ID; rapid presses remain guarded; remove does not trigger details navigation.
- Back fallback /profile, card route /vehicle/id, Browse Map /map, pull-to-refresh, accessible states/labels, RTL and small-screen visual checks.

### 13.6 Current state and next step

B6.4 screen/resolver source complete with source/diff review only. Ready for separately authorized **B6.5 — Navigation & Heart Wiring**. No B6.5 work started. B6.6 runtime/validation acceptance and B6.7 Git closure remain pending. Notion https://app.notion.com/p/434504cf860e81f68995d1cb66b61073 is managed by ChatGPT; no Notion update performed. STOP after B6.4 report; no staging/commit/push.

## 14. B6.5 — Favorites Navigation & Heart Wiring (2026-12-13)

**IMPLEMENTED / SOURCE REVIEW COMPLETE; runtime acceptance NOT RUN.** B6.3/B6.4 are owner-accepted at source level. Their Context/storage/resolver/screen architecture is unchanged. No B6.6 runtime/validation execution or B6.7 Git closure started. This section is the current handoff; previous evidence/limitations remain preserved.

### 14.1 Exact task files

- `YamakExpoNew/src/app/(app)/(drawer)/(tabs)/profile.tsx`
- `YamakExpoNew/src/app/(app)/vehicle/[id].tsx`
- `B6_FAVORITES_PROJECT_PLAN.md`
- `../PROJECT_CONTEXT.md`
- `../PROJECT_PLAN.md`

Profile adds one optional icon slot to its existing menu item and one Favorites row (`menu-favorites`), preserving the previous rows/actions. It uses installed expo-symbols (already used in authentication screens), theme color and existing row/button accessibility. Favorites navigates to authenticated /favorites, using the existing temporary typed-route cast convention until generated routes are refreshed under later authorization. No app startup/generation performed. Existing file-based routing/authentication/onboarding protection remains unchanged.

### 14.2 Vehicle Details heart and interaction

Header gains exactly one separate Favorites Pressable between title and existing Share target. Installed SymbolView names use iOS heart/heart.fill and Android/web favorite_border/favorite, checked against local symbol declarations/data. Theme colors indicate state; no dependency or icon infrastructure changes. Existing Back and Share handlers/targets are preserved. Header title remains one line to accommodate the added action. The heart has a44x44 target; logical trailing spacing separates it from Share. No Details content/request-flow redesign, Home/All Vehicles/Map heart, Drawer change or fourth tab.

Current provider identity must match both numeric route ID and returned Vehicle.id, with matching string _id; route ID must be a positive safe integer before Favorites actions. Old detail-hook data for a different route cannot enable the heart. Loading/error conditions and unready Favorites storage disable actions. Selection is derived directly from shared Context membership; known membership remains visible during a same-vehicle refresh while the action is disabled.

Initial user press calls the existing toggleFavorite. Context alone updates membership after successful persistence; Details maintains only operation/error/desired-intent metadata, not a second Favorites list or optimistic selected state. Failure leaves confirmed membership untouched and shows an inline error with explicit Retry. Retry captures the failed desired membership and calls existing idempotent addFavorite/removeFavorite, rather than blindly repeating toggle. This remains correct if another surface changes membership before retry. No automatic mutation retry, direct AsyncStorage access or Favorites Backend write.

Storage hydration failure exposes the existing safe Context error and explicit hydration Retry while the heart remains disabled. Pending/loading conditions disable Retry as appropriate. Mutation rejection is handled locally; no raw storage error details or misleading success toast is introduced.

### 14.3 Pending, session and route safety

Context global isMutationPending plus a synchronous screen-local operation.pending guard prevents rapid taps before React rerenders. Local pending feedback drives busy/disabled state. A scope ties local feedback to route ID, AppUser ID and in-memory token generation. Layout cleanup retires old operations on scope changes/unmount, while useFocusEffect retires on blur and establishes a fresh operation on focus. Delayed callbacks verify captured active operation identity before updating local error/pending feedback. New scope renders mask previous local feedback immediately.

The existing Context remains responsible for account storage isolation/serialization. Retired-session queued writes are skipped; already-started writes can finish under their captured original account key, without publishing into another session. A valid user action accepted before route departure may finish persistence for that original vehicle/account; route retirement prevents local UI updates, not an invented rollback of accepted storage work. Returning to Details reads current committed membership from Context. No second provider/queue was introduced. Existing service-request operation/focus/handoff handlers are unchanged.

Source consistency chain: authenticated layout has one FavoritesProvider -> Details uses its membership/toggle/add/remove -> Favorites screen uses the same Context IDs/remove -> confirmed removal rerenders Details heart when focused/returned. Provider render masking and guarded account lifecycle prevent old-account membership display. No runtime synchronization pass is claimed.

### 14.4 Accessibility and source preservation

Heart declares button role, Add to Favorites/Remove from Favorites label, selected/disabled/busy states. Back, Share and heart are independent siblings; the new heart and Retry have at least44px touch targets. Error text declares alert role. Profile uses existing Favorites row label/button conventions and heart icon. VoiceOver/TalkBack, small-screen/header layout, RTL, platform icon rendering and actual navigation remain NOT VERIFIED.

Source review covered Profile entry uniqueness/route, current identity/loading checks, shared committed membership, no optimistic state, tap/pending guard, explicit intent-safe retry, retired-scope/focus guards, Back/Share preservation and accessibility declarations. Whitespace/git diff checks passed. Installed API/type/symbol references were inspected locally; no HTTP requests were made.

Before/after SHA256 matched all13 preservation targets: package/lockfile, authenticated layout, Favorites screen/resolver, My Cars, three Favorites foundation files and four auth files. Backend/Legacy working trees unchanged. Existing B6.1-B6.4 dirty documentation/source was preserved. No dependency, auth, storage, environment, reference-file or unrelated tooling changes.

### 14.5 Remaining acceptance and current state

All future acceptance cases are **Not Run**:
- Exactly one Profile Favorites entry opens /favorites under the existing auth/onboarding gates; all prior Profile actions remain usable.
- Valid current provider shows correct committed heart; invalid/mismatched/unsafe/loading/error identity and unready storage cannot mutate.
- Add/remove succeeds only after persistence; failed write keeps prior selection and explicit Retry repeats original intent without automatically executing.
- Rapid presses and shared pending mutation cannot enqueue duplicate screen actions; account/token/route/blur/unmount changes suppress old local feedback.
- Add in Details appears in Favorites; remove there updates shared membership; return/back/refresh shows the confirmed heart, with no cross-account exposure.
- Storage hydration failure Retry, failure after navigation and changed membership before retry behave correctly.
- Back/Share remain intact; small-screen/RTL layout, platform outline/filled icons and accessible selected/busy/disabled/button/error announcements are reviewed on device.

No tests, lint, typecheck, builds, HTTP/DB operations, startup, native availability probe, environment acceptance or Git mutation performed. Preserve B6.3 native AsyncStorage availability limitation, npm pruning234/audit21, baseline TypeScript/ESLint findings and deferred B5.8/B5.9/ENV-04.5-B runtime work. No runtime PASS, final visual-reference approval or Git closure is implied.

Current state: B6.5 source wiring complete; ready for separately authorized **B6.6 — Validation & Acceptance**. Do not execute B6.6/UAT/Git closure automatically. Notion https://app.notion.com/p/435504cf860e811782aae1d15998a479 is managed by ChatGPT; no update performed here. STOP after reporting.

## 15. B6.6-A — Integrated static validation (2026-12-13)

**COMPLETED WITH DOCUMENTED LIMITATIONS.** Full report/42-row criterion coverage plus ten screen states: [B6_STATIC_VALIDATION_REPORT.md](../reports/B6_STATIC_VALIDATION_REPORT.md). Integrated source review found no confirmed B6-specific defect. No application/dependency correction performed. Source mechanisms pass static review; runtime behavior is NOT RUN/NOT VERIFIED, not PASS.

Installed TypeScript6.0.3 executed once via existing Node22.22.3: `node_modules/typescript/bin/tsc --noEmit --pretty false --incremental false`. Actual compiler exit2, only established `src/components/app-tabs.web.tsx(27,38)` /explore TS2322; no B6-specific diagnostic. Baseline file unchanged against HEAD. Focused ESLint BLOCKED/not executed (exit N/A): no valid existing configuration and no installed node_modules/eslint/bin/eslint.js after prior pruning. No config/install/reinstall/fix. git diff --check exit0; explicit untracked/new source whitespace scan found no trailing whitespace.

Reviewed account key/ID validation/corruption/readiness, module per-account write/read queue, provider-remount same-account hydration barrier, committed-only membership, session masks and stale callbacks; resolver three-slot registry/identity envelope/order/refresh/retry/retained failures; ten screen states/real filters/unknown membership/explicit removal/one Profile entry/Details-only heart/intent Retry/Back/Share/accessibility source. No Backend Favorites writes or unauthorized placement/provider/queue. Inspection does not establish device race correctness, native AsyncStorage availability, capacity/durability, route/platform icons, accessibility/RTL/visual approval.

AsyncStorage2.2.0/Expo57.0.25/React Native0.86.3 remain installed. Direct dependency/lock changes remain one approved AsyncStorage dependency plus required merge-options/is-plain-obj; existing locked entries unchanged. Historical npm pruning234/audit21 retained, no new audit or fix. Source-preservation hashes and exact command/output evidence in the report. Authentication/SecureStore unchanged against HEAD; Backend/Legacy clean. Only report plus three canonical docs changed in this validation task; dirty B6 source remains preserved/unstaged.

Current state: ready for separately authorized B6.7 source-checkpoint Git closure **with documented baseline/tooling limitations**, not clean project-wide static acceptance or final runtime closure. B6.6-B Android/runtime remains deferred/NOT RUN. Existing B5.8/B5.9/ENV-04.5-B limitations/history unchanged. No HTTP/DB, tests/builds, startup, environment acceptance or Git mutations. Notion https://app.notion.com/p/435504cf860e8143979bee8b186f09c0 managed by ChatGPT; no update performed. STOP; no corrections/UAT/Git closure automatically.
