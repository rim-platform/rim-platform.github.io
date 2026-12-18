# Homepage application captures

The site's application images are screenshots of the running application, encoded as lossless
WebP. The application layout, controls and displayed state have not been edited, reconstructed or
generated. Each group below says where and how it was taken.

## The alerts channel

`channel-alerts.webp` was captured on 2026-11-07 from a disposable local RIM instance, in the web
client at 1600 × 1000 CSS pixels and device scale factor 1, using Chromium 156 driven by
playwright-core 1.65.

- **Web client:** `rim-platform/rim-ui` commit `22e3f281` (`feature/agent-workspace`), served by
  Vite on `localhost:1439` with its real GraphQL backend.
- **Server:** `rim-platform/rim-server` commit `4111cb89` (`feature/agent-workspace`), a debug
  build of `rim_server` with a new, dedicated PostgreSQL 17 database and data directory, on port
  8094.

The workspace Fernhill, the people Maya Chen, Leo Okafor, Priya Raman and Sam Ortiz, and every
message are made up, created through the application. The GitHub and Grafana posts are real
deliveries to real webhooks of that instance, sent with `curl` in the shapes GitHub and Grafana
send; nothing was sent from or to GitHub or Grafana, and the repository they name,
`fernhill-demo/app`, is invented. No public RIM account was created and nothing was posted to a
public workspace. Credentials, webhook URLs and recovery material are not part of these assets
beyond what a screen shows of the throwaway local instance.

### Setting up the scene

1. Start the server with `RIM_KEY_LOGIN_AUDIENCES=localhost,localhost:8094,localhost:1439`,
   `RIM_CORS_ALLOWED_ORIGIN=http://localhost:1439`, `RIM_PROBATION_HOURS=0` and
   `RIM_FEATURES_DISABLED=text_art_check,avatar_check`, after `migration up`. Make a server invite
   with `rim_server invite create --max-uses 10`.
2. Sign Maya up with the invite, in her own browser profile, with a passphrase and Keep me signed
   in; choose Continue anyway on "This browser may clear your keys", then I saved it.
3. As Maya: Add workspace → Create New, `Fernhill`. Create channels `deploys`, `design` and
   `backups` (Ctrl+Shift+C). Invite member → Generate invite link, and sign Leo, Priya and Sam up
   with it, each in a profile of their own.
4. Type the conversation in the composer: in `#general` Maya's release-week note, Leo's reply,
   Priya's mention of Maya and Sam's support note; in `#design` Priya's request for feedback and
   Leo's reply; in `#deploys` Leo's staging note. Leo and Sam each start a direct message to Maya
   with New message (end-to-end encrypted, as the app chose).
5. As Maya, Settings → Bots → New bot three times: GitHub ("Maya Chen, for the team's
   repositories"), Grafana ("Leo Okafor, from our Grafana") and Backups ("Sam Ortiz, from the
   nightly backup script"), each saying it posts only.
6. New webhook for `#deploys`, bot GitHub, format GitHub. Post three deliveries with
   `X-GitHub-Event` set: a merged pull request #409, an opened pull request #412 and a published
   release `v2.4.0-rc.1`. Revoke that webhook, make another for `#deploys` with bot Grafana and
   format Grafana, and post a `firing` and then a `resolved` alert for `HighLatency`; between them
   Priya explains the alert, and after them Leo promotes the release. Leo then mentions Maya in
   `#design`.

### The capture

Open `Fernhill` and `#deploys`; the Bots section lists the three bots. Every webhook delivery
answered `{"ok":true}` and posted.

The homepage shows `channel-alerts-detail.webp`, the messages cut out of it with
`magick channel-alerts.webp -crop 1040x520+304+48 +repage -define webp:lossless=true
channel-alerts-detail.webp`, and opens the whole window when the picture is clicked.

The server-routing diagram on `how-it-works/` is a labelled explanatory diagram. It is not an
application screenshot.

`../social-preview.jpg` is a 1200 × 630 JPEG: the headline and a scaled `staging-4-approve.webp`,
set in the site's colours. Nothing in the application image was changed.

## The staging demo frames

The homepage's four steps are frames of the demo video `../demos/staging-worker.mp4` (1080 × 670),
so the steps tell the same story as the video: Atlas Team, Sam Park, Maya Chen and the
`shop-worker` project are made up. Each frame was taken with
`ffmpeg -ss <time> -i staging-worker.mp4 -frames:v 1` and saved as lossless WebP; the homepage
shows a crop so the text can be read at card size, and opens the whole frame when it is clicked.
The crops are cut with `magick <frame> -crop <geometry> +repage -define webp:lossless=true`, and
nothing else is changed; the pointer in some frames is the video's own.

| File | Time | Crop for `*-detail.webp` | Shows |
|---|---|---|---|
| `staging-1-report.webp` | 6.5 s | `760x475+304+40` | `#staging` with the report |
| `staging-2-access.webp` | 9.5 s | `760x475+304+40` | The question RIM asks before Codex can read `#staging` |
| `staging-3-fix.webp` | 21.5 s | `760x475+180+186` | Codex's session: the worker's log through Kubernetes Pods and the config fix |
| `staging-4-approve.webp` | 29.5 s | `760x475+160+98` | The confirmation card for Codex's update |

## The agent workflow captures

`workflow-1-channel.webp`, `workflow-2-hand-over.webp`, `workflow-3-works.webp` and
`workflow-4-approve.webp` were taken on 2026-12-01 in an isolated sandbox from a release-profile
desktop build of `rim-platform/rim-ui` commit `4e35c0e8` (0.0.13 plus five fixes, all released in
0.0.14), against `rim-server` 0.0.10, with Claude Code through claude-agent-acp 0.113.0 on
Haiku 5.5. The account "RIM Demo", the workspace "Demo Team", its channels and messages, and the
test project are made up. The captures are 1280 × 800, the size of the sandbox display, converted
to lossless WebP without edits.

| File | Shows |
|---|---|
| `workflow-1-channel.webp` | The `#backend` channel with the problem written in it |
| `workflow-2-hand-over.webp` | The question RIM asks once before the agent can read `#backend` |
| `workflow-3-works.webp` | The agent's session after it edited the project and ran the check |
| `workflow-4-approve.webp` | The confirmation card for the update the agent wants to post |

## The project walkthrough captures

`howto-agent-add.webp` and the five `howto-project-*.webp` files on `how-to/` were taken on
2026-12-16 in the same kind of isolated sandbox as the agent workflow captures (a private X display
at 1280 × 800, a private session bus and keyring, its own network namespace with outbound HTTPS),
from a release-profile desktop build of `rim-platform/rim-ui` at tag `v0.0.17` (commit
`c296b0cc`, `tauri build --config src-tauri/tauri.release.conf.json --no-bundle`, binary sha256
`c9169f5f5923a39851acd4d2cf1de8b91fc15f1bd46b80ed23e4a73135a6992c`), against `rim-server` 0.0.15
(tag `v0.0.15`, a debug build with a new, dedicated PostgreSQL 17 database, `RIM_PROBATION_HOURS=0`
and the picture and text art checks off). Claude Code 0.118.0 was installed through the app's own
Add an agent window (claude-agent-acp from its GitHub releases) and ran on Haiku 5.5. The account
"RIM Demo", the workspace "Demo Team", its channels and the message in `#backend`, the sample
folder `rim-agent-test` and the project "Agent test" are made up, created through the application
and the how-to page's own commands; before the project steps, a session without a project had
Claude Code fix `add()`, as the agent walkthrough ends. The captures are the whole sandbox display,
converted to lossless WebP without edits.

| File | Shows |
|---|---|
| `howto-agent-add.webp` | Settings › Agents › Add an agent, step 2 of 5: Claude Code picked, RIM starts it (recommended) selected |
| `howto-project-1-new.webp` | The New project window filled in as on `how-to/`, model Haiku 5.5, before Create project |
| `howto-project-2-page.webp` | The project's page right after Create project |
| `howto-project-3-session.webp` | The project's session after the example request: Claude Code's explanation of `node test.mjs` |
| `howto-project-4-note.webp` | Wrap up's Handoff note draft with Next set to "Add a test for negative numbers", before Save note |
| `howto-project-5-brief.webp` | Brief me asking to turn on reading ("Turn on and brief me"), with the saved note behind it |

## The agent team walkthrough captures

The five `howto-team-*.webp` files on `how-to/` were taken on 2026-12-18 in the same kind of
isolated sandbox as the project walkthrough captures (a private X display at 1280 × 800, a private
session bus and keyring, its own network namespace with outbound HTTPS), from a debug-profile
desktop build of `rim-platform/rim-ui` at `master` (commit `a6d8328`, `tauri build --debug
--no-bundle --config src-tauri/tauri.release.conf.json`, binary sha256
`0a79e99e91eb42efc6e2ddca25692a80a3af320a47b986ef8d9b354c340824d0`), against `rim-server` 0.0.15
(a debug build of `master` at commit `4a59e05`, with a new, dedicated PostgreSQL 17 database,
`RIM_PROBATION_HOURS=0` and the picture and text art checks off). Claude Code 2.1.347 (adapter
claude-agent-acp 0.118.1) was installed through the app's own Add an agent window and ran on
Haiku 5.5, as the lead and as the worker. The account "RIM Demo", the workspace "Demo Team", its
`#backend` channel and message, the sample folder `rim-agent-test` (with `add()` already fixed and
committed as "Sample project" in a new git repository), the project "Agent test", the team "Tests"
and the lead's request are made up and created through the application; the worker's task, its
branch `rim/tests-negative-number-test-pccrkk` and both agents' answers are what the agents wrote.
The worker needed no permission answer, so no capture shows one. The captures are the whole
sandbox display, converted to lossless WebP without edits. The agent's path in the New session
window reads `com.rim.rim-ui.dev`, the folder name of a debug build; a release build reads
`com.rim.rim-ui`.

| File | Shows |
|---|---|
| `howto-team-1-settings.webp` | Project settings › Agent teams: "Let leads start and direct workers in this project" ticked, the Tests card open with Claude Code allowed, Any model it offers, Haiku 5.5 when the lead names none, Workers at once 1, reports kept in RIM |
| `howto-team-2-lead.webp` | The "Start a session in Agent test" window with Lead a team ticked and team Tests, before Start lead |
| `howto-team-3-page.webp` | The project page's Agent teams section: the Tests lead (Ready) and its worker (Done), with Stop team… |
| `howto-team-4-worker.webp` | The worker's page: its team line with the lead, branch and folder, the task "From Tests's lead…" with the block added by RIM for the Tests team, and the worker's report |
| `howto-team-5-result.webp` | The lead's session after it reported in two sentences what the worker changed |

## The how-to captures

The eight `howto-*.webp` files on `how-to/` were taken on 2026-12-09 in the web client of a
throwaway local instance: the published images `rim-server` 0.0.13 and `rim-web` 0.0.15, run with
`deploy/compose.yml` at `v0.0.13` on `https://localhost`, with `RIM_PROBATION_HOURS=0` and the
picture and text art checks off. Chromium's headless shell, driven by Playwright 1.65.2, at
1280 × 800 and device scale factor 1, converted to lossless WebP without edits. The account
Maya Chen, the workspace Fernhill, its channels and messages, and the repository
`fernhill-demo/app` are made up, created through the application.

| File | Application steps |
|---|---|
| `howto-webhook-1-bot.webp` | Settings → Bots & webhooks → New bot for webhooks, name `GitHub`. |
| `howto-webhook-2-new.webp` | Add bot, Done on the token dialog, New webhook: channel `deploys`, bot GitHub, format GitHub. |
| `howto-webhook-3-url.webp` | Create webhook: the dialog that shows the URL once. |
| `howto-webhook-4-posted.webp` | `#deploys` after the `curl` command on `how-to/` was sent to that URL with `X-GitHub-Event: release`. |
| `howto-macro-1-command.webp` | Settings → Macros → New macro, title `Heads down`, the description, Choose a command, type `mark all`. |
| `howto-macro-2-steps.webp` | Pick Mark All Notifications Read, Add step, Pause Notifications, For a set length, 2 hours. |
| `howto-macro-3-palette.webp` | Save, close Settings, Ctrl+K, type `heads`. |
| `howto-macro-4-paused.webp` | Enter, then Settings → Notifications. |

The delivery answered `{"ok":true}` and posted; the macro answered `Macro "Heads down" ran`. The
webhook URL in `howto-webhook-3-url.webp` belonged to that instance, which was destroyed with its
volumes after the captures. The agent walkthrough on `how-to/` reuses the four `workflow-*`
captures above; its step that adds the agent and starts a session shows `howto-agent-add.webp`
from the project walkthrough captures.
