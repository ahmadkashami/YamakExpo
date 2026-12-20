## Accepted cleanup checkpoint (2026-12-20)

Cleanup/consolidation is owner-accepted with documented limitations. Selective local cleanup/documentation commits are authorized; existing application changes must stay uncommitted. No push/merge/reset, database access, automated testing, new tools/scripts/environments, deployment or EAS build. STOP after the checkpoint for owner review; do not resume B7.6e. See `docs/PROJECT_PLAN.md`.

## Yamak owner instructions (2026-12-20)

Read `docs/PROJECT_CONTEXT.md` and relevant sections of `docs/PROJECT_PLAN.md` before work. Follow the permanent manual testing policy in the canonical plan. Owner manual testing is the default; never generate or execute automated tests without an explicit owner request. Reuse the existing integration environment, synthetic accounts and data; never recreate/repopulate them.

No database access: no connections, queries, SQL, migrations, seeders, restores/resets, configuration/credential changes or commands that indirectly access databases. Preserve database guards, migrations, seeders, configuration and integration startup tools. Do not add replacement testing/safety systems, environments, tools or scripts. Run only database-free lightweight checks. Stop any database-dependent operation and report it.

Provide feature manual checks with prerequisites, existing account, steps and expected results. Record actual owner results and evidence; do not claim runtime verification from source/build checks. Preserve all unrelated dirty files and all B7.6e/B7.6f work. No commit/push/merge/deployment/EAS build. STOP after cleanup verification; do not resume B7.6e until owner acceptance. Notion is ChatGPT-managed.

This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
