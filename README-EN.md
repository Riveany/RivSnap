# rivsnap.git 📸

> Create beautiful code screenshots with one click - Copy to clipboard instantly!

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![VSCode](https://img.shields.io/badge/VSCode-1.85.0+-blue.svg)](https://code.visualstudio.com/)

---

## ✨ Features

### Core Features
- 📸 **Instant Code Screenshots** - Select code and create beautiful images in seconds
- 📋 **Copy to Clipboard** - One-click copy as actual image (not base64 text!)
- 💾 **Save as PNG** - Export high-quality PNG images
- � **Syntax Highlighting** - Supports all major programming languages via highlight.js

### Customization
- 🎨 **Beautiful Gradient Backgrounds** - Choose from stunning gradient presets
- 🔢 **Toggle Line Numbers** - Show/hide line numbers with one click
- 📝 **Toggle File Names** - Display or hide file names
- ⚙️ **Flexible Settings** - Customize via VSCode settings or UI controls
- 🎛️ **Live Preview** - See changes in real-time before saving

### User Experience
- ⚡ **Fast & Lightweight** - No heavy dependencies
- 🖱️ **Multiple Access Methods** - Keyboard shortcut, right-click menu, or command palette
- � **Production & Dev Modes** - Simple toggles for users, full controls for developers

---

## 🆚 Key Differences from CodeSnap

While inspired by CodeSnap, rivsnap.git has several unique features and approaches:

### Technical Implementation
- **CDN-Based Libraries** - Uses highlight.js and html2canvas via CDN for better reliability
- **Flexible Controls** - Toggle between simple buttons and full customization panel via settings
- **Modern Architecture** - Built with latest VSCode Extension API patterns

### User Interface
- **Dual Mode UI** - Production mode (simple toggles) vs. Developer mode (full controls)
- **Settings-Driven** - All customizations available through VSCode settings
- **Right-Click Integration** - Quick access via context menu

### Planned Features (Coming Soon)
- 📱 Multiple export formats (SVG, JPEG)
- 🎭 Custom theme presets
- 📐 Aspect ratio controls
- 🔗 Direct sharing to social media
- 🎨 Watermark support
- 📊 Batch processing multiple files

*Note: This is an independent implementation with different design choices. For the original CodeSnap experience, please use [CodeSnap](https://marketplace.visualstudio.com/items?itemName=adpyke.codesnap).*

---

## 🚀 Quick Start

### Method 1: Keyboard Shortcut (Fastest)
1. Select the code you want to snap
2. Press `Ctrl+Shift+S` (Windows/Linux) or `Cmd+Shift+S` (Mac)
3. Click **"📋 Copy to Clipboard"** or **"💾 Save as PNG"**

### Method 2: Right-Click Menu
1. Select code
2. Right-click on the selection
3. Choose **"rivsnap.git: Create Code Screenshot"**
4. Copy or save your snapshot

### Method 3: Command Palette
1. Select code
2. Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
3. Type **"rivsnap.git"** and press Enter

---

## 📦 Installation

### Option 1: From VSCode Marketplace (Recommended - Easiest!)

**The easiest way to install:**

1. Open VSCode
2. Go to Extensions panel (`Ctrl+Shift+X` or `Cmd+Shift+X`)
3. Search for **"rivsnap.git"**
4. Click **"Install"**
5. Done! Start using it right away

**OR** visit the [VSCode Marketplace](https://marketplace.visualstudio.com/items?itemName=Riveany.rivsnap.git) and click "Install"

---

### Option 2: Install from VSIX File

**If you have a `.vsix` file or want to install a specific version:**

#### Download VSIX
- Get the latest `.vsix` file from [GitHub Releases](https://github.com/Riveany/rivsnap.git/releases)

#### Install via VSCode UI
1. Open VSCode
2. Go to Extensions (`Ctrl+Shift+X`)
3. Click the `...` menu (top-right corner)
4. Select **"Install from VSIX..."**
5. Choose the downloaded `.vsix` file
6. Click **"Reload"** when prompted

#### Install via Command Line
```bash
code --install-extension rivsnap.git-1.0.0.vsix
```

#### Verify Installation
1. Open any code file
2. Select some code
3. Press `Ctrl+Shift+S` or right-click → **"rivsnap.git: Create Code Screenshot"**
4. You should see the snapshot preview!

---

### Option 3: Build from Source (For Developers)

**If you want to build the extension yourself:**

```bash
# Clone the repository
git clone https://github.com/Riveany/rivsnap.git.git
cd rivsnap.git

# Install dependencies
npm install

# Build VSIX package
npm install -g @vscode/vsce
vsce package
```

This will create `rivsnap.git-1.0.0.vsix` which you can install using Option 2 above.

---

### Option 4: Development Mode (For Testing & Contributing)

#### Prerequisites
- **Node.js** 20.x or higher
- **VSCode** 1.85.0 or higher
- **Git**

#### Step 1: Clone Repository
```bash
git clone https://github.com/yourusername/rivsnap.git.git
cd rivsnap.git
```

#### Step 2: Install Dependencies
```bash
npm install
```

#### Step 3: Compile TypeScript
```bash
npm run compile
```

#### Step 4: Run in Extension Development Host
1. Open the project in VSCode:
   ```bash
   code .
   ```
2. Press `F5` (or go to **Run > Start Debugging**)
3. A new VSCode window will open titled **"Extension Development Host"**
4. In this new window, test the extension:
   - Open any code file
   - Select code
   - Press `Ctrl+Shift+S`

#### Step 5: Make Changes (Optional)
1. Edit files in `src/` directory
2. Run `npm run compile` to rebuild
3. In the Extension Development Host window, press `Ctrl+R` to reload
4. Test your changes

#### Development Commands
```bash
# Compile TypeScript
npm run compile

# Watch for changes (auto-compile)
npm run watch

# Run linter
npm run lint

# Build VSIX package
vsce package
```

---

## ⚙️ Configuration

### Available Settings

Open VSCode Settings (`Ctrl+,`) and search for **"rivsnap.git"**:

```json
{
  "rivsnap.git.backgroundColor": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "rivsnap.git.showLineNumbers": true,
  "rivsnap.git.showFileName": true,
  "rivsnap.git.padding": 0,
  "rivsnap.git.borderRadius": 8,
  "rivsnap.git.fontSize": 14,
  "rivsnap.git.fontFamily": "Fira Code, Consolas, Monaco, monospace",
  "rivsnap.git.showControls": false
}
```

### Settings Reference

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `backgroundColor` | string | `linear-gradient(135deg, #667eea 0%, #764ba2 100%)` | Background color or gradient |
| `showLineNumbers` | boolean | `true` | Show line numbers in screenshots |
| `showFileName` | boolean | `true` | Show file name in screenshot |
| `padding` | number | `0` | Padding around code (in pixels) |
| `borderRadius` | number | `8` | Border radius of code container |
| `fontSize` | number | `14` | Font size for code |
| `fontFamily` | string | `Fira Code, Consolas, Monaco, monospace` | Font family for code |
| `showControls` | boolean | `false` | Show full customize controls panel |

### Show Controls Panel

By default, you'll see simple toggle buttons for line numbers and file name.

To enable the **full controls panel** for advanced customization:
1. Open Settings (`Ctrl+,`)
2. Search for **"rivsnap.git.showControls"**
3. Check the box (set to `true`)
4. Create a new snapshot to see the full controls

---

## 🎨 Background Presets

Try these beautiful gradient backgrounds in your settings:

```css
/* Purple Dream (Default) */
linear-gradient(135deg, #667eea 0%, #764ba2 100%)

/* Sunset */
linear-gradient(135deg, #f093fb 0%, #f5576c 100%)

/* Ocean Blue */
linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)

/* Forest */
linear-gradient(135deg, #0ba360 0%, #3cba92 100%)

/* Night Sky */
linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)

/* Fire */
linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)

/* Mint */
linear-gradient(135deg, #00b09b 0%, #96c93d 100%)

/* Peach */
linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)
```

---

## 🛠️ Project Structure

```
rivsnap.git/
├── src/
│   ├── extension.ts       # Extension entry point & command registration
│   └── webview.ts         # Webview panel manager & UI generation
├── out/                   # Compiled JavaScript (generated)
├── node_modules/          # Dependencies (generated)
├── package.json           # Extension manifest & configuration
├── tsconfig.json          # TypeScript configuration
├── .vscodeignore          # Files to exclude from VSIX package
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

---

## 🔧 Troubleshooting

### Extension doesn't appear in VSCode
- Make sure you installed the VSIX correctly
- Try reloading VSCode (`Ctrl+Shift+P` → "Reload Window")
- Check Extensions panel (`Ctrl+Shift+X`) to verify installation

### Clipboard copy doesn't work
- **Windows:** Requires PowerShell (built-in)
- **macOS:** Uses osascript (built-in)
- **Linux:** Requires `xclip` - install with: `sudo apt-get install xclip`

### Syntax highlighting not working
- Extension uses highlight.js via CDN
- Check your internet connection
- Try reloading the snapshot

### Controls panel not showing
- Check setting: `rivsnap.git.showControls` should be `true`
- If using default (`false`), you'll see toggle buttons instead

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### Reporting Bugs
1. Check existing [Issues](https://github.com/yourusername/rivsnap.git/issues)
2. Create a new issue with:
   - Clear description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable

### Suggesting Features
1. Open an issue with the **"enhancement"** label
2. Describe the feature and use case
3. Provide examples if possible

### Submitting Pull Requests
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Test thoroughly
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

---

## 📝 License

MIT License - feel free to use this extension in your projects!

See [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built with ❤️ using **VSCode Extension API**
- Syntax highlighting powered by **[highlight.js](https://highlightjs.org/)**
- Screenshot capture using **[html2canvas](https://html2canvas.hertzen.com/)**
- Heavily inspired by **[CodeSnap](https://marketplace.visualstudio.com/items?itemName=adpyke.codesnap)** - Thank you for the amazing inspiration!

---

## 👨‍💻 Author

**Riveany**

---

## ⚠️ Disclaimer

This extension is an **independent project** created for educational and personal use purposes. While heavily inspired by [CodeSnap](https://marketplace.visualstudio.com/items?itemName=adpyke.codesnap), this is a **separate implementation** and is **not affiliated with, endorsed by, or connected to** the original CodeSnap extension or its authors.

**Key Points:**
- This is a **learning project** to understand VSCode extension development
- The code was written independently, not copied from CodeSnap
- Uses different technical approaches (CDN-based highlight.js, html2canvas, etc.)
- If you need the official CodeSnap features, please use the original [CodeSnap extension](https://marketplace.visualstudio.com/items?itemName=adpyke.codesnap)

**Respect for Original Work:**
- Full credit and appreciation to the CodeSnap team for their amazing work
- This project exists to learn and experiment, not to compete or replace
- Users are encouraged to support the original CodeSnap extension

If there are any concerns from the original CodeSnap authors, please contact me and I will address them immediately.

---

## 📧 Support

Need help? Have questions?

- 📖 Check this README
- 🐛 [Report Issues](https://github.com/yourusername/rivsnap.git/issues)
- 💬 [Discussions](https://github.com/yourusername/rivsnap.git/discussions)

---

**Enjoy creating beautiful code screenshots! 📸✨**

Made with 💜 by Riveany
