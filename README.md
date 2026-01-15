# 🛡️ Opera GX Download Blocker

A lightweight Chrome extension that automatically blocks unwanted Opera GX installer downloads.

## ✅ Features

- 🚫 **Blocks Opera GX downloads instantly** - Stops downloads before they complete
- 📢 **Desktop notifications** - Get notified when a download is blocked
- 🔍 **Smart detection** - Matches filename and URL patterns
- ⚡ **Zero configuration** - Works immediately after installation
- 🪶 **Lightweight** - No background impact, only activates when downloads occur

## 🔧 Installation

### Method 1: Load Unpacked (Developer Mode)

1. **Open Chrome Extensions Page**
   - Navigate to `chrome://extensions/`
   - Or click Menu (⋮) → Extensions → Manage Extensions

2. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

3. **Load the Extension**
   - Click "Load unpacked"
   - Select the `opera-gx-blocker` folder
   - The extension will appear in your extensions list

4. **Verify Installation**
   - You should see "Opera GX Download Blocker" in your extensions
   - The shield icon indicates it's active

### Method 2: Drag and Drop (If Packaged)

1. Package the extension as a `.zip` file
2. Drag and drop onto `chrome://extensions/`

## 🎯 How It Works

The extension monitors all downloads in real-time using Chrome's `downloads` API.

**Detection Rules:**

The extension blocks downloads if the **filename** or **URL** contains:
- `operagx`
- `opera_gx`
- `operagxsetup`
- `opera-gx`
- `gx-cdn`

**Actions Taken:**
1. ✋ Cancels the download immediately
2. 🗑️ Removes it from download history
3. 📬 Shows a notification

## 🧪 Testing

To test if the extension works:

1. Visit a website that tries to download Opera GX
2. Watch for the notification: "🛡️ Download Blocked"
3. Check your Downloads folder - the file should NOT appear

## 🔐 Privacy & Security

- ✅ **No data collection** - Everything happens locally
- ✅ **Minimal permissions** - Only uses `downloads` and `notifications`
- ✅ **Open source** - All code is visible and auditable
- ✅ **No network requests** - Extension never connects to the internet

## 📋 Required Permissions

- `downloads` - To monitor and cancel downloads
- `notifications` - To alert you when downloads are blocked

## 🛠️ Customization

To modify detection rules, edit `background.js`:

```javascript
const blockedKeywords = [
  "operagx",
  "opera_gx",
  "operagxsetup",
  // Add more keywords here
];
```

## 🐛 Troubleshooting

**Extension not blocking downloads?**
- Make sure it's enabled in `chrome://extensions/`
- Check that notifications are allowed for Chrome
- Try reloading the extension

**Getting too many notifications?**
- This means it's working! Sites are trying to download Opera GX

## 🚀 Advanced Features (Optional)

Want to enhance this extension? You can add:

- ⚙️ **Settings page** - Toggle blocking on/off, manage whitelists
- 📊 **Statistics** - Track how many downloads were blocked
- 🎨 **Custom UI** - Badge counter showing blocked downloads
- 🌐 **Block all .exe files** - Enhanced protection mode
- 📝 **Log viewer** - See history of blocked attempts

## 💡 Compatible With

- ✅ Google Chrome
- ✅ Microsoft Edge (Chromium)
- ✅ Brave Browser
- ✅ Vivaldi
- ✅ Any Chromium-based browser

## 📄 License

Free to use, modify, and distribute.

## ⚠️ Disclaimer

This extension blocks downloads based on filename and URL patterns. It cannot:
- Stop Opera GX if already installed
- Block installers launched outside the browser
- Control system-level installations

---

**Made to protect users from unwanted browser installs** 🛡️
