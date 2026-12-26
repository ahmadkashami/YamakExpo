# Welcome to your Expo app 👋

## Project documentation and manual validation

Use [docs/PROJECT_PLAN.md](docs/PROJECT_PLAN.md) as the authoritative plan and [docs/PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md) for verified context. Manual testing is owner-executed using the existing permanent environment/accounts/data. Automated tests are removed from the default workflow. Agents must not access databases or run database-dependent commands. Historical reports retain their original results.


This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

For local integration startup, use the guarded command in [Local Development & Integration Testing — Android Emulator](#local-development--integration-testing--android-emulator).

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Local Development & Integration Testing — Android Emulator

### Reuse the permanent environment

Reuse the local integration environment across development phases, including the existing synthetic accounts and data. Before preparing anything, check whether the Backend, Metro, emulator, approved database configuration and ADB Reverse mappings are already available. Do not restart working services, recreate the integration database, rebuild the Android app, reinstall dependencies, change environment configuration or repeat successful preparation. Recover only the component that is missing or not working. The generic setup/reset instructions elsewhere in this README are not integration recovery steps.

The commands below are owner-run preparation and verification steps, not permission for agents to start services or access databases. No production data, migrations, seeders or database resets are involved.

### Backend startup and database verification

Before starting the Backend or performing tests, privately inspect the existing `yamak-backend/.env` and `config/database.php`. The verified local configuration is:

```ini
APP_ENV=local
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=yamak_integration_test
```

Confirm that these values still identify the approved existing integration server/database. Check the service's launch environment for overrides (`DB_CONNECTION`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DATABASE_URL`, `APP_ENV`, `APP_CONFIG_CACHE`) without printing credentials or connection URLs. `config/database.php` also accepts `DATABASE_URL`; `.env` alone does not prove the effective destination.

Check whether `bootstrap/cache/config.php` (or an overridden config-cache path) exists. If present, the owner must privately verify that the effective cached default connection, host, port, database and any URL resolve to the same approved integration destination. Do not dump the cache, clear/rebuild it or modify configuration as a verification shortcut. The default cache file was absent during this documentation review; that is not a guarantee for later sessions.

For an already-running Backend, confirm its working directory and launch configuration match this checkout and the approved values. A current `.env` file does not prove what an older process loaded. If effective configuration cannot be established, stop before API requests or tests and ask the owner to resolve it. These are configuration checks, not proof of an actual connected database identity; this guide does not authorize database queries or production access.

Only when the Backend is missing and configuration is confirmed:

```powershell
cd D:\AALYASSIN\Projects\work\YamakProject\yamak-backend
php artisan serve --host=127.0.0.1 --port=8000
```

Port **8000** serves the Laravel Backend. Reuse a confirmed working instance instead of starting a second one.

### Android emulator connection

```powershell
adb devices
adb reverse --list
```

The intended emulator must appear with state `device`. Reuse existing mappings. Add only missing mappings from the following commands:

```powershell
adb reverse tcp:8000 tcp:8000
adb reverse tcp:8081 tcp:8081
adb reverse --list
```

Port **8081** serves the Expo Metro Bundler. ADB Reverse forwards emulator-side connections to host services, allowing the emulator to use `127.0.0.1:8000` for Laravel and `127.0.0.1:8081` for Metro. Both mappings must be present. If multiple devices are connected, use `adb -s <emulator-serial> reverse ...` for each reverse command, including `--list`, to target the intended emulator.

### Integration API configuration and Metro startup

The existing `YamakExpoNew/.env.integration` contains:

```ini
EXPO_PUBLIC_APP_ENV=integration
EXPO_PUBLIC_API_URL=http://127.0.0.1:8000/api/mobile/v1/
```

From the mobile project directory, the existing file-only configuration check is:

```powershell
cd D:\AALYASSIN\Projects\work\YamakProject\YamakExpoNew
npm run env:check -- --env=integration
```

Expect `safe: true`, `selectedEnvFile: ".env.integration"`, `fileAppEnv: "integration"` and the API URL above. This check also rejects conflicting inherited public environment values; it does not verify bundled app configuration, API connectivity or the Backend database.

If the approved Metro instance is not already running, use the existing package command:

```powershell
npm run start:integration
```

This runs `node ./scripts/start-integration.mjs`. The equivalent direct invocation is a fallback only when the package command cannot be used:

```powershell
node scripts/start-integration.mjs
```

Both paths preserve the same safeguards: require `.env.integration`, validate the integration environment and exact approved local API URL, reject conflicting inherited values and URL credentials/query/fragment, force the approved child-process values, and use only the installed local Expo CLI with no automatic download or production fallback. The launcher explicitly parses the integration file and forwards permitted variables before starting Expo with `NODE_ENV=development`; do not rely on automatic dotenv selection or replace it with an unguarded `npx expo start` for integration work.

The startup report must show `start: "yamak-expo-integration"`, `appEnv: "integration"`, `envFile: ".env.integration"` and `apiBaseUrl: "http://127.0.0.1:8000/api/mobile/v1/"`. Reuse the existing installed Android development app. Do not rebuild it as an environment preparation step.

### Environment verification before manual testing

1. **Emulator:** `adb devices` lists the intended emulator as `device`.
2. **Listeners:** inspect local listening ports in PowerShell:

   ```powershell
   Get-NetTCPConnection -State Listen -LocalPort 8000,8081 |
     Select-Object LocalAddress,LocalPort,OwningProcess
   ```

   Confirm port 8000 belongs to the approved Laravel instance and port 8081 to the approved integration Metro instance using their existing terminal output and process information. A listener alone does not prove service health or configuration. A missing listener requires recovery of only that service.
3. **Forwarding:** `adb reverse --list` shows `tcp:8000 tcp:8000` and `tcp:8081 tcp:8081` for the intended emulator.
4. **Mobile destination:** the file check and existing guarded-launcher report match the approved integration URL. During owner manual testing, confirm the app's existing request diagnostics show that same base URL without sharing tokens or headers. File/launcher checks alone do not prove an older installed bundle's effective URL.
5. **Backend destination:** complete the configuration/override/cache checks above before any API request. If the running service's effective database destination is uncertain, do not test.

These steps document manual verification; no service, emulator, API or database runtime acceptance was performed for this README update.

### Troubleshooting

| Symptom | Targeted recovery |
| --- | --- |
| Network request failed | Check the emulator state, approved API URL, Laravel listener and port 8000 reverse mapping first. Check port 8081 and its mapping if Metro cannot connect. Do not switch to production or rebuild the app to bypass a connection problem. |
| ADB device not found | Confirm the existing emulator is running and finish its boot/unlock. Run `adb devices` again; if several devices exist, target the intended serial with `-s`. Recover only the unavailable emulator/connection. |
| Port 8000 already in use | Inspect `OwningProcess` and the existing Backend terminal. Reuse the approved Laravel service; do not kill an unidentified process or silently change the approved API port. Ask the owner to resolve an unrelated listener. |
| Port 8081 already in use | Identify the listener and inspect its existing Metro terminal/configuration. Reuse the approved integration instance. Do not accept another port automatically; ask the owner to resolve an unrelated/conflicting instance. |
| Missing ADB Reverse mappings | Add only the missing mapping(s), then confirm with `adb reverse --list` for the intended emulator. |
| Incorrect API URL | Compare the existing integration file, inherited public variables, file-check result and launcher report. Stop if they disagree; ask the owner to resolve the specific conflict without bypassing launcher safeguards or changing configuration during verification. |
| Backend not running | After confirming the approved integration database configuration, start only the missing Laravel service using the command above. Do not recreate or repopulate the database. |

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
