# Chatbot SDK – Feature Specifications

**Product:** React Native Kore Bot SDK (`@govardhanboli/rn-kore-bot-sdk-v79`)
**Audience:** Developers, QA, Product

This page describes each feature as a requirement. Every feature follows the same layout:

> **Story** → **When it happens** → **What the user sees** → **What the app does** → **Payload / messages** → **Rules** → **Acceptance criteria** → **Developer notes**

### Contents

1. [Start a New Chat](#1-start-a-new-chat)
2. [Live Agent Messages](#2-live-agent-messages)
3. [Closing the Chat (X button) – Messages to the Bot](#3-closing-the-chat-x-button--messages-to-the-bot)
4. [Feedback Templates (NPS / Star / CSAT / Thumbs) and Feedback Survey Template](#4-feedback-templates-and-feedback-survey-template)
5. [PDF Transcript Download (`pdf_download` + `pdf_dataResponse`)](#5-pdf-transcript-download)
6. [Button Template](#6-button-template)
7. [Message Scrolling and Scroll-Down Button](#7-message-scrolling-and-scroll-down-button)
8. [Read More and Form Buttons](#8-read-more-and-form-buttons)
9. [Referrals and Authorizations Template](#9-referrals-and-authorizations-template)
10. [Leaving the App Drawer (`alert=y`)](#10-leaving-the-app-drawer-alerty)
11. [Common Rules (apply to all templates)](#11-common-rules)

---

## 1. Start a New Chat

### Story

> As a **customer**, when my conversation has ended (the bot or agent closed it, or my session expired), I want a clear **"Start a new chat"** button instead of a text box. That way I don't type into a dead conversation, and I can start a fresh one with one tap.

### 1.1 When the button is shown

The "Start a new chat" footer replaces the input box when **any** of these happens:

| # | Scenario | How it is detected | Is the triggering message shown? |
| - | -------- | ------------------ | -------------------------------- |
| A | **The live agent / system ends the chat** | A `live_agent` template message arrives with `displayMessage.mobile === false`. | No. It is a system message meant for web only. |
| B | **The bot sends an end-of-conversation message** | A `bot_response` text matches one of the configured **end-of-chat texts** (see 1.6). | Yes. The bot message is shown first, then the footer appears. |
| C | **The platform ends the session** (e.g. idle session expiry) | The platform sends a `Session_End` event (the WebSocket itself stays open), or closes the WebSocket with the normal close code `1000`. Any other close code is treated as a dropped connection (see 1.9). If the session expired while the device was disconnected, the `Bot_Active` message after the reconnect reports it: `recentSessionInfo` has the current `sessionId` and `isActive: false`. | Yes. The footer appears 2 seconds after `Session_End`, so the bot's closing message is shown first (a closing message sent while disconnected may be missing). Messages stay visible until the button is tapped. |
| D | **Internal SDK call** | Any SDK code calls `showStartNewChat()`. This is for future templates or rules. | Not applicable |

Only **new, live** messages can show the button. Reopening the chat and loading **history** that contains these messages does **not** show it.

### 1.2 What the user sees

The input box (text field, attachment, mic, send) is **replaced** by:

```
┌──────────────────────────────────────────────┐
│              [ Start a new chat ]            │   ← button
│ AI responses may occasionally be incorrect   │   ← disclaimer
│               or outdated.                   │
└──────────────────────────────────────────────┘
```

| Element | Specification |
| ------- | ------------- |
| Container | Background `#EBECF0`, padding 10px (top/bottom) and 12px (left/right), gap 8px, content centred |
| Button | Background = theme `body.buttons.bg_color` (fallback `#2574BB`), corner radius 8px, padding 8px / 20px |
| Button text | "Start a new chat", 14px, weight 500, white `#FFFFFF`, centred |
| Disclaimer | Same as the input box disclaimer: 11px, weight 400, `#666666`, centred |

### 1.3 What the app does when the footer appears

1. **Stops the conversation.** The WebSocket is disconnected with a clean, intentional close, so the SDK does **not** try to reconnect.
2. **Clears the input.** If the user was typing:
   - the typed text is removed;
   - the keyboard is closed;
   - the input box returns to its **default single-line height**, so it looks fresh when it comes back.
3. **Stays disconnected.** While the footer is visible, nothing reconnects the chat:
   - Network lost → restored: no reconnect.
   - Chat minimised → reopened: no reconnect.
   - A reconnect, login or login retry that was already running is cancelled.
4. **Blocks sending.** Message buttons that send to the bot do nothing. Links still work.

### 1.4 What happens when the user taps "Start a new chat"

```
User taps button
      │
      ▼
① Footer removed → input box shown again
      │
      ▼
② Full-screen loader shown (covers header + messages + input)
   • Close / Minimise / header buttons blocked
   • Android back button blocked
      │
      ▼
③ Session reset
   • All previous messages are cleared from the chat
   • Cached chat state and the old session/authorisation are cleared
   • Socket disconnected (if still open)
      │
      ▼
④ New session created (same API sequence as a fresh launch)
   • Authenticate again (JWT / token from BotConfig)
   • Fetch the theme/branding again
   • Open a new WebSocket connection
      │
      ▼
⑤ WebSocket connected → loader removed → user can chat
```

**Loader specification**

- White overlay at 75% opacity (`rgba(255,255,255,0.75)`).
- Centred spinner, the same one used for PDF downloads: size 42, stroke 3.8, colour = theme `body.buttons.bg_color`.
- Covers the **whole chat screen including the header**, so the user cannot close the chat while it connects.

**When the loader is removed**

| Case | Result |
| ---- | ------ |
| WebSocket connected | Loader removed. A fresh, empty chat is ready. |
| All login attempts failed | Loader removed. The input area shows "Unable to connect" with **Try again** (see 1.9). |
| Nothing after **25 seconds** | Loader removed (safety timeout). |

### 1.5 Rules

- A **new** session is always created. The old conversation is never resumed.
- Tapping the button while the restart is in progress has no effect.
- An inactive session reported on a **fresh launch** does not show the footer. Only the session of the chat that is open counts.
- After `Session_End` or an inactive `Bot_Active`, the footer is **not** shown if a new session starts (`Session_Start`) or the user sends a message within the 2 seconds. A `Session_End` that belongs to an older session is ignored.
- The footer can only be shown or hidden from inside the SDK. It is **not** part of the public SDK API.

### 1.6 Configuring the end-of-chat texts (Scenario B)

File: `bot-sdk/utils/StartNewChatManager.ts`

```ts
export const START_NEW_CHAT_TRIGGER_TEXTS: string[] = [
  'This conversation has ended.',      // TODO: replace with the final text
  'Your session has expired.',         // TODO: replace with the final text
  'Thank you for chatting with us.',   // TODO: replace with the final text
];
```

> ⚠️ **The current values are placeholders.** Replace them with the exact bot texts, then run `npm run build`.

**Comparison rules**

- Case is ignored. `Your Session Has Expired.` matches `your session has expired.`
- HTML tags and extra, leading or trailing spaces are ignored.
- A full stop at the end is ignored. `Your session has expired` matches `Your session has expired.`
- The **whole message** must match. A longer message that only *contains* the text does not trigger the footer.
- Text is read from `component.payload.text`, `component.payload.payload.text` or `cInfo.body`.
- Streamed responses that arrive in chunks are not checked.

### 1.7 Acceptance criteria

- [ ] A `live_agent` message with `displayMessage.mobile: false` shows the footer. That message is not shown in the chat.
- [ ] A `bot_response` that matches an end-of-chat text is shown, and then the footer appears.
- [ ] Reopening a chat whose **history** contains either message does **not** show the footer.
- [ ] Text the user typed before the footer appeared is cleared, the keyboard closes, and the input returns to its default height.
- [ ] While the footer is visible:
  - [ ] turning the network off and on does not reconnect;
  - [ ] minimising and reopening the chat does not reconnect.
- [ ] Tapping the button removes the footer, shows the input box, and shows the loader over the **header and the chat**.
- [ ] While the loader is visible, close, minimise, header buttons and Android back do nothing.
- [ ] Old messages are cleared, a new session connects, and the loader disappears.
- [ ] If the connection fails, the loader disappears within 25 seconds at most.
- [ ] When the platform sends `Session_End` (idle expiry), its closing message is shown and then the footer appears, without the user doing anything.
- [ ] When the session expires while the app is in the background or offline, the footer appears about 2 seconds after the chat has reconnected.
- [ ] When the session is still active after a reconnect, the user can continue the same conversation.
- [ ] A fresh launch after an expired session opens a normal, usable chat.
- [ ] When the platform closes the socket with code `1000`, the messages stay visible and the footer appears, also if the chat was minimised at that time.
- [ ] If a reconnect or login is running when the footer appears, no socket is opened behind it.

### 1.8 Developer notes

| File | Responsibility |
| ---- | -------------- |
| `utils/StartNewChatManager.ts` | Show/hide state (`showStartNewChat`, `hideStartNewChat`, `isStartNewChatVisible`), socket disconnect, end-of-chat text list and comparison (`isStartNewChatTextMessage`) |
| `chat/components/StartNewChatFooter.tsx` | Footer UI |
| `chat/components/ConnectionStatusBar.tsx` | Spinner / "Unable to connect" bar (see 1.9) |
| `utils/patchKoreBotClient.ts` | Connection status, login retries, socket check, detection of `Session_End`, an expired session after a reconnect, and close code `1000` |
| `chat/KoreChat.tsx` | Detects scenarios A and B in the live `ON_MESSAGE` handler, and C from the connection status. Renders the footer in place of the input box. `startNewChat()` runs the restart flow (`resetSession()` then `init()`). Also handles the loader overlay and the back-button block. |

**Known limitations**

- On iOS, the **swipe-back gesture** belongs to the host app's navigator. The SDK cannot block it while the loader is visible.
- The new session needs a valid token or `getJwtToken` in `BotConfig`. A fixed `jwtToken` is reused for every login, so use `getJwtToken` if tokens expire.

### 1.9 Connection lost or login failed

While there is no working WebSocket, a message would appear in the chat but never reach the bot. So the input box is replaced by a status bar until the chat is connected again.

| Situation | Input area |
| --------- | ---------- |
| Socket dropped, login running or being retried, or no network | Spinner, no text |
| All automatic attempts failed | "Unable to connect" and a **Try again** button |
| Connected | Normal input box |
| Platform ended the session (`Session_End`, expired while disconnected, or close code `1000`) | "Start a new chat" (scenario C) |

**While the bar is shown**

- Typed text and attachments are kept and come back with the input box.
- Message buttons that send to the bot do nothing.
- Feedback forms and the feedback survey (including Skip) are greyed out and cannot be tapped. They are active again after reconnecting, and nothing is marked as submitted. Feedback in a bottom sheet is hidden until then.
- Scrolling, links and closing or minimising the chat still work.

**Reconnect rules**

- A failed login (e.g. `jwtgrant` returns HTTP 500) is retried after 2, 4 and 8 seconds. No alert is shown.
- A failure that took longer than 10 seconds is not retried, because the network layer has already retried it.
- When the network returns, the socket is checked with a ping. It is replaced only if nothing arrives within 3 seconds.
- Webhook bots have no socket. They show the bar only when the device has no network.

**Acceptance criteria**

- [ ] With `jwtgrant` returning 500, the bar is shown and nothing can be sent.
- [ ] If the server recovers during the retries, the chat reconnects without user action.
- [ ] After the last failed attempt, **Try again** is shown, and tapping it reconnects.
- [ ] Turning the network off and on with a healthy socket does not log in again.
- [ ] Text typed before the connection was lost is still there afterwards.
- [ ] An unanswered feedback form is greyed out while disconnected and can be answered after reconnecting.

---

## 2. Live Agent Messages

### Story

> As a **customer** who has been transferred to a human agent, I want the chat to show agent messages and system notices (for example "Agent joined" or "Chat transferred") clearly, so I understand what is happening. I should not see technical messages that are only meant for the web channel.

### 2.1 Message types

A message is treated as a live agent message when its `template_type` is `live_agent` or `SYSTEM`.

| Sender | Detection | Display |
| ------ | --------- | ------- |
| **System** (notice) | `sender.type === 'system'`, or template type `SYSTEM` | Centred **system notice**: headset icon, grey pill with the text, timestamp below |
| **Agent** (person) | `sender.type === 'user'`, or a `sender.user.screenName` is present | Normal **left-side message bubble**, like bot text, with the agent's screen name |

**Sample payload**

```json
{
  "type": "template",
  "payload": {
    "template_type": "live_agent",
    "text": "Agent John has joined the chat",
    "sender": { "type": "system" },
    "displayMessage": { "mobile": true }
  }
}
```

### 2.2 System notice layout

| Element | Specification |
| ------- | ------------- |
| Icon | Headset icon in a round `#F7F7F7` badge, 8px below |
| Text pill | Background `#F7F7F7`, radius 18, padding 8/16, max width 85% of screen (max 360), 8px below |
| Text | 14px, weight 500, line height 20, `#333333`, centred. HTML is removed and plain text is shown. |
| Timestamp | Centred, `#666666` |
| Spacing | 32px above each system notice |

### 2.3 Rules

1. **Hidden on mobile.** A `live_agent` message from a **system** sender with `displayMessage.mobile === false`:
   - is **not shown** and **not stored** in chat history on mobile;
   - shows the **Start a new chat** footer when it arrives live (see section 1, scenario A).
2. **Empty text.** If the text is empty after HTML is removed, nothing is shown.
3. **Agent connected state.** When a `bot_response` arrives with `fromAgent: true`, the chat is in **agent mode**:
   - typing sends `typing` / `stop_typing` events to the agent;
   - each received message sends a `message_read` event;
   - closing the chat sends `close_agent_chat` (see section 3).
4. **Agent typing messages.** `agent_start_typing` and `agent_stop_typing` template messages are ignored: they are never shown as bubbles or stored in history. The typing indicator is driven by the socket `typing` event.
5. HTML in agent or system text is always cleaned before display. Scripts and styles are removed, and line breaks are kept.

### 2.4 Acceptance criteria

- [ ] A system `live_agent` message shows as a centred notice with the icon, pill and timestamp.
- [ ] An agent (user sender) message shows as a normal left bubble with the agent's name.
- [ ] A system message with `displayMessage.mobile: false` is not visible, live or in history.
- [ ] The same message arriving live shows the Start a new chat footer.
- [ ] In agent mode:
  - [ ] typing sends `typing` / `stop_typing`;
  - [ ] each received message sends `message_read`.
- [ ] `agent_start_typing` and `agent_stop_typing` messages never appear as bubbles.

### 2.5 Developer notes

- **Detection and parsing:** `utils/helpers.tsx`, in `extractLiveAgentInfo`, `isHiddenLiveAgentMessage` and `shouldIgnoreChatMessage`.
- **UI:** `templates/LiveAgentTemplate.tsx` for system notices. Agent messages are routed to the normal text bubble in `templates/BotTemplate.tsx`.
- **Agent mode flag and events:** `chat/KoreChat.tsx`.

---

## 3. Closing the Chat (X button) – Messages to the Bot

### Story

> As the **business**, when a customer leaves the chat, I want the bot to know right away. The bot can then start the post-chat survey flow, record the interaction as abandoned, and close any live agent session.

### 3.1 When it happens

1. The user taps **X (Close)** in the chat header.
2. A confirmation dialog appears:
   - **"Do you really want to leave this chat?"**
   - **Yes, leave chat** / **No, stay in chat**
   - The texts can be configured through localisation keys or props.
3. The messages below are sent **only** when the user taps **Yes, leave chat**.
   - **No, stay in chat** closes the dialog without sending anything.
   - **Minimise** does not send them either.

### 3.2 Messages sent to the bot

All of these are **silent**: none of them appears as a message bubble.

| Order | Message | Purpose |
| ----- | ------- | ------- |
| 1 | Text message **`initSurveyFlow`** | Tells the bot to start the post-chat survey flow |
| 2 | Client event **`ABANDONED_INTERACTION`** | Records that the user left the conversation |
| 3a | Event **`close_agent_chat`** (if connected to a live agent) | Ends the agent session |
| 3b | Event **`close_button_event`** (if not connected to an agent) | Tells the bot the chat was closed |

**`ABANDONED_INTERACTION` frame**

```json
{
  "clientMessageId": 1700000000000,
  "message": {
    "body": "ABANDONED_INTERACTION",
    "type": "text",
    "customData": { "botToken": "<bot token>", "kmToken": "<access token>", "kmUId": "<user id>" }
  },
  "customEvent": { "event": "ABANDONED_INTERACTION" },
  "resourceid": "/bot.clientEvent",
  "botInfo": { "...": "bot info" },
  "id": 1700000000000,
  "client": "ios | android"
}
```

### 3.3 What the app does after sending

The chat **stays open**. The popup closes, and the user waits for the survey the bot sends in reply to `initSurveyFlow`. Nothing is cleared and the screen is not closed at this point.

From now on the **X button closes the chat directly** (see 3.4).

### 3.4 X button without the popup (survey in progress)

Once a survey has started for the current session, there is no reason to ask the user again. The next tap on **X** closes the chat straight away.

**The popup is skipped when any of these has happened in the current session:**

| # | Trigger | Where it is detected |
| - | ------- | -------------------- |
| 1 | A live `feedback_template_survey` message arrives | `ON_MESSAGE` handler |
| 2 | A live `feedbackTemplate` message arrives | `ON_MESSAGE` handler |
| 3 | The user tapped **Yes, leave chat** in the popup | `handleDialogClose` |
| 4 | The **"Start a new chat"** footer is shown | `StartNewChatManager` subscriber |

Only **new, live** survey messages count (1 and 2). A survey loaded from history does not skip the popup.

**The popup comes back (flag reset) when:**

| # | Event |
| - | ----- |
| 1 | The user closes the chat with the direct X tap. The next session asks again. |
| 2 | The user taps **"Start a new chat"**. |
| 3 | The host app calls `resetSession()` (for example on logout). |

**Direct close (X tap while a survey is in progress):**

1. **No messages or events are sent.** `initSurveyFlow`, `ABANDONED_INTERACTION`, `close_button_event` and `close_agent_chat` are **not** sent again.
2. Cached chat messages and the minimised state are cleared.
3. The chat screen closes: `onClose` is called if the host app passed it. Otherwise the screen navigates back, or exits on Android if there is nothing to go back to.

**Example scenarios**

| Scenario | Steps | Result of the X tap |
| -------- | ----- | ------------------- |
| User leaves the chat | X → popup → **Yes, leave chat** → messages sent → survey arrives → user completes it, or taps X | Chat closes, no popup |
| Agent conversation ends | Agent ends the chat → agent triggers the survey → user taps X | Chat closes, no popup |
| Bot conversation ends | Bot asks "Anything else?" → user says "No" → bot triggers the survey → user taps X | Chat closes, no popup |
| Conversation over | "Start a new chat" footer is shown → user taps X | Chat closes, no popup |
| Normal chat | No survey yet → user taps X | Popup is shown |

### 3.5 Acceptance criteria

- [ ] X shows the confirmation dialog. **No, stay in chat** sends nothing and keeps the chat open.
- [ ] **Yes, leave chat** sends `initSurveyFlow`, then `ABANDONED_INTERACTION` with resourceid `/bot.clientEvent`, then the close event.
- [ ] With a live agent connected, the close event is `close_agent_chat`. Otherwise it is `close_button_event`.
- [ ] After **Yes, leave chat** the chat stays open and the survey is shown.
- [ ] After **Yes, leave chat**, a survey template, or the "Start a new chat" footer, X closes the chat without the popup and sends no messages or events.
- [ ] A survey template loaded from history does not skip the popup.
- [ ] After the direct close, or after **Start a new chat**, X shows the popup again.
- [ ] None of these messages is shown in the chat.
- [ ] Minimise does not send any of them.

### 3.6 Developer notes

`chat/KoreChat.tsx`:

- `isSurveyTriggered`: module-level flag, next to `isMinimizedWindow`, so it survives minimise and restore. It is reset in `clearModuleSessionState`, which runs on `resetSession()` and therefore on **Start a new chat**.
- `isSurveyTemplateMessage`: checks the template type of a live (non-history) message.
- `handleDialogClose`: **Yes, leave chat**. Sends the messages and sets the flag. It no longer closes the screen.
- `closeChatDirectly`: the X tap while the flag is set. It clears the cache, closes the screen, resets the flag, and sends nothing.
- `onHeaderActionsClick` → `HeaderIconsId.CLOSE`: calls `closeChatDirectly` when the flag is set, otherwise toggles the popup.
- `sendAbandonedInteractionEvent`: the `ABANDONED_INTERACTION` frame is sent with the socket client's raw `send()`, because it needs the `customEvent` field and the `/bot.clientEvent` resource id.

If the host app passes its own `onHeaderActionsClick`, the SDK's X handling (popup and direct close) is bypassed, as before.

---

## 4. Feedback Templates and Feedback Survey Template

### Story

> As the **business**, I want to collect customer feedback inside the chat, such as an NPS score, a star or emoji rating, or thumbs up/down. I want to let the customer **skip** the survey. Each answer reaches the bot as one clean value, and a survey cannot be answered twice.

### 4.1 Feedback survey template (`feedback_template_survey`)

An invitation or question bubble with an optional **Skip** button.

**Sample payload**

```json
{
  "template_type": "feedback_template_survey",
  "text": "Would you like to take a short survey?",
  "skipBtn_text": "Skip"
}
```

| Field | Required | Behaviour |
| ----- | -------- | --------- |
| `text` | Yes | Shown in the bot bubble |
| `skipBtn_text` | No | The **Skip** button is shown **only if this key exists** |

**Behaviour**

- The bubble uses the default bot bubble style (theme colour and bubble shape) at **90% of the screen width**.
- The **Skip** button sits below the bubble and is right-aligned with the bubble's edge. Tapping it:
  - sends the text **`skip`** to the bot **silently** (no user bubble);
  - disables the Skip button permanently.

### 4.2 Feedback template (`feedbackTemplate`)

The `view` field selects the type:

| `view` | UI | Value sent on tap |
| ------ | -- | ----------------- |
| `NPS` | Row of number boxes (from `numbersArrays`) with optional labels and a dashed arrow | The number's `value` (for example `7`) |
| `star` | Star rating (from `starArrays`) | The selected star's `value` |
| `CSAT` | Emoji rating, from 😡 to 😍 | The selected emoji's `value` |
| `ThumbsUpDown` | 👍 / 👎 (from `thumpsUpDownArrays`) | The selected item's `value` |

The tapped value is also shown as the user's reply bubble (for example "7").

#### NPS view in detail

**Sample payload (shortened)**

```json
{
  "template_type": "feedbackTemplate",
  "view": "NPS",
  "text": "How likely are you to recommend us to a friend?",
  "numbersArrays": [
    { "numberId": 0, "value": 0, "color": "#EE1725" },
    { "numberId": 5, "value": 5, "color": "#F5A623" },
    { "numberId": 10, "value": 10, "color": "#00AE42" }
  ],
  "labelNps": { "enable": true, "negative": "Not likely", "positive": "Very likely" },
  "skipBtn_text": "Skip",
  "messageTodisplay": "Thanks!"
}
```

| Field | Behaviour |
| ----- | --------- |
| `text` | Question at the top of the bubble |
| `numbersArrays` | **One box per item.** The count comes from the response, not a fixed 10. Each box's text and border use the item's `color`. |
| `labelNps.enable` | `true` shows the labels row: **negative** label, then a dashed line with arrows on both ends, then the **positive** label |
| `skipBtn_text` | Skip button, shown only if the key exists. Same behaviour as 4.1. |
| `messageTodisplay` | **Not displayed** |

**Layout**

```
┌─────────────────────────────────────────────────────┐
│ How likely are you to recommend us to a friend?     │
│                                                     │
│ [0][1][2][3][4][5][6][7][8][9][10]                  │
│ Not likely  ‹·- - - - - - - - - - -·›  Very likely  │
└─────────────────────────────────────────────────────┘
                                             ( Skip )
```

| Element | Specification |
| ------- | ------------- |
| Bubble | 90% screen width, default bot bubble style, padding 12/16 |
| Question text | 14px, weight 400, line height 20, bot text colour, 24px space below |
| Number box | Height 32, flexible width (max 58), 8px gap, radius 11, white background, text and border in item `color`, 12px space below the row |
| Number text | 16px, weight 700, line height 18 |
| Negative label | 13px, weight 600, line height 16, `#EE1725` |
| Positive label | 13px, weight 600, line height 16, `#00AE42` |
| Dashed line and arrows | `#98A5B5`, stroke 2, height 12, square dots at both ends, 8px gap to the labels |
| Skip button | 12px below the bubble, right-aligned with the bubble |

**States**

| State | Number boxes | Skip button |
| ----- | ------------ | ----------- |
| Active | White background, coloured text and border | Active |
| User tapped a number | The **tapped** box is filled with its `color` and shows the number in **white**. All other boxes are disabled. | Disabled |
| User tapped Skip | All disabled | Disabled |
| A newer message (bot or user) appears below | All disabled | Disabled |

### 4.3 Skip button specification (shared by both templates)

| Element | Specification |
| ------- | ------------- |
| Shape | Outlined pill: radius 9999, border 1.5px solid |
| Colour | Border and text = theme `body.buttons.bg_color` (fallback `#2574BB`), transparent background |
| Text | 14px, weight 400, normal line height |
| Padding | 12px / 20px |
| Position | 12px below the bubble, right edge aligned with the bubble |
| Disabled | Background and border `#DDDDDD`, text `#7D7D7D` |

### 4.4 Rules

1. A survey can be answered **only once**. After a tap, the whole template is locked.
2. A survey **expires** when a newer message appears below it, and is locked.
3. The locked state is saved on the message, so it survives scrolling and re-rendering.
4. Only **one value** is sent to the bot: the number, star, emoji or thumbs value, or `skip`. The whole object is never sent.
5. Skip is always **silent**. Ratings show the chosen value as a user reply.

### 4.5 Acceptance criteria

- [ ] The survey template shows the bubble at 90% width. Skip is shown only when `skipBtn_text` exists.
- [ ] Skip sends `skip` silently and disables the button.
- [ ] NPS shows exactly as many boxes as `numbersArrays` has items, each in its own colour.
- [ ] Labels and the dashed arrow appear only when `labelNps.enable` is true.
- [ ] Tapping NPS number 7 sends `7`, fills box 7 with its colour and white text, and disables the other boxes and Skip.
- [ ] When a newer message arrives, every NPS box and the Skip button become grey and can't be tapped.
- [ ] Star, CSAT and thumbs taps send only the selected `value`.

### 4.6 Developer notes

| File | Responsibility |
| ---- | -------------- |
| `templates/FeedbackSurveyTemplate.tsx` | Survey template |
| `templates/FeedbackTemplate.tsx` | All feedback views, including NPS (`renderNpsFeedback`) |
| `templates/SurveySkipButton.tsx` | Shared bubble, Skip button, disabled colours, `sendSurveySkip()` |
| `templates/BotTemplate.tsx`, `constants/Constant.tsx` | Template registration (`feedback_template_survey`) |
| `chat/KoreChat.tsx` | Silent skip send (`FEEDBACK_SURVEY_TEMPLATE`). Single-value postback (`computePostBack`). |

---

## 5. PDF Transcript Download

### Story

> As a **customer**, I want to download documents the bot offers, such as a chat transcript or a policy PDF, with one tap. I want to see that it is downloading, and have the PDF open on my phone when it is ready.

The feature uses **two templates** that work together:

| Template | Direction | Shown in chat? | Purpose |
| -------- | --------- | -------------- | ------- |
| `pdf_download` | Bot → user | Yes | Card with one or more **Download** buttons |
| `pdf_dataResponse` | Bot → user (reply to a download request) | **No** (never shown) | Carries the PDF file as base64 data |

### 5.1 Download card (`pdf_download`)

**Sample payload**

```json
{
  "template_type": "pdf_download",
  "headerMsg": "Your documents are ready",
  "buttons": [
    { "type": "postback", "title": "Chat transcript", "titleName": "Download", "payload": "DD_Download, Chat transcript" },
    { "type": "postback", "title": "Policy document", "titleName": "Download" }
  ],
  "footerMsg": "Files are saved to your device."
}
```

| Field | Behaviour |
| ----- | --------- |
| `headerMsg` / `footerMsg` | Text above and below the buttons |
| `buttons[].title` | Label shown above each button |
| `buttons[].titleName` | Button text (default **"Download"**), shown with a download icon |
| `buttons[].payload` | Sent to the bot on tap. If it is missing, `DD_Download, <title>` is sent. |

### 5.2 End-to-end flow

```
User taps "Download" on card A
      │
      ▼
① Card A shows the loader overlay; all of card A's buttons turn grey
   • Buttons on every other PDF card turn grey too (no spinner)
      │
      ▼
② Silent request sent to the bot: payload or "DD_Download, <title>"
   (no user bubble shown)
      │
      ▼
③ Bot replies with pdf_dataResponse (base64 PDF + file name)
   • Not shown in the chat
      │
      ▼
④ SDK saves the PDF to the app's documents folder
   • "PDF Downloaded – <file name>" toast
   • PDF opens in the file viewer (or the native Share sheet)
      │
      ▼
⑤ Loader removed on card A; other cards' buttons become active again
   • Success → the tapped button is disabled permanently ("already downloaded");
     the other buttons in card A become active
   • Failure → all buttons are enabled again so the user can retry
```

### 5.3 PDF data response (`pdf_dataResponse`)

**Sample payload (shortened)**

```json
{
  "template_type": "pdf_dataResponse",
  "pdfData": {
    "body": {
      "cards": [ { "PDFData": "JVBERi0xLjQK...", "fileName": "Chat_Transcript" } ]
    }
  }
}
```

**Rules**

- It is **never rendered** in the chat and **never shown from history**.
- It may contain **one or more** PDFs. Each one is saved and opened.
- File names are made safe and always end in `.pdf`. If a name is missing, `document.pdf` is used.
- Any `data:application/pdf;base64,` prefix and whitespace are removed from the data.
- The same file in the same message is processed only once.
- A `pdf_dataResponse` in **history** is ignored and never downloads again. It only clears a loader if one is showing.

### 5.4 Loader rules

| Rule | Detail |
| ---- | ------ |
| Spinner scope | The loader (spinner overlay) shows **only on the card that was tapped** |
| Spinner look | White overlay at 75% over the card, with a spinner (size 42, theme button colour) |
| One download at a time | While a download is in progress, the buttons on **every other PDF card** use the disabled grey style (`#DDDDDD` / `#7D7D7D`, no spinner) and can't be tapped. This tells the user they have to wait. |
| Why one at a time | `pdf_dataResponse` has no request id, so the SDK can't tell which tap a response belongs to (see 5.5) |
| Scrolling | A card that scrolls away and comes back during the download shows the same state: a spinner on the tapped card, grey buttons on the others. A result that arrives while the card is off screen is still recorded. |
| Timeout | No response within **25 seconds** removes the loader and treats the download as failed |
| Socket error | Removes the loader; same as a failure |

**Button states**

| Moment | Tapped button | Other buttons in the same card | Buttons on other PDF cards |
| ------ | ------------- | ------------------------------ | -------------------------- |
| Before the tap | Active | Active | Active |
| Download in progress | Grey, with the spinner over the card | Grey | Grey (no spinner) |
| Success (`pdf_dataResponse` received and saved) | **Grey permanently** (already downloaded) | Active | Active |
| Failure (save failed, 25 s timeout or socket error) | **Active again** (retry) | Active | Active |

Each button is disabled permanently only after its own download succeeds. For example, in a card with 3 buttons, downloading the first one leaves the other two available.

#### How already-downloaded buttons stay disabled

A button can be grey for two different reasons. The SDK keeps them separate:

| Kind | Stored in | Set when | Cleared when |
| ---- | --------- | -------- | ------------ |
| **Permanent**: already downloaded | `button.isDownloaded = true` / `button.disabled = true` on the button object, plus the card's list of downloaded buttons | That button's own download succeeds, or the payload already contains `disabled: true` / `isDownloaded: true` | **Never** |
| **Temporary**: a download is in progress | `isLoading` (tapped card), `isOtherDownloadActive` (other cards), `clickedIndices` (the tapped button) | Any download starts | That download succeeds, fails or times out |

Each button's state is recalculated on every render from both kinds:

```ts
isButtonDisabled =
  isPermanentlyDisabled          // isDownloaded / disabled / list of downloaded buttons
  || isCurrentlyClicked          // temporary
  || this.state.isLoading        // temporary
  || this.state.isOtherDownloadActive;  // temporary
```

When a download ends, **only the temporary flags are cleared**. Buttons that are already downloaded are never reset: they stay grey because of their own permanent flag.

**Example**

- Card 1 has 3 buttons; card 2 has 4 buttons.
- C1-B1 and C2-B3 were downloaded earlier, so they are permanently disabled.
- The user now taps C1-B2.

| Button | Before the tap | C1-B2 in progress | After success | After failure or timeout |
| ------ | -------------- | ----------------- | ------------- | ------------------------ |
| C1-B1 | Grey (permanent) | Grey (permanent + temporary) | **Grey** (permanent) | **Grey** (permanent) |
| C1-B2 | Active | Grey + spinner (temporary) | **Grey** (now permanent) | Active (retry) |
| C1-B3 | Active | Grey (temporary) | Active | Active |
| C2-B1, C2-B2, C2-B4 | Active | Grey (temporary, no spinner) | Active | Active |
| C2-B3 | Grey (permanent) | Grey (permanent + temporary) | **Grey** (permanent) | **Grey** (permanent) |

- **On success:** only the tapped button (C1-B2) is added to the permanent list.
- **On failure:** nothing is added to the permanent list.
- **Rebuilt cards:** the permanent flag is stored on the button objects of the original message. A card rebuilt after scrolling or reopening reads those flags, so its downloaded buttons are grey from the start.

### 5.5 Why only one download can run at a time

The `pdf_dataResponse` only contains the PDF data and the file name. It does not say which button or request it answers. If two requests were in progress, the SDK would have to guess:

- **By arrival order:** wrong if the bot answers the second request first.
- **By matching the file name to the button title:** fragile, because names can differ, repeat or be missing.

A wrong guess would leave one card loading and mark the wrong button as downloaded. To allow several downloads in progress at once, the bot must return an identifier in `pdf_dataResponse`, for example the same `payload` the button sent, or a request id. The SDK can then match each response to its card.

### 5.6 Acceptance criteria

- [ ] Tapping Download sends the button payload, or `DD_Download, <title>`, silently.
- [ ] Only the tapped card shows the spinner, and all of its buttons are grey.
- [ ] While one download is in progress, the buttons on every other PDF card are grey and do nothing when tapped.
- [ ] When the download finishes (success or failure), the other cards' buttons become active again.
- [ ] When `pdf_dataResponse` arrives:
  - [ ] the file is saved;
  - [ ] the success toast appears;
  - [ ] the PDF opens;
  - [ ] the loader disappears;
  - [ ] the tapped button stays disabled;
  - [ ] the other buttons in the same card become active.
- [ ] If there is no response within 25 seconds, the save fails or the socket errors, the loader disappears and the button can be tapped again.
- [ ] A card scrolled away during a download comes back in the correct state.
- [ ] Buttons that were already downloaded stay grey after another download succeeds, fails or times out. Only buttons that were never downloaded become active again.
- [ ] `pdf_dataResponse` never appears as a chat bubble, live or in history.
- [ ] Reopening the chat does not download PDFs again from history.

### 5.7 Developer notes

| File | Responsibility |
| ---- | -------------- |
| `templates/PdfDownloadTemplate.tsx` | Card UI, per-card loader and button states. The card id is tied to the card's `buttons` array, which stays the same on every render (the payload object is rebuilt on each render). The pending and downloaded state is stored on the button objects. |
| `utils/PdfDownloadLoader.ts` | Loader manager that tracks which card started the download. `showPdfDownloadLoader(ownerId?)` / `hidePdfDownloadLoader(success)`. Without an `ownerId` (for example from the host app), every card shows the loader. |
| `templates/PdfDataResponseTemplate.tsx` | `downloadPdfDataResponse()`: decode, save, toast, open/share, dedupe, and hide the loader |
| `chat/KoreChat.tsx` | Sends the silent download request (`PDF_DOWNLOAD_TEMPLATE`). Routes `pdf_dataResponse` to the downloader and skips it in history. |

**Optional native modules** (used if installed, with safe fallbacks):
- `react-native-fs` or `react-native-blob-util` to write the file;
- `react-native-file-viewer` to open it. Without it, the built-in Share sheet is used.

---

## 6. Button Template

### Story

> As a **customer**, I want the bot's options as clear, tappable buttons that match the brand. Each tap should send exactly what I chose, and a button I already used should look used.

### 6.1 Payload

```json
{
  "template_type": "button",
  "text": "What would you like to do?",
  "buttons": [
    { "type": "postback", "title": "Check balance", "payload": "CHECK_BALANCE" },
    { "type": "postback", "title": "Talk to agent", "value": "agent" },
    { "type": "web_url", "title": "Open website", "url": "https://example.com" }
  ],
  "stackedButtons": false,
  "fullWidth": false
}
```

### 6.2 Layout and style

- `text` (optional) is shown as a normal bot bubble.
- The buttons are shown **12px below** the text.
- Layout:
  - **Default:** a horizontal, scrollable row.
  - **`stackedButtons: true`:** a vertical list.
  - **`fullWidth: true`:** a vertical list with each button at 75% of the screen width.

| State | Background | Border | Text |
| ----- | ---------- | ------ | ---- |
| Active | Transparent | 1.5px solid, theme `body.buttons.bg_color` (fallback `#1B365D`) | Theme `body.buttons.bg_color` |
| Disabled / used | `#DDDDDD` | `#DDDDDD` | `#7D7D7D` |

| Property | Value |
| -------- | ----- |
| Shape | Pill, radius 9999 |
| Padding | 8px / 20px |
| Text | 14px, weight 400, normal style and line height, theme font |

The `textInverted` and `backgroundInverted` variations do not change the look. All buttons use the outlined pill style.

### 6.3 Tap behaviour

| Button `type` | What happens |
| ------------- | ------------ |
| `postback` / `text` | The `title` is shown as the user's reply. **One value** is sent to the bot: `payload` (string) if present, otherwise `value`, otherwise the `title`. |
| `web_url` / `url` | The link opens. Nothing is sent to the bot. |

**Rules**

- A tapped button is **disabled**. This is saved on the message, so it stays disabled after re-render.
- Buttons with `disabled: true` or `isDownloaded: true` in the payload start disabled.
- All buttons are locked when a newer message appears below the template.
- The whole button object is **never** sent to the bot.

### 6.4 Acceptance criteria

- [ ] Buttons are outlined pills in the theme button colour, 12px below the text.
- [ ] Tapping a postback button shows its title as the user's reply and sends only `payload`, `value` or `title`, in that order of preference.
- [ ] A tapped button turns grey and stays grey.
- [ ] When a newer message arrives, the buttons can no longer be tapped.
- [ ] `stackedButtons` and `fullWidth` change the layout as described.

### 6.5 Developer notes

- **UI and states:** `templates/Button.tsx`.
- **Sending:** `chat/KoreChat.tsx`, in `computePostBack`. The same single-value rule also applies to the feedback, card, list, form and other postback templates.

---

## 7. Message Scrolling and Scroll-Down Button

### Story

> As a **customer**, when the bot answers, I want to start reading the answer from its **first line**. A long answer should not jump me to its last line. If I scroll away, I want one tap to get back to the latest message.

### 7.1 When the list scrolls

| # | Event | What the list does |
| - | ----- | ------------------ |
| A | **User sends a message** (typed text, button tap, attachment), or a live `user_message` arrives from the socket (e.g. sent from another device) | Scrolls to the **bottom**, so the user's message and the typing indicator are visible |
| B | **First bot message of a reply** arrives | Scrolls so the **top of that message** is at the top of the screen (8px gap) |
| C | **More messages of the same reply** (extra bubbles, streamed text, images finishing loading) | Does **not** move. The top of the reply stays in place |
| D | **Bot message without a user message** (e.g. agent message, welcome message) | Same as B, but **only if the user was at the bottom**. If they were reading older messages, the list stays where it is |
| E | **Chat opens** with history or a restored (minimised) chat, including history loaded from the server after restore | Scrolls to the **bottom** |
| F | **Keyboard opens or closes, composer changes height** | Keeps the current view: the anchored reply stays at the top, or the list stays at the bottom if the user was there. It no longer jumps to the bottom |

**Short replies:** if the reply (with everything after it) is shorter than the screen, the list simply ends at the bottom, as before. Case B only makes a difference when the reply is taller than the visible area.

**Streamed replies:** the top of the reply is anchored on the first chunk. While the text grows, the list follows it until the reply's top reaches the top of the screen, then stops.

### 7.2 What counts as a "reply"

| Rule | Detail |
| ---- | ------ |
| Start of a reply | The first `bot_response` after a **visible** user message, **or** a `bot_response` arriving more than **3 seconds** after the previous one |
| Same reply | Any `bot_response` arriving within 3 seconds of the previous one. Webhook replies, delivered one by one with short delays, count as one reply |
| Anchor is released | The user drags the list, taps the scroll-down button, or sends a message |
| Silent sends | Messages sent without a user bubble (`isDisplayUserMessage: false`, e.g. the PDF download request; `initSurveyFlow`, survey `skip`) do **not** start a reply. Their response follows rule D, so it never jumps the view while the user is reading older messages |
| Initial scroll vs. anchor | If a reply is anchored before the delayed first-layout scroll runs, that scroll is skipped |

### 7.3 Scroll-down button

| Property | Value |
| -------- | ----- |
| When shown | The user is more than **100px** from the bottom of the list (or more than `scrollToBottomOffset`, if larger) |
| Look | 40px white circle, 80% opacity, light shadow, black down arrow; bottom-right of the message list (right 10px, bottom 30px) |
| Tap | Smoothly scrolls to the latest message and hides the button |
| Accessibility | Role `button`, label "Scroll to the latest message" |
| Host app options | `scrollToBottom={false}` hides it. `scrollToBottomComponent` replaces the icon. `scrollToBottomStyle` overrides the style |

The button is now **shown by default**. Previously it never appeared with the default (non-inverted) list, because its visibility check was written for inverted lists.

### 7.4 Rules

- Only applies to the default list (`inverted` not set or `false`). Inverted lists keep the old scroll-to-newest behaviour.
- Live messages only. History never anchors.
- Messages passed in by the host app through the `messages` prop still scroll to the bottom.
- A bot message shown in the bottom sheet (slider view) does not scroll the list.
- **Split bubbles:** the list always stops at the **first** bubble of a reply, never at an extra bubble:
  - A message split with `@@QQ-BubbleBreak-@@QQ` becomes separate rows. The anchor matches the original `messageId` and its `<messageId>_part_N…` parts, and the first one from the top is used. This matters for streamed replies, where the original `messageId` stays on the **last** part.
  - Templates with `footer_msg` (`customTemplate_displayClaims`, claim more details) draw the footer bubble inside the same row as the template, so the list stops at the top of the template, not at the footer. If template and footer are taller than the screen, the footer stays below the fold.

### 7.5 Acceptance criteria

- [ ] Sending a message scrolls to the bottom.
- [ ] A bot reply taller than the screen is shown from its first line, not its last.
- [ ] A short bot reply ends at the bottom, as before.
- [ ] Several bubbles of one reply, or a streamed reply, do not push the first line off the screen.
- [ ] Dragging the list while a reply is arriving stops any automatic scrolling.
- [ ] A bot message that arrives while the user is reading older messages does not move the list, and the scroll-down button is visible.
- [ ] Opening or closing the keyboard does not jump to the bottom when the user is reading a reply.
- [ ] The scroll-down button appears when more than 100px from the bottom, and tapping it scrolls to the latest message.
- [ ] Opening the chat with history or a minimised chat starts at the bottom, also when the history is reloaded from the server.
- [ ] After a PDF download request, a later bot message does not move the list while the user is reading older messages.
- [ ] A user message arriving from the socket scrolls to the bottom.
- [ ] A reply split into several bubbles, streamed or not, stops at its first bubble.
- [ ] A `customTemplate_displayClaims` reply with `footer_msg` taller than the screen stops at the top of the template, with the footer below.

### 7.6 Developer notes

**`chat/components/MessageContainer.tsx`**

- `CellRenderer`: passed as the FlatList's `CellRendererComponent`. It records each row's `y` offset in the list content (`cellOffsets`), because rows have different heights and there is no `getItemLayout`, so `scrollToIndex` is unreliable.
- `anchorToMessage(key)`: sets the anchor (matched on `messageId` or a `<messageId>_part_` prefix, `itemId` or `_id`; the first match from the top wins) and scrolls to `min(rowY − 8, contentHeight − viewportHeight)`. Clamping to the end avoids blank space below short replies.
- `applyAnchor()`: re-applied on the anchor row's layout and on every content-size change, which keeps the reply in place as it grows.
- `onScrollBeginDrag`: releases the anchor. It still calls any `listViewProps.onScrollBeginDrag` from the host app.
- `isAtBottom()`: within 80px of the bottom, updated on every scroll event.
- `keepScrollPosition()`: used for keyboard and composer changes.
- `onLayoutList`: scrolls to the bottom only on the first layout with messages, and skips it if a reply was anchored during the delay.
- `scrollToBottom()`: also releases the anchor.

**`chat/KoreChat.tsx`**

- `scrollToIncomingMessage(message, key)`: called at the end of `processMessage` and in the streaming branch. It decides whether the message starts a new reply (`awaitingReplyAnchor`, `REPLY_BURST_GAP_MS = 3000`) and calls `anchorToMessage`.
- `onSend`: for visible messages only (`isDisplayUserMessage`), sets `awaitingReplyAnchor = true` and scrolls to the bottom.
- `scrollToIncomingMessage`: a live `user_message` scrolls to the bottom and sets `awaitingReplyAnchor`.
- `onHistoryLoaded`: scrolls to the bottom after history is added (replaces the removed `componentDidUpdate` scroll for this case).
- The keyboard and composer handlers call `keepScrollPosition` instead of `scrollToBottom`.
- `componentDidUpdate` only scrolls when the host-provided `messages` prop changes. The duplicate scroll on internal message changes was removed.
- `_messageListRef`: ref to the `MessageContainer` instance. `_messageContainerRef` is still the FlatList.

**Limitation:** a host app that passes its own `CellRendererComponent` in `listViewProps` will have it replaced by the SDK's.

---

## 8. Read More and Form Buttons

### Story

> As a **customer**, when the bot sends a long answer, I want to see a short version first and open the rest with **"Read more"**. When the bot asks me to pick from a list, I want to **tap a button** instead of typing my choice.

### 8.1 When it happens

The bot sends a normal text message that contains one or more **keywords**. The SDK removes the keywords and changes how the message is shown.

| Keyword | What it does |
| ------- | ------------ |
| `wordCountNN` | Collapses the bubble to its first **NN characters** and adds "Read more". Despite the name, it counts characters, not words |
| `template_type_formButton` | Turns the **numbered lines right after it** into buttons. If no numbered lines follow, it is only removed |
| `@@QQ-BubbleBreak-@@QQ` | Splits the message into separate bubbles. Empty parts are skipped |

- Works for live, streamed and history messages.
- A numbered list **without** `template_type_formButton` stays normal text.
- Messages that already have a `template_type` in the payload keep their own template.

### 8.2 What the user sees

```
Collapsed                                Expanded
┌────────────────────────────────────┐   ┌────────────────────────────────────┐
│ I can help you find your tax       │   │ I can help you find your tax       │
│ forms....                          │   │ forms. They provide proof of ...   │
│ ⌄ Read more                        │   │ ⌃ Collapse                         │
└────────────────────────────────────┘   └────────────────────────────────────┘

┌────────────────────────────────────┐
│ Which tax form can I help you with?│
└────────────────────────────────────┘
( 1. 1099-HC )  ( 2. 1095-B )
( 3. Additional tax forms )
```

**Read more / Collapse**

| Element | Specification |
| ------- | ------------- |
| Message text | Default text formatter, same as normal bot messages (font, links, bold) |
| Collapsed text | First NN characters, followed by `...` |
| Label | "Read more" when collapsed, "Collapse" when expanded. 12px, weight 400, normal line height, `#2574BB` |
| Arrow | Down when collapsed, up when expanded. 12px SVG, `#333333` |
| Position | Inside the bubble, 8px below the text |

**Buttons**

| Element | Specification |
| ------- | ------------- |
| Style | Same outlined pill as the [Button Template](#6-button-template) |
| Layout | Buttons fill each row from the left, in order. One that does not fit moves to the next row. Each is as wide as its text; a label wider than the row wraps inside its button |
| Spacing | 10px between buttons, 8px below each row (the normal Button template keeps 5px below) |
| Label | Includes the number, e.g. `3. Additional tax forms` |

### 8.3 What the app does when a button is tapped

1. **All** buttons in that message turn grey and can no longer be tapped.
2. The option **without its number** is shown as the user's message and sent to the bot. Tapping `1. 1099-HC` sends `1099-HC`.

### 8.4 Payload examples

**Read more and buttons in one message** (shown as two bubbles)

```json
{
  "type": "text",
  "payload": {
    "text": "template_type_formButtonI can help you find your tax forms. They provide proof of health insurance coverage and are sent to members who qualify.\n\nwordCount35\n@@QQ-BubbleBreak-@@QQ\nWhich tax form can I help you with?template_type_formButton\n1. 1099-HC\n2. 1095-B\n3. Additional tax forms"
  }
}
```

**Buttons only**

```json
{
  "text": "Which type of form or document are you looking for? template_type_formButton\n1. Plan documents\n2. Summary of Health Plan Payments (SHPP/EOB)\n3. Tax forms\n4. Recently submitted digital forms\n5. Other forms"
}
```

### 8.5 Rules

**Read more**

- "Read more" is shown only when the text is longer than NN characters.
- A link or bold text is never cut in half. If the limit falls inside one, the collapsed text ends after it.
- "Read more", "Collapse" and links keep working in older messages.

**Buttons**

- Options must be numbered lines such as `1. Text` or `1) Text`, directly after the keyword. The first line that is not numbered ends the list.
- If the keyword appears more than once in a bubble, the last one is used.
- After a tap, all buttons stay disabled when the user scrolls away and back.
- If a newer message (bot or user) appears before the user taps, for example when the user types a reply instead, all buttons turn grey and can no longer be tapped.
- History loaded from the server does not remember a tap. Those buttons are grey and locked if there is a newer message below; otherwise they stay active.

**Text**

- Line breaks work both as real line breaks and as the typed characters `\n`. This applies to all bot text messages and to the text in templates (titles, descriptions, values and button labels), with or without these keywords. The user's own messages are not changed.
- `#BreakLine#` also works as a line break, in all bot messages. See [Line breaks with `#BreakLine#`](#111-line-breaks-with-breakline).
- Plain spaces at the start or end of a line are removed, and repeated spaces become one. Only `\n` and `&nbsp;` add visible spacing. This also applies to normal bot text messages and to the text in templates, except inside code blocks. Tapping a button or option still sends its original value. The user's own messages keep the spacing they typed.
- Nested bullets (`-`, `*` or `•`) keep their indent, relative to the rest of the list.
- Text-to-speech does not read the keywords or `\n` aloud.
- In a navigation message (`$navigationStart$…$navigationEnd$`), these keywords are only removed. "Read more" and form buttons are not added.

### 8.6 Acceptance criteria

- [ ] No keyword and no typed `\n` is visible in any bubble.
- [ ] A message with `wordCount35` shows its first 35 characters, `...` and "Read more" with a down arrow.
- [ ] Tapping "Read more" shows the full text and "Collapse" with an up arrow. Tapping "Collapse" shortens it again.
- [ ] A message shorter than its `wordCount` value has no "Read more".
- [ ] Links in the expanded text open, also in older messages.
- [ ] Two bubble breaks with nothing between them do not create an empty bubble.
- [ ] Numbered options show as outlined pill buttons. Short ones share a row when they fit; otherwise the next button starts a new row.
- [ ] A very long label wraps inside its button and is not cut off at the screen edge.
- [ ] Tapping a button shows and sends the option without its number, once.
- [ ] After a tap, all buttons in that message are grey and cannot be tapped, also after scrolling away and back.
- [ ] When a newer message arrives, the buttons can no longer be tapped.
- [ ] A numbered list without the keyword is shown as normal text.
- [ ] When several replies arrive at almost the same time, all of them are shown.

### 8.7 Developer notes

| File | Responsibility |
| ---- | -------------- |
| `utils/formButtonParser.ts` | Finds and removes the keywords. Returns `text`, `collapsedText` and `buttons`. Converts typed `\n` and `#BreakLine#` to real line breaks |
| `templates/FormButtonTemplate.tsx` | Bubble, "Read more" toggle and buttons. Disables all buttons on tap |
| `templates/Button.tsx` | Draws the buttons. `wrapButtons` (set by `FormButtonTemplate`) turns on the wrapping rows. `buttonContainerStyle` sets the 8px margin and maximum width for form buttons only |
| `utils/helpers.tsx` | `getTemplateType` returns the new type. `getFormButtonMessage` parses each message once and keeps the disabled state. `splitBotResponseOnBubbleBreak` splits the bubbles |
| `chat/components/Bubble.tsx`, `templates/BotTemplate.tsx` | Pass the parsed message to the template |
| `constants/Constant.tsx` | `TEMPLATE_TYPES.FORM_BUTTON_TEMPLATE` (`'formButton'`) |
| `chat/KoreChat.tsx` | Removes the keywords for text-to-speech. New messages are added to the latest list, so replies that arrive together do not overwrite each other |

**Host app integration**

- Button taps reach `onListItemClick` with the type `button`, the same as the Button template.
- `item.title` is the label with the number. `item.payload` is the value without it.
- If the host app passes `onListItemClick`, it must return `KORA_ITEM_CLICK` for the SDK to send the message.
- To replace the UI, register a custom template for `TEMPLATE_TYPES.FORM_BUTTON_TEMPLATE` in `templateInjection`.

---

## 9. Referrals and Authorizations Template

### Story

> As a **member**, when I ask about my referrals or authorizations, I want to see each one as a card with its status and details. I also want to open my decision letters or the matching app page with one tap.

### 9.1 When it happens

The bot sends one of these `template_type` values. Both use the same template.

| `template_type` | Used for |
| --------------- | -------- |
| `customTemplate_displayReferrals` | Referrals and Rx prior authorizations |
| `customTemplate_displayAuthorizations` | Medical authorizations |

### 9.2 What the user sees

```
┌──────────────────────────────────────────┐
│ Here are the first three authorizations: │  ← header_msg
│ ┌──────────────────────────────────────┐ │
│ │ Authorization Details                │ │  ← headerType
│ │ (Partially Approved)    #61205JAUA02 │ │  ← status, authorizationNumber
│ │ ──────────────────────────────────── │ │
│ │ Service Type:              Inpatient │ │
│ │ Approved From/To:  10/13/25–10/21/25 │ │
│ │ ──────────────────────────────────── │ │
│ │ Detailed Status                      │ │  ← detailsStatusLabel
│ │ Only part of your request was        │ │  ← detailsStatus
│ │ approved. Go to My Plans             │ │  ← Linktitle (link)
│ │ ↓ Approval letter                    │ │  ← decisionLetterLinks
│ └──────────────────────────────────────┘ │
│ You can also view your authorizations    │  ← viewDetail… keys
│ Would you like to see more?              │  ← footer_msg
└──────────────────────────────────────────┘
```

| Status | Badge |
| ------ | ----- |
| Approved, Partially Approved, Completed | `#0D4877`, white text |
| Denied | `#FFECEC`, text `#AD2929` |
| Pending, In Progress, anything else | `#F4F2F0`, border `#DDD`, text `#282828` |

The number is beside the badge when `headerType` ends in "Details". Otherwise, as on Rx cards, it is beside the title.

### 9.3 Payload

**Message level**

| Key | Use |
| --- | --- |
| `header_msg`, `footer_msg` | Text above and below the cards |
| `buttons` | List of cards |
| `viewDetailPrefixText` | Plain text before the link below the cards |
| `viewDetailLinkLabel`, `viewDetailLink` | Link text and target. The line is hidden if either is empty |

**Card level** (each item in `buttons`)

| Key | Use |
| --- | --- |
| `headerType`, `status` | Card title and badge |
| `authorizationNumber` | Shown with `#` in the card header, and as a row |
| `Authorization Number` | Shown with `#` in the card header only |
| `approvedFrom`, `approvedTo` | Combined into one "Approved From/To:" row |
| `detailsStatusLabel`, `detailsStatus` | Detailed Status section |
| `Linktitle`, `LinkUrl` | Link added to the end of `detailsStatus`. Ignored if either is empty |
| `decisionLetterLinks` | One link per letter. `APPROVAL LETTER` is shown as "Approval letter" |
| Any other key | A label and value row, in payload order |

```json
{
  "template_type": "customTemplate_displayAuthorizations",
  "header_msg": "Here are the first three authorizations:",
  "footer_msg": "Would you like to see more authorizations?",
  "viewDetailPrefixText": "You can also ",
  "viewDetailLinkLabel": "view your authorizations & referrals in myApp.",
  "viewDetailLink": "/my-authorizations-and-referrals?tab=medications",
  "buttons": [
    {
      "headerType": "Authorization Details",
      "status": "Partially Approved",
      "authorizationNumber": "61205JAUA02",
      "serviceType": "Inpatient",
      "memberName": "Member Name\n(Subscriber)",
      "approvedFrom": "10/13/25",
      "approvedTo": "10/21/25",
      "requestingProvider": "Provider Name",
      "detailsStatusLabel": "Detailed Status",
      "detailsStatus": "Only part of your request was approved.",
      "Linktitle": "Go to My Plans to review your benefits",
      "LinkUrl": "/myplans",
      "decisionLetterLinks": { "APPROVAL LETTER": "https://example.com/letter.pdf" }
    }
  ]
}
```

### 9.4 What the app does when a link is tapped

| Link value | Type | Result |
| ---------- | ---- | ------ |
| Starts with `http://`, `https://`, `www.`, `mailto:` or `tel:` | External | Calls `onExternalLinkClick`. Without that callback, the device opens it |
| Anything else, e.g. `/myplans` | Internal | Minimizes the chat and calls `onAppNavigation` with the full value. Without that callback, the SDK navigates to the screen name, without the leading `/` and the query |

### 9.5 Rules

- Rows with an empty value are hidden.
- Keys such as `serviceType` are shown as "Service Type:". Keys such as `Member Name:` are shown as sent.
- A new key inside a card appears as a row automatically, so the bot must not send internal values there.
- `moreDetailBtnName` and `numberOfReferrals` are not shown.
- All links turn grey (`#7D7D7D`) and stop working when a newer bot or user message appears below.
- If the very next message is hidden, such as a PDF data response, the links stay active.
- `#BreakLine#` works in all texts and values of this template.

### 9.6 Acceptance criteria

- [ ] Both `template_type` values show the same card layout.
- [ ] "Partially Approved" has the same badge colour as "Approved".
- [ ] `approvedFrom` and `approvedTo` show as one row.
- [ ] An empty `totalApproved` or `admissionDate` has no row.
- [ ] With an empty `LinkUrl`, no link is added to Detailed Status.
- [ ] A letter link opens the letter.
- [ ] `/myplans` minimizes the chat and reaches `onAppNavigation`.
- [ ] After a newer message, all links are grey and do nothing when tapped.

### 9.7 Developer notes

| File | Responsibility |
| ---- | -------------- |
| `templates/DisplayReferralsTemplate.tsx` | Cards, rows, badges and links. `handleLinkPress` chooses external or internal. `isViewDisable()` (from `BaseView`) locks the links |
| `templates/BotTemplate.tsx` | Shows the template for both types |
| `constants/Constant.tsx` | `CUSTOM_TEMPLATE_DISPLAY_REFERRALS`, `CUSTOM_TEMPLATE_DISPLAY_AUTHORIZATIONS` |
| `utils/ExternalLinkHelper.ts` | Opens external links |
| `chat/KoreChat.tsx` | Handles internal navigation (`handleInternalAppNavigation`) |
| `src/index.tsx` | Exports `DisplayReferralsTemplate` |

**Host app integration**

- Internal links reach `onListItemClick` with the type `internal_app_navigation`. If the host app passes `onListItemClick`, it must return `KORA_ITEM_CLICK` for the SDK to navigate.

---

## 10. Leaving the App Drawer (`alert=y`)

### Story

> As a **customer**, when I tap a link that takes me out of the app, I want to see where I am going and confirm it first, so that I don't leave by accident.

### 10.1 When it happens

The user taps a web link that has `alert=y` in its query string.

| Link | Drawer shown? |
| ---- | ------------- |
| `https://www.google.com/?alert=y` | Yes |
| `https://example.com/page?id=5&ALERT=Y` | Yes. Case is ignored |
| `www.google.com/?alert=y` | Yes. `https://` is added first |
| `https://www.google.com/` | No. Opens right away |
| `https://example.com/?alert=yes` or `?alert=n` | No. The value must be exactly `y` |
| `mailto:` and `tel:` links | No |

### 10.2 What the user sees

```
┌──────────────────────────────────────────┐
│                                        X │
│ Leaving the app to go to google.com      │  ← domain
│                                          │
│ By selecting “Continue”, you acknowledge │
│ … visit the https://www.google.com       │  ← full URL
│ website.                                 │
│                                          │
│ Your use of the selected site is …       │  ← disclaimer
│                                          │
│ [        Continue in browser  >        ] │
│ [               Go back                ] │
└──────────────────────────────────────────┘
```

| Element | Specification |
| ------- | ------------- |
| Drawer | White, slides up from the bottom, top corners 20px, up to 90% of the screen height. Long text scrolls |
| Title | 24px, weight 700, `#0D4877`. Domain without `www.`, port or path |
| Description | 14px, `#282828`. Full URL without `alert=y` or a trailing `/` |
| Disclaimer | 12px, `#282828` |
| Continue in browser | Background `#2574BB`, white text |
| Go back | Border and text `#2574BB` |

### 10.3 What the app does

| Action | Result |
| ------ | ------ |
| **Continue in browser** | The drawer closes and the link opens without `alert=y`. If the host app passes `onExternalLinkClick`, that callback gets the URL instead |
| **Go back**, **X** or the Android back button | The drawer closes. The link does not open |

### 10.4 Payload example

```json
{
  "type": "web_url",
  "title": "Visit website",
  "url": "https://example.com/page?id=5&alert=y"
}
```

After **Continue in browser**, the URL is `https://example.com/page?id=5`.

### 10.5 Rules

- Only `alert=y` is removed. Other query parameters are kept.
- `onExternalLinkClick` is not called until the user continues.
- If another SDK popup is open, it closes before the drawer appears.
- The drawer text and colours are fixed in the SDK. They do not come from the bot or the theme.

### 10.6 Acceptance criteria

- [ ] `https://www.google.com/?alert=y` shows the drawer with `google.com` in the title.
- [ ] The same link without `alert=y` opens right away.
- [ ] **Continue in browser** opens the link without `alert=y` and keeps other parameters.
- [ ] With `onExternalLinkClick`, the callback runs only after **Continue in browser**.
- [ ] **Go back**, **X** and the Android back button close the drawer without opening the link.

### 10.7 Developer notes

| File | Responsibility |
| ---- | -------------- |
| `utils/ExternalLinkHelper.ts` | `handleExternalLinkPress` checks the link. `isAlertLink` and `stripAlertParam` find and remove the flag. `openExternalLink` opens the URL or calls the host app |
| `chat/components/ExternalLinkDrawer.tsx` | Drawer layout and text |
| `chat/KoreChat.tsx` | Shows and closes the drawer (`showLinkDrawer`, `closeLinkDrawer`, `continueToLink`) |

- New templates must open links with `handleExternalLinkPress`. A direct `Linking.openURL` call skips the drawer.
- On iOS, the link opens 500ms after the drawer closes, so the host app can show its own modal.

---

## 11. Common Rules

These rules apply to every template above.

| Rule | Detail |
| ---- | ------ |
| **Expire on newer message** | Interactive templates (buttons, feedback, survey skip) lock as soon as a newer bot or user message appears below them |
| **State survives re-render** | Clicked or disabled state is saved on the message payload, so scrolling or re-opening does not reset it |
| **Single value to the bot** | Clicks send one value (`payload` → `value` → `title`), never the full object |
| **Silent messages** | `skip`, `initSurveyFlow`, `ABANDONED_INTERACTION`, close events and PDF download requests are never shown as user bubbles |
| **Disabled colours** | Background `#DDDDDD`, text `#7D7D7D` |
| **Theme button colour** | `theme.v3.body.buttons.bg_color` |
| **History safety** | History messages never trigger live-only actions: the Start a new chat footer, PDF downloads, and hidden live agent messages |

### 11.1 Line breaks with `#BreakLine#`

The bot can send `#BreakLine#` inside a text to start a new line. The SDK treats it as `\n`, so the user never sees the token.

```json
{
  "text": "Your claim is approved.#BreakLine#Payment takes 5 days.#BreakLine##BreakLine#Need more help?"
}
```

```
┌────────────────────────────────────┐
│ Your claim is approved.            │
│ Payment takes 5 days.              │
│                                    │
│ Need more help?                    │
└────────────────────────────────────┘
```

**Where it works**

- Text bubbles, including live, streamed and history messages
- Live agent messages
- Read more and form button messages. Numbered options can be separated by `#BreakLine#`
- Navigation message titles
- Footer text of the claims templates (`footer_msg`)
- All texts and values of the referrals and authorizations template
- Text-to-speech, which does not read the token aloud

**Rules**

- Upper and lower case do not matter: `#breakline#` works too.
- Spaces directly before and after the token are removed.
- Two tokens in a row give one blank line.
- Text that a template draws directly, such as button labels and claim field values, is not converted.
- While a message is streaming, a half-received token such as `#Break` can show briefly until the rest arrives.

**Acceptance criteria**

- [ ] `Hello #BreakLine# World` shows as two lines, with no spaces at the start of the second line.
- [ ] No complete `#BreakLine#` is visible in the places listed above.
- [ ] Options separated by `#BreakLine#` after `template_type_formButton` show as buttons.

**Developer notes**

| File | Responsibility |
| ---- | -------------- |
| `utils/formButtonParser.ts` | `replaceBreakLineTokens` converts the token. `normalizeLineBreaks` calls it |
| `utils/helpers.tsx` | `sanitizeHtmlToPlainText` calls it for all text that goes through the shared sanitizer |
| `templates/ClaimMoreDetailsTemplate.tsx`, `templates/DisplayClaimsTemplate.tsx` | Call it for the footer text |
| `templates/DisplayReferralsTemplate.tsx` | Calls it for every text and value |
