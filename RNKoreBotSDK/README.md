<div align="center">

# 🤖 React Native Kore Bot SDK

[![NPM Version](https://img.shields.io/npm/v/@govardhanboli/rn-kore-bot-sdk-v79.svg?style=flat-square)](https://www.npmjs.com/package/@govardhanboli/rn-kore-bot-sdk-v79)
[![TypeScript](https://img.shields.io/badge/language-TypeScript-blue.svg?style=flat-square)](https://www.typescriptlang.org/)

*A comprehensive and feature-rich React Native library for seamless Kore.ai chatbot integration*

</div>

---

## 📋 Table of Contents

- [✨ Features](#-features)
- [🚀 Quick Start](#-quick-start)
- [📦 Installation](#-installation)
- [🎯 Basic Usage](#-basic-usage)
- [🎨 Customization](#-customization)
  - [Custom Font Family (Host App Font Override)](#custom-font-family-host-app-font-override)
- [🧭 App Navigation (ChatBot to Root App)](#-app-navigation-chatbot-to-root-application)
- [🔗 External Links & Browser Opening](#-external-links--browser-opening)
- [📚 API Reference](#-api-reference)
  - [BotConfigModel Interface](#botconfigmodel-interface)
  - [📦 Custom Data (`customData`)](#-custom-data-customdata)
- [🛠️ Advanced Configuration](#️-advanced-configuration)
- [🔐 Permissions Setup](#-permissions-setup)
- [📱 Examples](#-examples)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [💬 Support](#-support)

---

## ✨ Features

<table>
<tr>
<td>

### 🎯 **Core Features**
- 🤖 Complete chatbot UI components
- 💬 Rich messaging templates
- 🎨 Fully customizable themes
- 📱 Cross-platform (iOS & Android)
- 🔧 Full TypeScript support

</td>
<td>

### 🚀 **Smart Lazy Loading**
- ⚡ **~380KB bundle size reduction**
- 🎵 Optional voice recognition & TTS
- 📁 Optional file upload/download
- 🎬 Optional video/media support
- 🔄 Automatic fallback handling

</td>
</tr>
</table>

## 🎯 **Why Choose This SDK?**

### 📦 **Flexible Installation**
- **Minimal**: Just chat functionality (~380KB saved)
- **Selective**: Pick only features you need (~200-300KB saved)  
- **Full**: Complete experience (standard size)

### ⚡ **Smart Performance**
- Components load **only when needed**
- **Graceful fallbacks** when dependencies missing
- **Zero bundle impact** for unused features
- **Automatic caching** after first load

---

## 🚀 Quick Start

Get up and running in minutes:

```tsx
import React from 'react';
import { View } from 'react-native';
import KoreChat, { BotConfigModel } from '@govardhanboli/rn-kore-bot-sdk-v79';

const App = () => {
  const botConfig: BotConfigModel = {
    botName: 'Corporate Bot',
    botId: 'st-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
    botUrl: 'https://bots.kore.ai',
    // Dynamic token resolver (Enterprise Recommended)
    getJwtToken: async () => {
      const res = await fetch('https://api.yourcompany.com/auth/kore-jwt');
      const data = await res.json();
      return data.jwtToken;
    },
    // Or pass a pre-fetched static token:
    // jwtToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  };

  return (
    <View style={{ flex: 1 }}>
      <KoreChat
        botConfig={botConfig}
        onListItemClick={(item) => console.log('📋 Item clicked:', item)}
        onHeaderActionsClick={(action) => console.log('⚡ Action:', action)}
      />
    </View>
  );
};

export default App;
```

---

## 📦 Installation

### Step 1: Install the Main Package

```bash
npm install @govardhanboli/rn-kore-bot-sdk-v79
# or
yarn add @govardhanboli/rn-kore-bot-sdk-v79
```

### Step 2: Install Dependencies

The SDK uses **Smart Lazy Loading** to minimize bundle size. Dependencies are categorized into **Required** and **Optional (Lazy-Loaded)** packages:

## 📦 **Required Dependencies** 
*Always needed - install these first:*

```bash
npm install \
  "@react-native-async-storage/async-storage@^2.2.0" \
  "@react-native-community/netinfo@^11.4.1" \
  "@react-native-community/slider@^5.0.1" \
  "@react-navigation/native@^7.1.14" \
  "@react-navigation/stack@^7.4.2" \
  "axios@^1.10.0" \
  "dayjs@^1.11.13" \
  "react-native-blob-util@^0.22.2" \
  "react-native-gesture-handler@^2.27.2" \
  "react-native-linear-gradient@^2.8.3" \
  "react-native-reanimated@3.18.0" \
  "react-native-safe-area-context@^5.4.1" \
  "react-native-screens@^4.13.1" \
  "react-native-svg@^15.12.1" \
  "react-native-vector-icons@^10.2.0" \
  "rn-kore-bot-socket-lib-v79@^0.0.7"
```

## ⚡ **Optional Dependencies (Lazy-Loaded)**
*Install only the features you need:*

<details>
<summary><strong>🎵 Audio Features (~40KB saved)</strong></summary>

**For audio playback in messages:**
```bash
npm install react-native-sound@^0.12.0
```
- Used by: Audio messages, notification sounds
- Lazy loads when: Audio message is first played
- Fallback: Silent mode (no audio playback)

</details>

<details>
<summary><strong>🎤 Voice Features (~40KB saved)</strong></summary>

**For voice recognition and text-to-speech:**
```bash
npm install @react-native-voice/voice@^3.2.4
npm install react-native-tts@^4.1.1
```
- Used by: Voice input, speech-to-text, text-to-speech
- Lazy loads when: Voice button is first pressed
- Fallback: Voice buttons hidden, text input only

</details>

<details>
<summary><strong>📅 Date/Time Picker (~30KB saved)</strong></summary>

**For date/time selection in forms:**
```bash
npm install @react-native-community/datetimepicker@^8.4.4
```
- Used by: Date picker templates, calendar widgets
- Lazy loads when: Date picker is first opened
- Fallback: Text input for dates

</details>

<details>
<summary><strong>🎛️ Picker/Dropdown (~25KB saved)</strong></summary>

**For dropdown selections:**
```bash
npm install @react-native-picker/picker@^2.11.0
```
- Used by: Dropdown templates, selection lists
- Lazy loads when: Dropdown is first opened
- Fallback: Basic button selection

</details>

<details>
<summary><strong>📞 Communications (~15KB saved)</strong></summary>

**For phone/SMS/email actions:**
```bash
npm install react-native-communications@^2.2.1
```
- Used by: Contact templates, phone/email buttons
- Lazy loads when: Contact action is first triggered
- Fallback: Basic device linking (tel:, mailto:, sms:)

</details>

<details>
<summary><strong>📷 Media Features</strong></summary>

**For image/document handling:**
```bash
npm install react-native-image-picker@^8.2.1
npm install react-native-document-picker@^9.3.1
npm install react-native-fast-image@^8.6.3
```
- Used by: File attachments, image uploads, media display
- Lazy loads when: Media feature is first used
- Fallback: Basic image display, disabled upload

</details>

<details>
<summary><strong>🎬 Video Playback (~60KB saved)</strong></summary>

**For video messages:**
```bash
npm install react-native-video@^6.16.1
```
- Used by: Video message templates
- Lazy loads when: Video is first played
- Fallback: Static thumbnail with play button

</details>

<details>
<summary><strong>🎠 Carousel (~55KB saved)</strong></summary>

**For carousel/slider templates:**
```bash
npm install react-native-reanimated-carousel@^4.0.3
```
- Used by: Carousel templates, image sliders
- Lazy loads when: Carousel is first displayed
- Fallback: Vertical list layout

</details>

<details>
<summary><strong>📄 Text Parsing (~15KB saved)</strong></summary>

**For rich text with links/phones/emails:**
```bash
npm install react-native-parsed-text@^0.0.22
```
- Used by: Rich text messages, link detection
- Lazy loads when: Rich text is first displayed  
- Fallback: Plain text display

</details>

<details>
<summary><strong>🎨 UI Enhancements</strong></summary>

**For enhanced UI components:**
```bash
npm install react-native-paper@^5.14.5
npm install react-native-popover-view@^6.1.0
npm install react-native-shadow-2@^7.1.0
npm install react-native-toast-message@^2.3.0
```
- Used by: Enhanced buttons, popovers, shadows, notifications
- Lazy loads when: Component is first used
- Fallback: Modal-based alternatives

</details>

## 💡 **Bundle Size Impact**

| Installation Type | Initial Bundle | Total Possible | Savings |
|------------------|----------------|----------------|---------|
| **Minimal** (Required only) | Base size | Base + 0KB | **~380KB saved** |
| **Selective** (Pick features) | Base + chosen | Base + ~50-150KB | **~200-300KB saved** |
| **Full** (All optional) | Base + all | Base + ~380KB | Standard experience |

## 🎯 **Smart Installation Examples**

**Basic Chat Only:**
```bash
# Just install required dependencies
# Total savings: ~380KB
```

**Chat + Voice:**
```bash
npm install @react-native-voice/voice react-native-tts
# Total savings: ~340KB
```

**Chat + Media:**
```bash
npm install react-native-image-picker react-native-document-picker react-native-fast-image
# Total savings: ~300KB  
```

**Full Features:**
```bash
# Install all optional dependencies for complete experience
# Use this for full-featured implementations
```

<details>
<summary><strong>📋 Sample App Dependencies (Optional)</strong></summary>

```bash
npm install \
  "@react-native-async-storage/async-storage@^2.2.0" \
  "@react-native-clipboard/clipboard@^1.16.2" \
  "@react-navigation/elements@^2.5.2" \
  "@react-navigation/stack@^7.4.2" \
  "react-native-bootsplash@^6.3.9" \
  "react-native-orientation-locker@^1.7.0" \
  "react-native-permissions@^5.4.1" \
  "react-native-safe-area-context@^5.5.2" \
  "react-native-screens@^4.11.1"
```

</details>

### Step 3: Platform Setup

<details>
<summary><strong>🍎 iOS Setup</strong></summary>

```bash
cd ios && pod install && cd ..
```

Add to `ios/YourProject/Info.plist`:
```xml
<key>NSMicrophoneUsageDescription</key>
<string>This app needs microphone access for voice messages</string>
<key>NSSpeechRecognitionUsageDescription</key>
<string>This app uses speech recognition for voice-to-text</string>
<key>NSPhotoLibraryUsageDescription</key>
<string>This app needs photo library access for attachments</string>
<key>NSCameraUsageDescription</key>
<string>This app needs camera access for photos</string>
```

</details>

<details>
<summary><strong>🤖 Android Setup</strong></summary>

Add to `android/app/src/main/AndroidManifest.xml`:
```xml
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.CAMERA" />

<!-- Recommended for Android 11+ (API 30+) web links resolution -->
<queries>
    <intent>
        <action android:name="android.intent.action.VIEW" />
        <data android:scheme="https" />
    </intent>
</queries>
```

</details>

---

## 🎯 Basic Usage

### Simple Integration

```tsx
import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import KoreChat, { BotConfigModel, ThemeProvider } from '@govardhanboli/rn-kore-bot-sdk-v79';

const App = () => {
  const botConfig: BotConfigModel = {
    botId: 'st-12345678-1234-1234-1234-123456789012',
    chatBotName: 'My Assistant',
    serverUrl: 'https://bots.kore.ai',
    brandingAPIUrl: 'https://bots.kore.ai',
    customerId: 'your-customer-id',
    clientId: 'your-client-id',
    clientSecret: 'your-client-secret',
    identity: 'your-user-identity',
    isAnonymous: false,
    isPlatform: true,
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <KoreChat
        botConfig={botConfig}
        onListItemClick={handleListItemClick}
        onHeaderActionsClick={handleHeaderAction}
      />
    </SafeAreaView>
  );
};

const handleListItemClick = (item: any) => {
  console.log('📋 List item selected:', item);
};

const handleHeaderAction = (action: any) => {
  console.log('⚡ Header action triggered:', action);
};

export default App;
```

---

## 🎨 Customization

### Theme Customization

```tsx
import { ThemeProvider } from '@govardhanboli/rn-kore-bot-sdk-v79';

const customTheme = {
  primaryColor: '#007AFF',
  secondaryColor: '#5856D6',
  backgroundColor: '#F2F2F7',
  textColor: '#000000',
  borderColor: '#C7C7CC',
  // Add more theme properties
};

const App = () => (
  <ThemeProvider theme={customTheme}>
    <KoreChat botConfig={botConfig} />
  </ThemeProvider>
);
```

### Custom Templates

```tsx
import { CustomTemplate } from '@govardhanboli/rn-kore-bot-sdk-v79';

const MyCustomButton = new CustomTemplate({
  templateType: 'custom-button',
  render: (data, onAction) => (
    <TouchableOpacity
      style={styles.customButton}
      onPress={() => onAction(data.action)}
    >
      <Text>{data.title}</Text>
    </TouchableOpacity>
  ),
});

<KoreChat
  botConfig={botConfig}
  templateInjection={new Map([
    ['custom-button', MyCustomButton]
  ])}
/>
```

### Custom Font Family (Host App Font Override)

By default, the SDK uses the font family defined in your Kore.ai Bot Branding configuration (`theme.v3.body.font.family`, falling back to `Inter`).

You can override the branding API font family globally and use your host application's typography by passing the `fontFamily` prop to `<KoreChat>`:

```tsx
<KoreChat
  botConfig={botConfig}
  fontFamily="DM Sans" // <-- Root application font override
  navigation={navigation}
/>
```

#### How it Works:
1. **Immediate Fallback**: In the constructor and lifecycle, `TEMPLATE_STYLE_VALUES.FONT_FAMILY` is immediately set to the specified `fontFamily`.
2. **Branding API Override**: When the bot platform returns the branding theme payload (`getThemeAPI`), the SDK injects `data.v3.body.font.family = fontFamily`.
3. **Global Propagation**: All message bubbles, composer text, bot responses, buttons, cards, list templates, and confirmation dialogs automatically inherit the specified font.

---

## 🛡️ Host App Setup for a Stable Chat

The SDK catches errors inside the chat screen, button taps and your `on…` / `render…` callbacks, so they don't close your app. Callback errors are logged with `console.warn`. A few things have to be set up in the host app:

* **Login token:** `getJwtToken` should return a promise that resolves with a valid token within 30 seconds, and rejects if the login has expired. The chat then shows "Unable to connect" with **Try again**.
* **Logout:** call `resetSession()` when the user logs out.
* **Leaving the chat:** pass `navigation` or `onClose`. The SDK never exits the app: if there is no screen to go back to, the header buttons keep the chat open, and the Android back button is left to your app.
* **iOS permissions:** add every `UsageDescription` key from [Platform Setup](#step-3-platform-setup). iOS closes an app that opens the camera, microphone or speech recognition without them.
* **Android with `react-native-screens`:** follow that library's `MainActivity` setup (`super.onCreate(null)`). Without it, the app can crash when Android restores it after closing it in the background.

---

## 🧭 App Navigation (ChatBot to Root Application)

The SDK provides built-in support for the `internal_app_navigation` template. It renders a title message and one or more full-width action buttons that navigate the user from the SDK ChatBot directly to a target screen in the root host application.

### 🛠️ Root App Integration

#### 1. Default Integration (Zero Code Changes Required)

If your root application already renders `<KoreChat />` with your existing React Navigation `navigation` prop:

```tsx
<KoreChat
  botConfig={botConfig}
  navigation={navigation}
/>
```

**No changes are needed.** The SDK automatically handles the transition using the existing `navigation` prop:
* **Deep Link URL (contains `://`):** If the bot sends a deep link URL (e.g. `"myapp://profile"`), the SDK opens it using `Linking.openURL(navigationUrl)`.
* **Screen Route Name:** If the bot sends a screen route name (e.g. `"SettingsScreen"`), the SDK navigates directly using `navigation.navigate(navigationUrl, { data: item })`.

#### 2. Optional Custom Callback Integration

If the root app developers prefer custom control over the transition (such as closing a modal first, switching a bottom tab, or triggering analytics), they can supply the `onAppNavigation` callback prop:

```tsx
import KoreChat from '@govardhanboli/rn-kore-bot-sdk-v79';
import { Linking } from 'react-native';

export default function ChatScreen({ navigation }) {
  const handleAppNavigation = (navigationUrl: string, item: any) => {
    // Takes the dynamic URL/route directly from the template JSON:
    if (navigationUrl.includes('://')) {
      Linking.openURL(navigationUrl).catch(err => {
        console.warn('Could not open navigation URL:', navigationUrl, err);
      });
    } else {
      navigation.navigate(navigationUrl, { data: item });
    }
  };

  return (
    <KoreChat
      botConfig={botConfig}
      navigation={navigation}
      onAppNavigation={handleAppNavigation}
    />
  );
}
```

---

## 🔗 External Links & Custom URL Handling

The SDK automatically detects and renders formatted markdown links (e.g., `[Google](https://www.google.com)`), plain URLs (e.g., `https://kore.ai`, `www.google.com`), and URL action buttons across chat templates.

By default, tapping an external link opens the destination in the device's default browser (`Linking.openURL`). To intercept external link clicks and handle them in your root host application instead (e.g., opening an in-app WebView, enforcing domain allowlists, or routing conditionally), pass the **`onExternalLinkClick`** callback prop to `<KoreChat />`:

* **When `onExternalLinkClick` is NOT provided:** The SDK uses its default behavior (`Linking.openURL`) to open the link in the browser.
* **When `onExternalLinkClick` IS provided:** Default SDK URL opening stops completely, and your callback receives the normalized full URL and metadata so your root app decides what to do with it.

### 🚪 Confirmation Drawer (`?alert=y`)

Add `alert=y` (case-insensitive) to a web link's query string to show a "Leaving the app" bottom drawer before the link opens, e.g. `https://www.google.com/?alert=y`. The drawer shows the link's domain (`google.com`) in the title and the full URL (`https://www.google.com`) in the description.

* **Continue in browser** closes the drawer and opens the link as described above, including `onExternalLinkClick` when provided. The `alert=y` parameter is removed from the URL first.
* **Go back** or **X** closes the drawer without opening the link.

### 🛠️ Callback Integration Example

```tsx
import React from 'react';
import { Linking } from 'react-native';
import KoreChat from '@govardhanboli/rn-kore-bot-sdk-v79';

export default function ChatScreen({ navigation }) {
  const handleExternalLinkClick = (url: string, item?: any) => {
    // Full normalized URL is provided (e.g., "https://www.google.com")
    console.log('External link clicked:', url, item);

    if (url.includes('yourdomain.com')) {
      // Example: open trusted domains in an in-app WebView screen
      navigation.navigate('InAppWebView', { url, title: item?.title });
    } else {
      // Or launch external browser from the root app
      Linking.openURL(url).catch(err =>
        console.warn('Could not open web URL:', url, err),
      );
    }
  };

  return (
    <KoreChat
      botConfig={botConfig}
      navigation={navigation}
      onExternalLinkClick={handleExternalLinkClick}
    />
  );
}
```

### 💡 Android 11+ Package Visibility (If Opening Browser from Host App)

If your host app (or default SDK fallback) uses `Linking.openURL` / `Linking.canOpenURL` for `https://` / `http://` links on Android 11+ (API Level 30+), add `<queries>` to your `android/app/src/main/AndroidManifest.xml`:

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    ...
    <!-- Recommended for Android 11+ (API 30+) Package Visibility for Web Links -->
    <queries>
        <intent>
            <action android:name="android.intent.action.VIEW" />
            <data android:scheme="https" />
        </intent>
        <intent>
            <action android:name="android.intent.action.VIEW" />
            <data android:scheme="http" />
        </intent>
    </queries>
    ...
</manifest>
```

> [!NOTE]
> * **Cleartext Traffic**: Android 9+ (API 28+) blocks unencrypted HTTP (`http://`) traffic in release builds by default. Ensure all URLs provided by the bot use secure `https://`.
> * **Fallback Handling**: When `onExternalLinkClick` is omitted, the SDK automatically falls back to `Linking.openURL` even if `<queries>` is not declared in AndroidManifest.

---

## 🔄 Session Management & Host App Logout (`resetSession`)

When the user navigates away or minimizes the chatbot, the SDK preserves chat history and keeps the WebSocket open for seamless resumption. 

However, when a user **logs out** of your root application (especially while chat is minimized in the background), you should call `resetSession()` so the next logged-in user does not inherit the previous user's WebSocket connection or cached conversation history.

Calling `resetSession()`:
1. Clears the minimized state flag and cached chat messages.
2. Disconnects the active WebSocket connection and clears stored JWT / auth / custom data.
3. Clears any cached branding theme state so the next login starts completely fresh.

### 🛠️ Usage on Logout

You can invoke `resetSession()` from anywhere in your host app—even when `<KoreChat />` is currently unmounted:

```tsx
import KoreChat, { resetSession, KoreBotClient } from '@govardhanboli/rn-kore-bot-sdk-v79';

const handleUserLogout = async () => {
  // Recommended: top-level helper
  resetSession();

  // Equivalent alternatives:
  // KoreChat.resetSession();
  // KoreBotClient.getInstance().resetSession();

  navigation.reset({
    index: 0,
    routes: [{ name: 'LoginScreen' }],
  });
};
```

---

## 📚 API Reference

### KoreChat Component Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `botConfig` | `BotConfigModel` | ✅ | Bot configuration object |
| `navigation` | `any` | ❌ | React Navigation object for goBack() and root screen navigation |
| `onAppNavigation` | `(navigationUrl: string, item: any) => void` | ❌ | Callback for internal app navigation actions |
| `onExternalLinkClick` | `(url: string, item?: any) => void` | ❌ | Callback invoked with full URL when an external link is clicked; disables default SDK browser opening when provided |
| `onListItemClick` | `(item: any) => void` | ❌ | Callback for list item interactions |
| `onHeaderActionsClick` | `(action: any) => void` | ❌ | Callback for header action buttons |
| `templateInjection` | `Map<string, CustomTemplate>` | ❌ | Custom template injection map |
| `themeConfig` | `ThemeConfig` | ❌ | Custom theme configuration |
| `fontFamily` | `string` | ❌ | Custom font family override from root host app (e.g., 'DM Sans') |

### BotConfigModel Interface

```tsx
export interface BotConfigModel {
  // Required core fields
  botName: string;            // Bot display name
  botId: string;              // Bot identifier (e.g., 'st-xxxxxxxx-xxxx')
  botUrl: string;             // Kore.ai platform URL (e.g., 'https://bots.kore.ai')

  // Authentication: Pre-fetched static JWT token
  jwtToken?: string;          // Pre-fetched JWT string from your backend API

  // Authentication: Enterprise recommended dynamic token resolver
  getJwtToken?: () => Promise<string> | string; // Fresh token resolver called on connect & reconnect

  // Custom session context & user parameters (Kore.ai bot context)
  customData?: Record<string, any>; // Arbitrary custom data passed to Kore bot session context

  // Legacy STS fields (only needed if generating test tokens via Kore STS)
  clientId?: string;          // OAuth client ID
  clientSecret?: string;      // OAuth client secret
  identity?: string;          // User identity (e.g., email or user ID)
  jwtServerUrl?: string;      // STS server endpoint
  value_aud?: string;         // JWT audience (e.g., 'https://idproxy.kore.com/authorize')

  // UI & Feature flags
  isHeaderVisible?: boolean;  // Toggle chat header (default: true)
  isFooterVisible?: boolean;  // Toggle composer/input footer (default: true)
  isWebHook?: boolean;        // Webhook channel mode
  isAnonymous?: boolean;      // Anonymous user mode
  [key: string]: any;
}
```

### 🔑 Authentication Examples

#### 1. Dynamic Token Resolver with `getJwtToken` (Recommended for Enterprise)
JWT tokens typically expire after 15 to 60 minutes. Providing `getJwtToken` ensures that when the user's connection drops, Wi-Fi toggles, or the token expires, the SDK automatically calls your callback function to retrieve a fresh token and seamlessly reconnects without user disruption:

```tsx
import React from 'react';
import { View } from 'react-native';
import KoreChat, { BotConfigModel } from '@govardhanboli/rn-kore-bot-sdk-v79';

const botConfig: BotConfigModel = {
  botName: 'Corporate Bot',
  botId: 'st-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
  botUrl: 'https://bots.kore.ai',
  
  // Async callback: Invoked initially and automatically whenever the socket reconnects or refreshes
  getJwtToken: async () => {
    const response = await fetch('https://api.yourcompany.com/auth/kore-jwt', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer YOUR_APP_USER_SESSION_TOKEN',
      },
      body: JSON.stringify({
        userId: 'john.doe@company.com',
      }),
    });
    
    const data = await response.json();
    return data.jwtToken; // Returns Promise<string>
  },
};

const App = () => (
  <View style={{ flex: 1 }}>
    <KoreChat botConfig={botConfig} />
  </View>
);

export default App;
```

#### 2. Static Token with `jwtToken`
If your host application already fetches a JWT token before opening the chatbot screen:

```tsx
import React from 'react';
import { View } from 'react-native';
import KoreChat, { BotConfigModel } from '@govardhanboli/rn-kore-bot-sdk-v79';

const App = ({ userToken }: { userToken: string }) => {
  const botConfig: BotConfigModel = {
    botName: 'Corporate Bot',
    botId: 'st-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
    botUrl: 'https://bots.kore.ai',
    jwtToken: userToken, // Pre-fetched JWT token string
  };

  return (
    <View style={{ flex: 1 }}>
      <KoreChat botConfig={botConfig} />
    </View>
  );
};

export default App;
```

#### 3. Legacy STS Authentication (Development & Testing)
If generating tokens via Kore.ai STS endpoint:

```tsx
const botConfig: BotConfigModel = {
  botName: 'Test Bot',
  botId: 'st-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
  botUrl: 'https://bots.kore.ai',
  clientId: 'cs-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
  clientSecret: 'YOUR_CLIENT_SECRET',
  identity: 'user@example.com',
  jwtServerUrl: 'https://your-jwt-service.url',
  value_aud: 'https://idproxy.kore.com/authorize',
};
```

---

### 📦 Custom Data (`customData`)

You can pass custom parameters, user attributes, or enterprise session metadata to the Kore.ai bot using the `customData` property in `botConfig`. 

These parameters are automatically forwarded to Kore.ai in the **JWT Grant request**, **RTM connect request**, and **every WebSocket message**, making them immediately accessible within Kore.ai Bot Builder dialog tasks, script nodes, and bot context via:
- `context.session.BotUserSession.customData`
- `context.customData`
- `BotInfo.customData`

#### 1. Configuration in `botConfig` (React Native Style)
```tsx
import React from 'react';
import { View } from 'react-native';
import KoreChat, { BotConfigModel } from '@govardhanboli/rn-kore-bot-sdk-v79';

const botConfig: BotConfigModel = {
  botName: 'Digital Advocate',
  botId: 'st-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
  botUrl: 'https://bots.kore.ai',
  getJwtToken: async () => 'YOUR_JWT_TOKEN',

  // Custom data passed to Kore.ai bot session context
  customData: {
    planType: 'Commercial',
  },
};

const App = () => (
  <View style={{ flex: 1 }}>
    <KoreChat botConfig={botConfig} />
  </View>
);

export default App;
```

#### 2. Dynamic Runtime Updates with `setCustomData`
If your host application needs to update or add custom data dynamically after initialization (e.g., after a user logs in, switches accounts, or selects a claim):

```tsx
import { KoreBotClient } from '@govardhanboli/rn-kore-bot-sdk-v79';

// Dynamically merge new custom data into the active bot session
KoreBotClient.getInstance().setCustomData({
  detals: 'any info',
  userTier: 'general'
});

// Retrieve currently active custom data
const currentCustomData = KoreBotClient.getInstance().getCustomData();
console.log('Active customData:', currentCustomData);
```

### 🚀 Smart Lazy Loading System

The SDK features an intelligent lazy loading system that loads dependencies only when needed:

#### How It Works
```tsx
// ✅ Components load on-demand when first used
// ⚠️ Graceful fallbacks when dependencies are missing  
// 🔄 Automatic caching after first load
// 📊 Real-time loading indicators for better UX
```

#### Lazy Loading Components Available
```tsx
import { 
  LazySound, useLazySound,           // Audio playback
  LazyTTS, useLazyTTS,               // Text-to-speech
  LazyVoice, useLazyVoice,           // Voice recognition
  LazyPicker, useLazyPicker,         // Dropdowns/selections
  LazyDateTimePicker,                // Date/time pickers
  LazyVideo, useLazyVideo,           // Video playback
  LazyPopover, useLazyPopover,       // Popover menus
  LazyCommunications,                // Phone/SMS/email
  LazyParsedText,                    // Rich text parsing
} from '@govardhanboli/rn-kore-bot-sdk-v79';
```

#### Loading States & Fallbacks

| Component | Loading State | Fallback Behavior |
|-----------|---------------|------------------|
| **Audio** | "Loading audio..." | Silent mode |
| **Voice** | "Loading voice..." | Text input only |
| **Video** | "Loading video..." | Static thumbnail |
| **Picker** | "Loading options..." | Button selection |
| **Popover** | "Loading popover..." | Modal fallback |
| **Communications** | "Loading contacts..." | Basic device linking |

#### Console Logs for Debugging

```javascript
// ✅ Success logs
"LazySound: Sound module loaded successfully"
"LazyVoice: Voice recognition available"
"LazyTTS: Text-to-speech ready"

// ⚠️ Warning logs (non-breaking)
"LazySound: react-native-sound not installed, using fallback"
"LazyVoice: Voice module not available, hiding voice button"
"LazyVideo: Video player unavailable, showing static content"

// ℹ️ Info logs
"LazyPicker: Loading picker module..."
"LazyCommunications: Module cached, instant load"
```

### Error Handling

```tsx
import { BotException } from '@govardhanboli/rn-kore-bot-sdk-v79';

try {
  // Bot operations
} catch (error) {
  if (error instanceof BotException) {
    console.log('Bot error:', error.message);
  }
}
```

---

## 🔐 Permissions Setup

### 🎤 Voice Features

The SDK includes voice recognition and text-to-speech capabilities:

#### Permission Status Indicators

| Status | Description | Action Required |
|--------|-------------|-----------------|
| ✅ **Granted** | Voice features available | None |
| ⚠️ **Denied** | Voice button hidden | Check app settings |
| 🔄 **Not Requested** | Will prompt on first use | None |

#### Troubleshooting Voice Issues

<details>
<summary><strong>🔧 Common Voice Problems</strong></summary>

**Problem:** "Microphone permission denied"
**Solution:** 
1. Check Info.plist/AndroidManifest.xml permissions
2. Reset app permissions in device settings
3. Reinstall app to re-trigger permission prompts

**Problem:** Voice button not appearing
**Solution:**
1. Verify `@react-native-voice/voice` installation
2. Check native module linking
3. Rebuild project after adding permissions

</details>

### 📱 Console Logs for Debugging

```javascript
// ✅ Success logs
"Voice module loaded successfully"
"Microphone permission granted"

// ⚠️ Warning logs  
"Voice module not available"
"Microphone permission denied"
"Permissions module not available"
```

---

## 📱 Examples

### 🎯 Sample Application

Explore the complete implementation in the `/SampleApp` directory:

```bash
cd SampleApp
npm install
npx react-native run-ios    # or run-android
```

### 📋 Key Example Files

- `SampleApp/src/config/BotConfig.tsx` - Configuration setup
- `SampleApp/src/screens/Home/index.tsx` - Integration example
- `SampleApp/src/customTemplates/` - Custom template examples

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Setup

```bash
git clone https://github.com/gova150/npm-botsdk.git
cd npm-botsdk
npm install
```

### 🚀 Quick Commands

```bash
npm run test          # Run tests
npm run lint          # Lint code
npm run build         # Build library
npm run example       # Run example app
```

---

## 📋 **Complete Dependency Reference**

### 🔧 **Required Dependencies** (Always Install)
| Package | Version | Purpose | Size Impact |
|---------|---------|---------|-------------|
| `@react-native-async-storage/async-storage` | `^2.2.0` | Chat history, settings storage | Required |
| `@react-native-community/netinfo` | `^11.4.1` | Network connectivity detection | Required |
| `@react-native-community/slider` | `^5.0.1` | Audio/video progress controls | Required |
| `@react-navigation/native` | `^7.1.14` | Navigation framework | Required |
| `@react-navigation/stack` | `^7.4.2` | Stack navigation | Required |
| `axios` | `^1.10.0` | HTTP requests | Required |
| `dayjs` | `^1.11.13` | Date/time formatting | Required |
| `react-native-blob-util` | `^0.22.2` | File operations | Required |
| `react-native-gesture-handler` | `^2.27.2` | Touch gestures | Required |
| `react-native-linear-gradient` | `^2.8.3` | UI gradients | Required |
| `react-native-reanimated` | `3.18.0` | Animations | Required |
| `react-native-safe-area-context` | `^5.4.1` | Safe area handling | Required |
| `react-native-screens` | `^4.13.1` | Native screen optimization | Required |
| `react-native-svg` | `^15.12.1` | SVG icon rendering | Required |
| `react-native-vector-icons` | `^10.2.0` | Icon library | Required |
| `rn-kore-bot-socket-lib-v79` | `^0.0.7` | WebSocket communication | Required |

### ⚡ **Optional Dependencies** (Lazy-Loaded)
| Package | Version | Bundle Size | Features Enabled | Fallback Behavior |
|---------|---------|-------------|------------------|-------------------|
| **🎵 Audio & Voice** |
| `react-native-sound` | `^0.12.0` | ~40KB | Audio message playback | Silent mode |
| `@react-native-voice/voice` | `^3.2.4` | ~40KB | Voice-to-text input | Voice button hidden |
| `react-native-tts` | `^4.1.1` | ~45KB | Text-to-speech output | No TTS playback |
| **📅 Form Components** |
| `@react-native-picker/picker` | `^2.11.0` | ~25KB | Native dropdowns | Button selection |
| `@react-native-community/datetimepicker` | `^8.4.4` | ~30KB | Native date/time pickers | Text input |
| **📱 Communications** |
| `react-native-communications` | `^2.2.1` | ~15KB | Native phone/SMS/email | Basic device linking |
| **🎬 Media & Rich Content** |
| `react-native-video` | `^6.16.1` | ~60KB | Video message playback | Static thumbnails |
| `react-native-reanimated-carousel` | `^4.0.3` | ~55KB | Carousel templates | Vertical list |
| `react-native-parsed-text` | `^0.0.22` | ~15KB | Rich text with links | Plain text |
| `react-native-image-picker` | `^8.2.1` | ~50KB | Camera/gallery access | Upload disabled |
| `react-native-document-picker` | `^9.3.1` | ~35KB | File picker | Upload disabled |
| `react-native-fast-image` | `^8.6.3` | ~25KB | Optimized image loading | Basic Image component |
| **🎨 UI Enhancements** |
| `react-native-paper` | `^5.14.5` | ~30KB | Material Design components | Basic RN components |
| `react-native-popover-view` | `^6.1.0` | ~20KB | Popover menus | Modal fallback |
| `react-native-shadow-2` | `^7.1.0` | ~10KB | Advanced shadows | Basic shadows |
| `react-native-toast-message` | `^2.3.0` | ~15KB | Toast notifications | Alert fallback |

### 🎯 **Installation Templates**

**Minimal Chat (Base + 0KB):**
```bash
# Only required dependencies - maximum savings
```

**Basic Chat + Voice (Base + 85KB):**
```bash
npm install @react-native-voice/voice react-native-tts
```

**Chat + Media (Base + 170KB):**
```bash
npm install react-native-image-picker react-native-document-picker react-native-fast-image react-native-video
```

**Full Featured (Base + 380KB):**
```bash
# Install all optional dependencies
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
