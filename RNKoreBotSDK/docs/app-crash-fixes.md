# Chatbot SDK – App Crash Fixes

**Product:** React Native Bot SDK
**Audience:** Developers, QA, Product
**Status:** Code complete and built. Not published to npm.

| Round | Content | Testers |
| ----- | ------- | ------- |
| 1 | Error boundaries, incomplete data, connection loss, session expiry | Have this build |
| 2 | Login and app switching (4.7), last crash paths (4.8) | Need a new build |

## 1. Summary

A TestFlight user reported that the app crashed when they returned from Safari after about 20 minutes of chat use with idle gaps. Testers later reported a crash on real devices when switching apps after about 25 minutes of chat.

We checked the SDK's JavaScript code for anything that could crash the host app, and fixed every problem we found. We also fixed what the user sees when the session expires or the connection is lost while the app is idle.

**The exact cause of the reported crashes is not confirmed.** We do not have a crash report or the source of the client's app. The fixes remove the crash paths found in the SDK's JavaScript code. The SDK cannot prevent crashes in the client's own code or in native code, or the phone closing the app to free memory.

| Area | Before | Now |
| ---- | ------ | --- |
| A message cannot be displayed | Could crash the app | Only that message is skipped |
| Header, message list, input area or a popup fails to display | Could crash the app | Only that part is hidden; the rest keeps working |
| Tapping a feedback, file link or PDF card with incomplete data | Could crash the app | No crash |
| Login fails after the chat was closed | Raised an uncaught error | Logged only |
| Chat opened without a token, e.g. the client's login expired | Could crash the app | "Unable to connect" with **Try again** |
| The main chat screen fails, e.g. a branding color in the wrong format | Could crash the app | Default colors are used, or the chat restarts by itself. No error is shown. |
| Tapping a button whose data has the wrong format | Could crash the app | No crash |
| A callback of the client's app fails | Could crash the app | Logged only |
| Back, Close or Minimise with no screen to go back to (Android) | The SDK exited the app, which looks like a crash | The SDK never exits the app |
| Connection lost | User could type messages that never reached the bot | Sending is blocked and a spinner is shown |
| Session expired while idle or in the background | Normal input box on a finished conversation | "Start a new chat" is shown |

## 2. Reported issues

**First report (TestFlight)**

1. The user chatted for about 20 minutes, with idle gaps.
2. The user tapped an external link, and Safari opened.
3. The user returned to the app, and the "App Crashed" alert appeared.

The platform ends a session after about 5 to 6 minutes without user input. Returning from Safari can therefore mean an expired session, a lost connection, or both.

**Second report (testers, real devices)**

1. The user chatted for about 25 minutes.
2. The user switched to another app, and the app crashed.

The client's app logs the user in and passes the token to the SDK through a promise (`getJwtToken`). We therefore also checked the login, the WebSocket connection, messages, app switching and background use.

A related problem was seen on the emulator: after an idle period, the login call (`jwtgrant`) returned HTTP 500 and the chat kept switching between states.

## 3. Why these problems can crash the app

In a release build, React Native closes the app when a JavaScript error is not caught:

- while drawing the screen;
- in a tap handler;
- in a timer.

An error boundary only catches errors while drawing. Errors in taps and timers had to be fixed where they occur.

## 4. What was changed

### 4.1 Error boundaries

- Each chat message has its own error boundary. A message that cannot be drawn is skipped, and drawing is tried again if the message changes.
- The header, message list, typing indicator, input area and popups are each protected separately.
- The warning in the log does not include the message content, because it can contain user data.

### 4.2 Crashes on tap

| Template | Problem | Fix |
| -------- | ------- | --- |
| Feedback (stars, emoji) | Failed when the rating list was missing | A missing list is treated as empty |
| File link card | Failed when the URL was missing | The link is disabled without a URL |
| PDF download card | Failed when a button entry was empty | The tap is ignored |

### 4.3 Empty or incomplete data

- Empty messages are removed before they reach the message list, including messages loaded from history.
- Empty entries in template lists are removed before the template is drawn.
- Templates with missing data now show what they can. This covers the list, list view, advanced list, article, button, form, dropdown, multi-select, radio, OTP, reset PIN, claims and chart templates.
- Text-to-speech no longer fails on messages without the expected content.

### 4.4 Connection handling

- An error event that arrives when the chat is no longer listening is logged. Before, it was thrown as an error.
- Late events from an old connection can no longer affect the current one.
- A login that finishes after the chat was closed or reset no longer opens a connection.
- Network and error listeners are removed when the chat closes.
- When the network returns, the SDK first checks whether the connection still works. It logs in again only if there is no reply within 3 seconds.
- A failed login is retried after 2, 4 and 8 seconds. If all attempts fail, the user sees "Unable to connect" with a **Try again** button.

### 4.5 While disconnected

- The input box is replaced by a spinner (no text). Typed text and attachments are kept.
- Message buttons that send to the bot do nothing.
- Feedback forms and the survey, including Skip, are greyed out and cannot be tapped. They work again after reconnecting.

### 4.6 Session expiry

"Start a new chat" now appears in each of these cases. Existing messages stay visible.

| Case | How the SDK detects it |
| ---- | ---------------------- |
| The session expires while connected | The platform sends `Session_End`. The button appears 2 seconds later, so the bot's closing message is shown first. |
| The session expires while disconnected, e.g. app in the background | After reconnecting, `Bot_Active` reports the current session with `isActive: false`. The button appears 2 seconds later. |
| The platform closes the connection normally | WebSocket close code `1000`. |

- The button is not shown if a new session starts, or the user sends a message, within the 2 seconds.
- A fresh launch always opens a normal chat, even if the previous session had expired.
- End-of-chat texts now match with or without a full stop at the end.

The full rules are in the feature specification, sections 1.1 to 1.9 (`docs/survey-live-agent-start-new-chat.md`).

### 4.7 Login and app switching (round 2)

| Situation | Before | Now |
| --------- | ------ | --- |
| Chat opened with an empty token or incomplete `botConfig` | Uncaught error in a timer | "Unable to connect". Connects by itself when the client's app passes a new config with a token. |
| Chat opened without `botConfig` | Went back or exited the app after 5 seconds | "Unable to connect", and the app stays open |
| Token, `jwtgrant`, socket URL or socket does not answer | Endless spinner | "Unable to connect" after 30 seconds per step |
| `jwtgrant` answers without `authorization` | Endless spinner, or repeated logins without a limit | Up to 4 tries, then "Unable to connect" |
| User returns from another app | No connection check | The connection is checked and restored if needed |
| Fixed token (`jwtToken`) expired | **Try again** used the old token | The latest `botConfig` is used |
| `resetSession()` while the chat is open | The chat never reconnected | "Unable to connect" with **Try again** |
| Chat closed within a second of opening | Still logged in afterwards | No login |

After `resetSession()` the chat does not log in by itself, because that could connect the previous user after a logout.

### 4.8 Last crash paths (round 2)

- **Main chat screen:** colors that React Native cannot use are removed from the branding, so the default color is used. If the screen still fails, it is drawn again in the default colors. If the chat component itself fails, it restarts by itself and keeps its messages and connection. The user sees no error text.
- **Repeated failure:** after two restarts, a third failure shows a blank screen with only a ✕ to close it, and the session ends. The count starts again if a minute passes between failures.
- **Taps and timers:** titles, messages and links that are not text no longer cause an error. The chat's main tap, typing, send and scroll actions are also protected, so an unexpected error is only logged.
- **Callbacks of the client's app:** all `on…` and `render…` props and `statusBarColor` are protected.
- **Leaving the chat:** all `exitApp()` calls were removed. If there is no screen to go back to, the header buttons keep the chat open. The Android back button is left to the client's app, and then to Android, which may leave the app as it normally does.

The client does not need to change how the SDK is used. Setup notes are in `README.md`, "Host App Setup for a Stable Chat".

## 5. Test results

**Automated tests** (Node.js with a simulated React Native environment)

| Test | Before the fixes | After |
| ---- | ---------------- | ----- |
| Templates with missing, empty or damaged data (456 combinations) | 30 distinct failures in the main run, 6 in the feedback run | 0 |
| Damaged messages and history | 7 failures | 0 |
| Feedback: connected → disconnected → reconnected (5 types) | Not tested | All pass |
| Connection lost, login failures, network changes (17 scenarios) | Not comparable | All pass |
| Session end and expiry (12 scenarios) | Not comparable | All pass |

| Login cases from 4.7, iOS and Android settings | Empty token raised an uncaught error; missing config exited the app | All pass |
| Damaged messages and button taps (about 38,000 cases) | 24 places raised an uncaught error | 0 |
| Main screen failure and bad branding colors, drawn with React | The whole screen was removed | The chat recovers |
| Every callback of the client's app fails | Errors were not caught | 0 uncaught errors |
| 200 dropped connections in a row | Reconnects | Reconnects |

The round 2 rows compare with the code just before each change, not with the original code.

The type check shows the same 67 errors as before the changes. The build succeeds.

**Live tests** (SDK connection code against the sample bot, without the app screen)

| Test | Result |
| ---- | ------ |
| Session expires while connected | `Session_End` after about 6 minutes, then the closing message. The session was marked as ended 2 seconds later. |
| Session expires while disconnected | Reported as inactive after the reconnect. The session was marked as ended 2 seconds later. |

**Simulator test** (iOS, release build, round 1 code)

25 minutes of chat, 8 minutes in Safari, then back to the app: no crash. The version before round 1 did not crash in this test either, so the reported crash was not reproduced.

Round 2 has not been tested in a real app or on a device.

## 6. Device test checklist

Run on a release build (TestFlight), on iOS and Android.

- [ ] Chat for **25 minutes**, switch to another app, then return. The app stays open.
- [ ] Let the login of the client's app expire while the chat is in the background, then return. The app stays open.
- [ ] Android: use Back, Close and Minimise in the chat. The app does not close unexpectedly.
- [ ] Tap an external link, stay in the browser for **more than 6 minutes**, then return. The app stays open and shows "Start a new chat".
- [ ] Do the same, but return after **1 minute**. The conversation continues.
- [ ] Leave the chat open and idle for more than 6 minutes. The closing message appears, then "Start a new chat".
- [ ] Tap "Start a new chat". A new, empty chat connects.
- [ ] Turn the network off. A spinner without text is shown, nothing can be sent, and feedback forms are greyed out.
- [ ] Turn the network on again. The chat reconnects, and the typed text is still there.
- [ ] End a live agent chat that finishes with a feedback survey. The survey can still be answered.

## 7. Open points

| Point | What is needed |
| ----- | -------------- |
| Cause of the reported crashes | A crash report from TestFlight, App Store Connect or the device. If the app still crashes with the round 2 build, check whether it also crashes with the chat closed, which would point to the client's app. |
| Round 2 build | Delivery to the testers |
| `jwtgrant` returning HTTP 500 | Investigation on the server side. The SDK now retries, but does not fix the cause. |
| Survey after a live agent chat | Device test. If the platform sends `Session_End` before the user answers, the survey can no longer be sent. |
| End-of-chat texts | The final texts. The current ones are placeholders. |

## 8. Changed files

Paths are under `bot-sdk/`, unless they start with `src/` or are `README.md`.

| File | Change |
| ---- | ------ |
| `utils/patchKoreBotClient.ts` | Connection status, retries, connection check, session end detection, 30-second limit per login step |
| `utils/StartNewChatManager.ts` | Full stop ignored in end-of-chat texts |
| `utils/dropEmptyListItems.ts` (new) | Removes empty entries from template lists |
| `chat/KoreChat.tsx` | Send blocking, listener cleanup, section error boundaries, empty message filter, safe start, app switching, protected actions, no `exitApp()` |
| `chat/SafeKoreChat.tsx` (new) | Restarts the chat if it fails; protects the callbacks of the client's app |
| `utils/safeCall.ts` (new) | Logs errors in taps, timers and callbacks instead of raising them |
| `theme/sanitizeTheme.ts` (new), `theme/ThemeContext.tsx`, `utils/helpers.tsx` | Unusable branding colors are ignored |
| `components/ListWidgetButtonsView.tsx` | Handling of a missing template type |
| `src/index.tsx` | Exports the protected chat component |
| `README.md` | Host app setup notes |
| `chat/ConnectionContext.tsx` (new) | Tells feedback templates when sending is blocked |
| `chat/components/MessageContainer.tsx` | Error boundary around each message |
| `chat/components/MessageErrorBoundary.tsx` (new) | Skips content that cannot be drawn |
| `chat/components/SectionErrorBoundary.tsx` (new) | Protects the header, list, input area and popups |
| `chat/components/ConnectionStatusBar.tsx` (new) | Spinner and "Unable to connect" bar |
| `components/CustomSelectDropdown.tsx`, `templates/*` | Handling of missing data; feedback disabled while disconnected |
