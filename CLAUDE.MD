# CLAUDE.MD - AdaSnapCode (RivSnap) VS Code Extension

**Last Updated:** 2025-12-29
**Extension Version:** 1.0.0
**Author:** Claude Sonnet 4.5

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Recent Changes & Fixes](#recent-changes--fixes)
3. [Architecture](#architecture)
4. [Key Features](#key-features)
5. [Technical Implementation](#technical-implementation)
6. [Mixed Language Support](#mixed-language-support)
7. [Development Guide](#development-guide)
8. [Troubleshooting](#troubleshooting)
9. [Future Improvements](#future-improvements)

---

## Project Overview

**AdaSnapCode** (display name: RivSnap) is a VS Code extension that creates beautiful, shareable code snapshots with syntax highlighting. Users can select code, press `Ctrl+Shift+S`, and generate a styled PNG image perfect for sharing on social media, documentation, or presentations.

### Repository Information
- **GitHub:** https://github.com/Riveany/rivsnap
- **License:** MIT
- **Minimum VS Code Version:** 1.85.0
- **Language:** TypeScript
- **Main Dependencies:** highlight.js (^11.9.0)

### Key Capabilities
- Syntax highlighting for 30+ programming languages
- Mixed language support (PHP+HTML, HTML+JavaScript, etc.)
- Customizable backgrounds (gradients, solid colors)
- Line numbers with actual code line positions
- Clipboard copy and file save functionality
- Real-time preview with live editing controls
- Cross-platform clipboard support (Windows, macOS, Linux)

---

## Recent Changes & Fixes

### 2025-12-29: Fixed PHP + HTML/JS Capture Issue

**Problem Identified:**
The extension was unable to properly highlight mixed-language files (PHP+HTML, HTML+JavaScript) because it was forcing single-language syntax highlighting on inherently multi-language content.

**Root Cause:**
- Line 30 in `extension.ts`: Direct pass-through of VS Code's `languageId` without mapping
- Line 572 in `webview.ts`: Using `hljs.highlight(code, { language: language })` forced single-language mode
- No fallback mechanism for language detection failures
- No support for auto-detection of mixed content

**Solution Implemented:**

1. **Language Mapping System** (`extension.ts` lines 32-66)
   - Created a comprehensive language mapping table
   - Maps VS Code language IDs to highlight.js language names
   - Special handling for PHP files with `php-template` marker
   - Supports 30+ languages including aliases (jsx→javascript, tsx→typescript)

2. **Smart Syntax Highlighting** (`webview.ts` lines 556-583)
   - New `highlightCode()` function with multi-language support
   - PHP templates use `hljs.highlightAuto()` with ['php', 'html', 'javascript', 'css']
   - HTML files auto-detect embedded scripts and PHP
   - Graceful fallback to auto-detection on language detection failures
   - Error handling with console logging for debugging

3. **Updated UI Handlers**
   - Fixed `updatePreview()` function (lines 585-618)
   - Updated toggle button handler (lines 652-686)
   - Both now use the new `highlightCode()` function

**Impact:**
- PHP files with embedded HTML/JavaScript now highlight correctly
- HTML files with embedded scripts/PHP now properly highlight
- More robust error handling prevents extension crashes
- Better developer experience with fallback mechanisms

---

## Architecture

### Project Structure

```
AdaSnapCode/
├── src/
│   ├── extension.ts          (105 lines) - Extension entry point
│   └── webview.ts            (750 lines) - Webview panel & UI
├── out/                      - Compiled JavaScript output
├── package.json              - Extension manifest
├── tsconfig.json             - TypeScript configuration
├── icon.png                  - Extension icon
├── README.md / README-EN.md / README-TH.md
└── .vscode/
    ├── launch.json           - Debug configuration
    └── tasks.json            - Build tasks
```

### Key Files

| File | Lines | Purpose |
|------|-------|---------|
| `src/extension.ts` | 105 | Command registration, code extraction, language mapping |
| `src/webview.ts` | 750 | Webview HTML generation, syntax highlighting, image capture |
| `package.json` | 120 | Extension metadata, commands, settings, dependencies |

### Data Flow

```
User Selects Code
    ↓
Command: rivsnap.snap (Ctrl+Shift+S)
    ↓
extension.ts
    - Extract selected text
    - Get VS Code languageId
    - Apply language mapping
    - Extract filename & line numbers
    - Read configuration settings
    - Create CodeData object
    ↓
webview.ts
    - Generate HTML with embedded code
    - Load highlight.js from CDN
    - Apply syntax highlighting (with mixed language support)
    - Render preview with customizable styling
    ↓
User Actions
    - Copy to Clipboard → html2canvas → PNG → OS clipboard
    - Save as PNG → html2canvas → PNG → File system
```

---

## Key Features

### 1. Syntax Highlighting

**Library:** highlight.js v11.9.0 (loaded from CDN)
**Theme:** github-dark
**Supported Languages:** 30+

#### Language Support Table

| VS Code ID | highlight.js Mapping | Notes |
|------------|---------------------|-------|
| `php` | `php-template` | Auto-detects embedded HTML/JS |
| `html` | `html` | Auto-detects embedded PHP/JS |
| `javascript` | `javascript` | Standard JS |
| `jsx` | `javascript` | React JSX |
| `typescript` | `typescript` | Standard TS |
| `tsx` | `typescript` | React TSX |
| `python` | `python` | Python 3+ |
| `java` | `java` | Java |
| `c` | `c` | C language |
| `cpp` | `cpp` | C++ |
| `csharp` | `csharp` | C# |
| `go` | `go` | Golang |
| `rust` | `rust` | Rust |
| `css` / `scss` | `css` / `scss` | Stylesheets |
| `json` | `json` | JSON |
| `xml` | `xml` | XML |
| `yaml` | `yaml` | YAML |
| `markdown` | `markdown` | Markdown |
| `sql` | `sql` | SQL |
| `shell` / `bash` | `bash` | Shell scripts |
| `powershell` | `powershell` | PowerShell |
| `ruby` | `ruby` | Ruby |
| `swift` | `swift` | Swift |
| `kotlin` | `kotlin` | Kotlin |
| `dart` | `dart` | Dart |
| `vue` | `html` | Vue templates |

**Fallback Mechanism:**
If a language is not recognized or highlighting fails, the extension uses `hljs.highlightAuto()` to automatically detect the language.

### 2. Mixed Language Support

**Automatically Handles:**
- PHP with embedded HTML (`<?php ?>` tags)
- HTML with embedded JavaScript (`<script>` tags)
- HTML with embedded CSS (`<style>` tags)
- HTML with embedded PHP
- Vue single-file components

**Implementation:**
Uses `hljs.highlightAuto(code, [languages])` with appropriate language hints to detect and highlight multiple syntaxes within one code block.

### 3. Customization Options

**Available Settings (rivsnap.\*):**

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `backgroundColor` | string | `linear-gradient(135deg, #667eea 0%, #764ba2 100%)` | Background gradient or solid color |
| `showLineNumbers` | boolean | `true` | Display line numbers |
| `padding` | number | `0` | Padding around snapshot (px) |
| `borderRadius` | number | `8` | Border radius of code container (px) |
| `fontSize` | number | `14` | Font size for code (px) |
| `fontFamily` | string | `Fira Code, Consolas, Monaco, monospace` | Font family for code |
| `showFileName` | boolean | `true` | Show filename in header |
| `showControls` | boolean | `false` | Show dev mode controls |

**Default Gradient Presets:**
- Purple Dream (default): `#667eea → #764ba2`
- Sunset: `#ff6a00 → #ee0979`
- Ocean Blue: `#2e3192 → #1bffff`
- Forest: `#56ab2f → #a8e063`
- Night Sky: `#141e30 → #243b55`
- Fire: `#f12711 → #f5af19`
- Mint: `#00b09b → #96c93d`
- Peach: `#ed4264 → #ffedbc`

### 4. User Interface

**Two Modes:**

1. **Production Mode** (default, `showControls: false`)
   - Action buttons always visible:
     - Copy to Clipboard
     - Save as PNG
   - Toggle buttons for:
     - Line Numbers (🔢)
     - File Name (📄)

2. **Dev Mode** (`showControls: true`)
   - Full customization panel with:
     - Background color input
     - Padding slider (0-100px)
     - Border radius slider (0-50px)
     - Font size slider (8-32px)
     - Line numbers checkbox
     - File name checkbox
   - Action buttons
   - Real-time preview updates

**Code Header:**
- macOS-style window controls (red/yellow/green dots)
- File name display (toggleable)
- Dark theme (#2d2d2d background)

### 5. Image Capture & Export

**Technology:** html2canvas v1.4.1 (loaded dynamically from CDN)

**Capture Configuration:**
```javascript
html2canvas(snapshot, {
    backgroundColor: null,  // Transparent, uses CSS background
    scale: 2,              // 2x resolution (Retina-quality)
    logging: false,        // Suppress console logs
    useCORS: true         // Allow cross-origin resources
})
```

**Export Options:**

1. **Copy to Clipboard**
   - Windows: PowerShell + System.Windows.Forms.Clipboard
   - macOS: osascript (POSIX file → clipboard)
   - Linux: xclip with image/png mime type
   - Creates temporary file, copies, then auto-deletes

2. **Save as PNG**
   - Opens file save dialog
   - Saves directly to chosen location
   - Success notification with file path

---

## Mixed Language Support

### How It Works

The extension now uses a smart detection system for mixed-language files:

#### 1. Language Identification (`extension.ts`)

```typescript
const languageMap: { [key: string]: string } = {
    'php': 'php-template',  // Special marker
    'html': 'html',         // Will trigger auto-detection
    // ... other languages
};
```

#### 2. Smart Highlighting (`webview.ts`)

```typescript
function highlightCode(code, language) {
    if (language === 'php-template') {
        // Multi-language detection for PHP files
        return hljs.highlightAuto(code, ['php', 'html', 'javascript', 'css']).value;
    }

    if (language === 'html') {
        // Check for embedded scripts/PHP in HTML
        return hljs.highlightAuto(code, ['html', 'javascript', 'css', 'php']).value;
    }

    // Single language with fallback
    try {
        return hljs.highlight(code, { language: language }).value;
    } catch (e) {
        return hljs.highlightAuto(code).value;
    }
}
```

### Supported Mixed Scenarios

1. **PHP Templates** (`.php` files)
   ```php
   <!DOCTYPE html>
   <html>
   <head>
       <style>
           body { background: #fff; }  // CSS highlighted
       </style>
   </head>
   <body>
       <?php
           echo "Hello World";  // PHP highlighted
       ?>
       <script>
           console.log("test");  // JavaScript highlighted
       </script>
   </body>
   </html>
   ```

2. **HTML with Embedded JavaScript**
   ```html
   <div id="app">
       <script>
           function init() {  // JavaScript highlighted
               document.getElementById('app').innerHTML = 'Hello';
           }
       </script>
   </div>
   ```

3. **HTML with PHP**
   ```html
   <h1><?php echo $title; ?></h1>  // Both HTML and PHP highlighted
   ```

### Error Handling

- If auto-detection fails, falls back to single-language highlighting
- Console error logging for debugging
- Never crashes the extension
- Always displays some form of highlighted code

---

## Technical Implementation

### Extension Activation

**File:** `src/extension.ts`
**Function:** `activate(context: vscode.ExtensionContext)`

1. Registers command `rivsnap.snap`
2. Gets active text editor
3. Extracts selection or shows warning
4. Applies language mapping
5. Creates CodeData object with config
6. Opens webview panel

### Webview Panel Management

**File:** `src/webview.ts`
**Class:** `SnapWebviewPanel`

**Singleton Pattern:**
- Reuses existing panel if available
- Creates new panel only when needed
- Properly disposes resources on close

**Message Handling:**
- `copyToClipboard`: Converts dataUrl → Buffer → temp file → OS clipboard
- `saveImage`: Converts dataUrl → Buffer → file system
- `error`: Displays error notification

### Clipboard Operations

**Cross-Platform Commands:**

**Windows:**
```powershell
Add-Type -AssemblyName System.Windows.Forms;
[System.Windows.Forms.Clipboard]::SetImage(
    [System.Drawing.Image]::FromFile('path')
)
```

**macOS:**
```bash
osascript -e 'set the clipboard to (read (POSIX file "path") as JPEG picture)'
```

**Linux:**
```bash
xclip -selection clipboard -t image/png -i "path"
```

**Process:**
1. Convert base64 PNG dataUrl to Buffer
2. Write to temporary file in `os.tmpdir()`
3. Execute OS-specific clipboard command
4. Delete temporary file (with error handling)
5. Show success/error notification

### Content Security Policy

```html
<meta http-equiv="Content-Security-Policy" content="
    default-src 'none';
    style-src ${webview.cspSource} 'unsafe-inline' https://cdnjs.cloudflare.com;
    script-src ${webview.cspSource} 'unsafe-inline' https://cdnjs.cloudflare.com;
    img-src ${webview.cspSource} data:;
    font-src https://cdnjs.cloudflare.com;
">
```

**Security Considerations:**
- Allows CDN resources only from cdnjs.cloudflare.com
- Allows inline styles (required for dynamic styling)
- Allows inline scripts (required for webview communication)
- Allows data URIs for images (canvas → PNG conversion)
- HTML is properly escaped to prevent XSS

### HTML Escaping

**Location:** `webview.ts` lines 168-173

```typescript
const escapedCode = codeData.code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
```

**Purpose:** Prevents XSS attacks by escaping all HTML entities before inserting code into the webview.

---

## Development Guide

### Prerequisites

- Node.js 16+
- npm or yarn
- VS Code 1.85.0+
- TypeScript 5.3+

### Setup

```bash
# Clone the repository
git clone https://github.com/Riveany/rivsnap.git
cd rivsnap

# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Watch mode (auto-compile on changes)
npm run watch
```

### Debug Extension

1. Open project in VS Code
2. Press `F5` (or Run → Start Debugging)
3. A new VS Code window opens with extension loaded
4. Select code and press `Ctrl+Shift+S` to test

### Project Structure

```typescript
// src/extension.ts
export function activate(context: vscode.ExtensionContext) {
    // Extension entry point
}

// src/webview.ts
export interface CodeData {
    code: string;
    language: string;
    // ... other properties
}

export class SnapWebviewPanel {
    public static createOrShow(extensionUri: vscode.Uri, codeData: CodeData) {
        // Create or reveal webview
    }
}
```

### Build & Package

```bash
# Compile
npm run compile

# Package as VSIX
vsce package

# Publish to VS Code Marketplace
vsce publish
```

### Testing

**Manual Testing Checklist:**

- [ ] Test with PHP + HTML code
- [ ] Test with HTML + JavaScript code
- [ ] Test with pure JavaScript/TypeScript
- [ ] Test with Python, Java, C++
- [ ] Test line numbers toggle
- [ ] Test file name toggle
- [ ] Test clipboard copy (Windows/macOS/Linux)
- [ ] Test save as PNG
- [ ] Test with different background colors
- [ ] Test with custom padding/border radius
- [ ] Test with different font sizes
- [ ] Test with long code selections
- [ ] Test error handling (no selection, invalid language)

---

## Troubleshooting

### Issue: PHP + HTML not highlighting correctly

**Solution (FIXED):**
This was the main issue fixed in the 2025-12-29 update. The extension now uses `php-template` marker and `hljs.highlightAuto()` for mixed content.

**Verify Fix:**
1. Select PHP code with HTML
2. Press `Ctrl+Shift+S`
3. Check if both PHP and HTML syntax are highlighted with different colors

### Issue: "Failed to copy to clipboard"

**Causes:**
- **Windows:** PowerShell execution policy or missing System.Windows.Forms
- **macOS:** osascript permissions
- **Linux:** xclip not installed

**Solutions:**
- **Windows:** Run PowerShell as admin and execute `Set-ExecutionPolicy RemoteSigned`
- **macOS:** Grant VS Code accessibility permissions in System Preferences
- **Linux:** Install xclip: `sudo apt-get install xclip` (Ubuntu/Debian)

### Issue: "Failed to load html2canvas"

**Cause:** No internet connection or CDN blocked

**Solution:**
- Ensure internet connectivity
- Check firewall/proxy settings
- Whitelist cdnjs.cloudflare.com

### Issue: No syntax highlighting

**Causes:**
- Unknown language
- CDN failed to load highlight.js

**Solutions:**
- Check if language is in supported list
- Verify internet connection
- Check browser console for errors (in webview dev tools)

### Issue: Extension not activating

**Solutions:**
1. Check VS Code version (must be 1.85.0+)
2. Reinstall extension
3. Check output panel: View → Output → select "RivSnap" or "AdaSnapCode"
4. Look for activation errors

### Debug Mode

To enable detailed logging:

1. Open Command Palette (`Ctrl+Shift+P`)
2. Type "Developer: Show Logs"
3. Select "Extension Host"
4. Trigger extension command
5. Check console output for errors

---

## Future Improvements

### Planned Features

1. **Offline Support**
   - Bundle highlight.js and html2canvas locally
   - Remove CDN dependency
   - Faster loading times

2. **Additional Language Support**
   - Elixir, Clojure, Haskell
   - Assembly languages
   - Domain-specific languages (GraphQL, WASM)

3. **Enhanced Customization**
   - More theme options (Dracula, Monokai, Solarized)
   - Custom color pickers for syntax elements
   - Font weight and line height adjustments
   - Shadow effects

4. **Export Formats**
   - SVG export (vector graphics)
   - PDF export
   - HTML export (for embedding)
   - Copy as HTML with inline styles

5. **Social Media Integration**
   - Twitter/X card optimization
   - Instagram story format
   - LinkedIn post format
   - Automatic resize for different platforms

6. **Advanced Features**
   - Diff highlighting (before/after code)
   - Multiple code blocks in one snapshot
   - Annotations and comments overlay
   - Highlighting specific lines

7. **Performance Improvements**
   - Lazy loading of dependencies
   - Caching of rendered previews
   - Reduced memory footprint

8. **Better Mixed Language Detection**
   - Template literal syntax highlighting (e.g., styled-components)
   - Better JSX/TSX support
   - Vue 3 Composition API syntax
   - Svelte component syntax

### Known Limitations

1. **CDN Dependency:**
   Requires internet for highlight.js and html2canvas. Offline bundling planned.

2. **Clipboard Format:**
   Some applications may not accept clipboard PNG format properly.

3. **Large Selections:**
   Very large code blocks (>10,000 lines) may cause performance issues during rendering.

4. **Language Detection:**
   Auto-detection may occasionally misidentify language in ambiguous edge cases.

5. **Font Support:**
   Custom fonts require system installation. Web fonts not yet supported in export.

---

## API Reference

### Commands

| Command | Keybinding | Description |
|---------|-----------|-------------|
| `rivsnap.snap` | `Ctrl+Shift+S` | Create code snapshot from selection |

### Configuration Schema

```json
{
  "rivsnap.backgroundColor": {
    "type": "string",
    "default": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    "description": "Background color or gradient for snapshot"
  },
  "rivsnap.showLineNumbers": {
    "type": "boolean",
    "default": true,
    "description": "Show line numbers in snapshot"
  },
  "rivsnap.padding": {
    "type": "number",
    "default": 0,
    "minimum": 0,
    "maximum": 100,
    "description": "Padding around snapshot in pixels"
  },
  "rivsnap.borderRadius": {
    "type": "number",
    "default": 8,
    "minimum": 0,
    "maximum": 50,
    "description": "Border radius of code container in pixels"
  },
  "rivsnap.fontSize": {
    "type": "number",
    "default": 14,
    "minimum": 8,
    "maximum": 32,
    "description": "Font size for code in pixels"
  },
  "rivsnap.fontFamily": {
    "type": "string",
    "default": "Fira Code, Consolas, Monaco, monospace",
    "description": "Font family for code"
  },
  "rivsnap.showFileName": {
    "type": "boolean",
    "default": true,
    "description": "Show file name in snapshot header"
  },
  "rivsnap.showControls": {
    "type": "boolean",
    "default": false,
    "description": "Show developer mode controls"
  }
}
```

---

## Contributing

### How to Contribute

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Make your changes
4. Test thoroughly
5. Commit: `git commit -m "feat: add my feature"`
6. Push: `git push origin feature/my-feature`
7. Create a Pull Request

### Commit Message Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, no logic change)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Build process or auxiliary tool changes

### Code Style

- Use TypeScript strict mode
- Follow VS Code API best practices
- Add JSDoc comments for public functions
- Use meaningful variable names
- Keep functions small and focused
- Handle errors gracefully

---

## License

MIT License - see LICENSE file for details

---

## Contact & Support

- **Issues:** https://github.com/Riveany/rivsnap/issues
- **Discussions:** https://github.com/Riveany/rivsnap/discussions
- **Email:** [Your Email]

---

## Changelog

### Version 1.0.0 (2025-12-29)

**Added:**
- Mixed language support for PHP+HTML, HTML+JS
- Language mapping system with 30+ languages
- Smart syntax highlighting with auto-detection fallback
- Comprehensive error handling

**Fixed:**
- PHP templates with embedded HTML/JavaScript now highlight correctly
- HTML files with embedded PHP/JavaScript now highlight correctly
- Extension no longer crashes on unknown languages
- Better handling of language detection failures

**Changed:**
- Updated `extension.ts` with language mapping table
- Refactored `webview.ts` syntax highlighting logic
- Improved toggle button handlers

**Technical:**
- New `highlightCode()` function in webview
- Uses `hljs.highlightAuto()` for mixed content
- Graceful fallback mechanisms
- Better TypeScript typing

---

## Acknowledgments

- highlight.js team for excellent syntax highlighting library
- html2canvas team for canvas rendering
- VS Code Extension API documentation
- Claude Sonnet 4.5 for debugging and documentation assistance

---

**Document Version:** 1.0
**Generated By:** Claude Sonnet 4.5
**Date:** 2025-12-29

---

## Quick Reference Card

### Installation
```bash
# From VS Code Marketplace
1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X)
3. Search "RivSnap" or "AdaSnapCode"
4. Click Install

# From VSIX file
code --install-extension rivsnap-1.0.0.vsix
```

### Usage
```
1. Select code in editor
2. Press Ctrl+Shift+S (or right-click → "Create Code Snapshot")
3. Toggle line numbers/filename as needed
4. Click "Copy to Clipboard" or "Save as PNG"
```

### Configuration Example
```json
{
  "rivsnap.backgroundColor": "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  "rivsnap.padding": 20,
  "rivsnap.borderRadius": 12,
  "rivsnap.fontSize": 16,
  "rivsnap.fontFamily": "JetBrains Mono, Fira Code, monospace",
  "rivsnap.showLineNumbers": true,
  "rivsnap.showFileName": true,
  "rivsnap.showControls": false
}
```

### Keyboard Shortcuts
- `Ctrl+Shift+S` - Create snapshot (default)
- Can be customized in Keyboard Shortcuts settings

### File Locations
- **Extension:** `~/.vscode/extensions/riveany.rivsnap-1.0.0/`
- **Source:** `src/extension.ts`, `src/webview.ts`
- **Compiled:** `out/extension.js`
- **Config:** `.vscode/settings.json`

---

**End of Documentation**
