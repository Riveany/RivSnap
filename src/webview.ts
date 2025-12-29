import * as vscode from 'vscode';
import * as path from 'path';

export interface CodeData {
    code: string;
    language: string;
    fileName: string;
    startLine: number;
    endLine: number;
    showLineNumbers: boolean;
    showFileName: boolean;
    backgroundColor: string;
    padding: number;
    borderRadius: number;
    fontSize: number;
    fontFamily: string;
    showControls: boolean;
}

/**
 * Manages webview panel for code snapshots
 */
export class SnapWebviewPanel {
    public static currentPanel: SnapWebviewPanel | undefined;
    private readonly _panel: vscode.WebviewPanel;
    private readonly _extensionUri: vscode.Uri;
    private _disposables: vscode.Disposable[] = [];

    public static createOrShow(extensionUri: vscode.Uri, codeData: CodeData) {
        const column = vscode.window.activeTextEditor
            ? vscode.window.activeTextEditor.viewColumn
            : undefined;

        // If we already have a panel, show it
        if (SnapWebviewPanel.currentPanel) {
            SnapWebviewPanel.currentPanel._panel.reveal(column);
            SnapWebviewPanel.currentPanel._update(codeData);
            return;
        }

        // Otherwise, create a new panel
        const panel = vscode.window.createWebviewPanel(
            'adaSnapCode',
            'AdaSnapCode Preview',
            column || vscode.ViewColumn.One,
            {
                enableScripts: true,
                localResourceRoots: [
                    vscode.Uri.joinPath(extensionUri, 'media'),
                    vscode.Uri.joinPath(extensionUri, 'node_modules')
                ]
            }
        );

        SnapWebviewPanel.currentPanel = new SnapWebviewPanel(panel, extensionUri, codeData);
    }

    private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri, codeData: CodeData) {
        this._panel = panel;
        this._extensionUri = extensionUri;

        // Set the webview's initial html content
        this._update(codeData);

        // Listen for when the panel is disposed
        this._panel.onDidDispose(() => this.dispose(), null, this._disposables);

        // Handle messages from the webview
        this._panel.webview.onDidReceiveMessage(
            async message => {
                switch (message.command) {
                    case 'copyToClipboard':
                        await this._copyImageToClipboard(message.dataUrl);
                        return;
                    case 'saveImage':
                        await this._saveImage(message.dataUrl);
                        return;
                    case 'error':
                        vscode.window.showErrorMessage(message.text);
                        return;
                }
            },
            null,
            this._disposables
        );
    }

    private async _copyImageToClipboard(dataUrl: string) {
        try {
            // Convert base64 to buffer
            const base64Data = dataUrl.replace(/^data:image\/png;base64,/, '');
            const buffer = Buffer.from(base64Data, 'base64');

            // Create temporary file
            const os = require('os');
            const fs = require('fs');
            const tmpDir = os.tmpdir();
            const tmpFile = path.join(tmpDir, `adasnapcode-${Date.now()}.png`);

            // Write image to temporary file
            fs.writeFileSync(tmpFile, buffer);

            // Copy image to clipboard based on OS
            const { exec } = require('child_process');
            let command: string;

            if (process.platform === 'win32') {
                // Windows: Use PowerShell to copy image
                command = `powershell -command "Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.Clipboard]::SetImage([System.Drawing.Image]::FromFile('${tmpFile.replace(/\\/g, '\\\\')}'))"`;
            } else if (process.platform === 'darwin') {
                // macOS: Use osascript
                command = `osascript -e 'set the clipboard to (read (POSIX file "${tmpFile}") as JPEG picture)'`;
            } else {
                // Linux: Use xclip
                command = `xclip -selection clipboard -t image/png -i "${tmpFile}"`;
            }

            exec(command, (error: any) => {
                // Clean up temporary file
                try {
                    fs.unlinkSync(tmpFile);
                } catch (e) {
                    // Ignore cleanup errors
                }

                if (error) {
                    vscode.window.showErrorMessage(`Failed to copy to clipboard: ${error.message}`);
                    console.error('Clipboard error:', error);
                } else {
                    vscode.window.showInformationMessage('✅ Code snapshot copied to clipboard!');
                }
            });

        } catch (error) {
            vscode.window.showErrorMessage(`Failed to copy to clipboard: ${error}`);
            console.error('Clipboard error:', error);
        }
    }

    private async _saveImage(dataUrl: string) {
        try {
            const uri = await vscode.window.showSaveDialog({
                filters: {
                    'Images': ['png']
                },
                defaultUri: vscode.Uri.file('code-snapshot.png')
            });

            if (uri) {
                const base64Data = dataUrl.replace(/^data:image\/png;base64,/, '');
                const buffer = Buffer.from(base64Data, 'base64');
                await vscode.workspace.fs.writeFile(uri, buffer);
                vscode.window.showInformationMessage(`✅ Image saved to ${uri.fsPath}`);
            }
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to save image: ${error}`);
            console.error('Save error:', error);
        }
    }

    private _update(codeData: CodeData) {
        const webview = this._panel.webview;
        this._panel.webview.html = this._getHtmlForWebview(webview, codeData);
    }

    private _getHtmlForWebview(webview: vscode.Webview, codeData: CodeData) {
        // Escape code for HTML display
        const escapedCode = codeData.code
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');

        // Escape code for JSON (prevent </script> injection)
        const safeJsonCode = JSON.stringify(codeData.code).replace(/<\//g, '<\\/');

        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource} 'unsafe-inline' https://cdnjs.cloudflare.com; script-src ${webview.cspSource} 'unsafe-inline' https://cdnjs.cloudflare.com; img-src ${webview.cspSource} data:; font-src https://cdnjs.cloudflare.com;">
    <title>AdaSnapCode Preview</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github-dark.min.css">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: #1e1e1e;
            color: #fff;
            padding: 20px;
            overflow-x: hidden;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
        }

        .controls {
            background: #252526;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
        }

        .controls h2 {
            margin-bottom: 15px;
            font-size: 18px;
            color: #fff;
        }

        .control-group {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            margin-bottom: 15px;
        }

        .control-item {
            display: flex;
            flex-direction: column;
            gap: 5px;
        }

        .control-item label {
            font-size: 12px;
            color: #ccc;
            font-weight: 500;
        }

        .control-item input[type="number"],
        .control-item input[type="text"],
        .control-item select {
            background: #3c3c3c;
            border: 1px solid #555;
            color: #fff;
            padding: 8px 12px;
            border-radius: 4px;
            font-size: 14px;
        }

        .control-item input[type="checkbox"] {
            width: 20px;
            height: 20px;
            cursor: pointer;
        }

        .button-group {
            display: flex;
            gap: 10px;
            margin-top: 15px;
        }

        button {
            flex: 1;
            padding: 12px 24px;
            border: none;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }

        button:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }

        button:active {
            transform: translateY(0);
        }

        .btn-primary {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }

        .btn-secondary {
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: white;
        }

        .preview-container {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 400px;
            padding: 40px;
        }

        #snapshot {
            display: inline-block;
            padding: ${codeData.padding}px;
            background: ${codeData.backgroundColor};
            border-radius: 12px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            max-width: 95vw;
        }

        .code-container {
            background: #1e1e1e;
            border-radius: ${codeData.borderRadius}px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            max-width: 90vw;
            width: 100%;
        }

        .code-header {
            background: #2d2d2d;
            padding: 12px 16px;
            display: flex;
            align-items: center;
            gap: 8px;
            border-bottom: 1px solid #3c3c3c;
        }

        .code-header .dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
        }

        .dot.red { background: #ff5f56; }
        .dot.yellow { background: #ffbd2e; }
        .dot.green { background: #27c93f; }

        .file-name {
            margin-left: auto;
            font-size: 12px;
            color: #888;
            font-family: ${codeData.fontFamily};
        }

        .code-content {
            padding: 20px;
            overflow-x: auto;
            overflow-y: visible;
            max-width: 100%;
        }

        .code-content::-webkit-scrollbar {
            height: 8px;
        }

        .code-content::-webkit-scrollbar-track {
            background: #2d2d2d;
            border-radius: 4px;
        }

        .code-content::-webkit-scrollbar-thumb {
            background: #555;
            border-radius: 4px;
        }

        .code-content::-webkit-scrollbar-thumb:hover {
            background: #666;
        }

        pre {
            margin: 0;
            font-family: ${codeData.fontFamily};
            font-size: ${codeData.fontSize}px;
            line-height: 1.6;
            white-space: pre;
            word-wrap: normal;
            overflow-wrap: normal;
        }

        code {
            font-family: inherit;
            white-space: pre;
            display: block;
            width: max-content;
            min-width: 100%;
        }

        .line-numbers {
            display: inline-block;
            padding-right: 20px;
            margin-right: 20px;
            border-right: 1px solid #3c3c3c;
            color: #858585;
            text-align: right;
            user-select: none;
            min-width: 40px;
            vertical-align: top;
        }

        .line-numbers span {
            display: block;
        }

        .code-lines {
            display: inline-block;
            vertical-align: top;
            white-space: pre;
            min-width: 0;
        }

        #status {
            text-align: center;
            margin-top: 20px;
            padding: 10px;
            border-radius: 6px;
            font-size: 14px;
            display: none;
        }

        #status.success {
            background: rgba(39, 201, 63, 0.2);
            color: #27c93f;
            display: block;
        }

        #status.error {
            background: rgba(255, 95, 86, 0.2);
            color: #ff5f56;
            display: block;
        }

        /* Show/hide controls based on setting */
        .controls {
            display: ${codeData.showControls ? "block" : "none"};
        }

        /* Production mode toggle buttons - hide when controls are shown */
        .prod-toggles {
            display: ${codeData.showControls ? "none" : "flex"};
            gap: 8px;
            margin-bottom: 20px;
            justify-content: center;
        }

        .toggle-btn {
            background: #252526;
            border: 1px solid #3c3c3c;
            color: #ccc;
            padding: 8px 16px;
            border-radius: 6px;
            font-size: 12px;
            cursor: pointer;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            gap: 6px;
        }

        .toggle-btn:hover {
            background: #3c3c3c;
            border-color: #555;
        }

        .toggle-btn.active {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-color: #667eea;
            color: white;
        }

        /* Action buttons - always visible */
        .action-buttons {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
            justify-content: center;
        }

        .action-buttons button {
            flex: 1;
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Production Mode Toggles -->
        <div class="prod-toggles">
            <button class="toggle-btn ${codeData.showLineNumbers ? "active" : ""}" id="toggleLineNumbers">
                🔢 Line Numbers
            </button>
            <button class="toggle-btn ${codeData.showFileName ? "active" : ""}" id="toggleFileName">
                📄 File Name
            </button>
        </div>

        <!-- Action Buttons (Always visible) -->
        <div class="action-buttons">
            <button class="btn-primary w-100" onclick="copyToClipboard()">
                📋 Copy to Clipboard
            </button>
            <button class="btn-secondary w-100" onclick="saveImage()">
                💾 Save as PNG
            </button>
        </div>

        <!-- Dev Mode Controls -->
        <div class="controls" id="controls">
            <h2>🎨 Customize Your Snapshot</h2>
            
            <div class="control-group">
                <div class="control-item">
                    <label for="bgColor">Background</label>
                    <input type="text" id="bgColor" value="${codeData.backgroundColor}">
                </div>
                
                <div class="control-item">
                    <label for="padding">Padding (px)</label>
                    <input type="number" id="padding" value="${codeData.padding}" min="0" max="100">
                </div>
                
                <div class="control-item">
                    <label for="borderRadius">Border Radius (px)</label>
                    <input type="number" id="borderRadius" value="${codeData.borderRadius}" min="0" max="50">
                </div>
                
                <div class="control-item">
                    <label for="fontSize">Font Size (px)</label>
                    <input type="number" id="fontSize" value="${codeData.fontSize}" min="8" max="32">
                </div>
            </div>

            <div class="control-group">
                <div class="control-item">
                    <label>
                        <input type="checkbox" id="showLineNumbers" ${codeData.showLineNumbers ? "checked" : ""}>
                        Show Line Numbers
                    </label>
                </div>
                
                <div class="control-item">
                    <label>
                        <input type="checkbox" id="showFileName" ${codeData.showFileName ? "checked" : ""}>
                        Show File Name
                    </label>
                </div>
            </div>
        </div>

        <div class="preview-container">
            <div id="snapshot">
                <div class="code-container">
                    <div class="code-header">
                        <span class="dot red"></span>
                        <span class="dot yellow"></span>
                        <span class="dot green"></span>
                        <span class="file-name" id="fileName">${codeData.showFileName ? codeData.fileName : ""}</span>
                    </div>
                    <div class="code-content">
                        <pre><code id="codeBlock" class="language-${codeData.language}">${escapedCode}</code></pre>
                    </div>
                </div>
            </div>
        </div>

        <div id="status"></div>
    </div>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"><\/script>
    <script>
        const vscode = acquireVsCodeApi();

        // Code data
        const codeData = {
            code: ${safeJsonCode},
            language: ${JSON.stringify(codeData.language)},
            fileName: ${JSON.stringify(codeData.fileName)},
            startLine: ${codeData.startLine},
            endLine: ${codeData.endLine}
        };

        // Initialize
        function init() {
            // Apply syntax highlighting
            hljs.highlightAll();
            updatePreview();
            attachEventListeners();
        }

        function highlightCode(code, language) {
            // For PHP templates (PHP + HTML), use auto-detection
            if (language === 'php-template') {
                try {
                    const result = hljs.highlightAuto(code, ['php', 'html', 'javascript', 'css']);
                    return result.value || code;
                } catch (e) {
                    console.error('Auto-detection failed:', e);
                    try {
                        return hljs.highlight(code, { language: 'php' }).value || code;
                    } catch (e2) {
                        return code; // Return plain code if all fails
                    }
                }
            }

            // For HTML, also check for embedded scripts/styles
            if (language === 'html') {
                try {
                    const result = hljs.highlightAuto(code, ['html', 'javascript', 'css', 'php']);
                    return result.value || code;
                } catch (e) {
                    console.error('HTML highlighting failed:', e);
                    try {
                        return hljs.highlight(code, { language: 'html' }).value || code;
                    } catch (e2) {
                        return code;
                    }
                }
            }

            // For other languages, use specific language highlighting
            try {
                const result = hljs.highlight(code, { language: language });
                return result.value || code;
            } catch (e) {
                console.error(\`Language '\${language}' failed, trying auto-detection:\`, e);
                try {
                    const result = hljs.highlightAuto(code);
                    return result.value || code;
                } catch (e2) {
                    console.error('All highlighting methods failed:', e2);
                    return code; // Return plain code as last resort
                }
            }
        }

        function updatePreview() {
            const codeBlock = document.getElementById('codeBlock');
            const showLineNumbers = document.getElementById('showLineNumbers').checked;
            const showFileName = document.getElementById('showFileName').checked;

            // Update file name visibility
            const fileNameEl = document.getElementById('fileName');
            fileNameEl.textContent = showFileName ? codeData.fileName : '';

            // Format code with line numbers
            if (showLineNumbers) {
                const lines = codeData.code.split('\\n');
                const lineNumbersHtml = lines.map((_, i) =>
                    \`<span>\${codeData.startLine + i}</span>\`
                ).join('');

                const highlightedCode = highlightCode(codeData.code, codeData.language);
                const codeLines = highlightedCode.split('\\n').map(line => line || '&nbsp;').join('\\n');

                codeBlock.innerHTML = \`<span class="line-numbers">\${lineNumbersHtml}</span><span class="code-lines">\${codeLines}</span>\`;
            } else {
                codeBlock.textContent = codeData.code;

                // Set appropriate language class for highlighting
                let langClass = codeData.language;
                if (langClass === 'php-template') {
                    // Remove language class to force auto-detection
                    codeBlock.className = '';
                    codeBlock.innerHTML = highlightCode(codeData.code, codeData.language);
                } else {
                    codeBlock.className = 'language-' + langClass;
                    hljs.highlightElement(codeBlock);
                }
            }
            
            // Update styles
            const snapshot = document.getElementById('snapshot');
            snapshot.style.padding = document.getElementById('padding').value + 'px';
            snapshot.style.background = document.getElementById('bgColor').value;
            
            const codeContainer = document.querySelector('.code-container');
            codeContainer.style.borderRadius = document.getElementById('borderRadius').value + 'px';
            
            const pre = document.querySelector('pre');
            pre.style.fontSize = document.getElementById('fontSize').value + 'px';
        }

        function attachEventListeners() {
            // Dev mode controls
            const bgColor = document.getElementById('bgColor');
            const padding = document.getElementById('padding');
            const borderRadius = document.getElementById('borderRadius');
            const fontSize = document.getElementById('fontSize');
            const showLineNumbers = document.getElementById('showLineNumbers');
            const showFileName = document.getElementById('showFileName');

            if (bgColor) bgColor.addEventListener('input', updatePreview);
            if (padding) padding.addEventListener('input', updatePreview);
            if (borderRadius) borderRadius.addEventListener('input', updatePreview);
            if (fontSize) fontSize.addEventListener('input', updatePreview);
            if (showLineNumbers) showLineNumbers.addEventListener('change', updatePreview);
            if (showFileName) showFileName.addEventListener('change', updatePreview);

            // Production mode toggle buttons
            const toggleLineNumbers = document.getElementById('toggleLineNumbers');
            const toggleFileName = document.getElementById('toggleFileName');

            if (toggleLineNumbers) {
                toggleLineNumbers.addEventListener('click', function() {
                    this.classList.toggle('active');
                    const isActive = this.classList.contains('active');

                    // Update file name visibility
                    const fileNameEl = document.getElementById('fileName');
                    const codeBlock = document.getElementById('codeBlock');

                    if (isActive) {
                        // Show line numbers
                        const lines = codeData.code.split('\\n');
                        const lineNumbersHtml = lines.map((_, i) =>
                            \`<span>\${codeData.startLine + i}</span>\`
                        ).join('');

                        const highlightedCode = highlightCode(codeData.code, codeData.language);
                        const codeLines = highlightedCode.split('\\n').map(line => line || '&nbsp;').join('\\n');

                        codeBlock.innerHTML = \`<span class="line-numbers">\${lineNumbersHtml}</span><span class="code-lines">\${codeLines}</span>\`;
                    } else {
                        // Hide line numbers
                        codeBlock.textContent = codeData.code;

                        // Handle mixed language highlighting
                        if (codeData.language === 'php-template') {
                            codeBlock.className = '';
                            codeBlock.innerHTML = highlightCode(codeData.code, codeData.language);
                        } else {
                            codeBlock.className = 'language-' + codeData.language;
                            hljs.highlightElement(codeBlock);
                        }
                    }
                });
            }

            if (toggleFileName) {
                toggleFileName.addEventListener('click', function() {
                    this.classList.toggle('active');
                    const isActive = this.classList.contains('active');
                    const fileNameEl = document.getElementById('fileName');
                    fileNameEl.textContent = isActive ? codeData.fileName : '';
                });
            }
        }

        async function copyToClipboard() {
            try {
                showStatus('Generating image...', 'success');
                const dataUrl = await captureSnapshot();
                
                // Send to extension
                vscode.postMessage({
                    command: 'copyToClipboard',
                    dataUrl: dataUrl
                });
                
                showStatus('✅ Copied to clipboard!', 'success');
            } catch (error) {
                showStatus('❌ Failed to copy: ' + error.message, 'error');
                vscode.postMessage({
                    command: 'error',
                    text: 'Failed to copy to clipboard: ' + error.message
                });
            }
        }

        async function saveImage() {
            try {
                showStatus('Generating image...', 'success');
                const dataUrl = await captureSnapshot();
                
                vscode.postMessage({
                    command: 'saveImage',
                    dataUrl: dataUrl
                });
                
                showStatus('✅ Saving image...', 'success');
            } catch (error) {
                showStatus('❌ Failed to save: ' + error.message, 'error');
                vscode.postMessage({
                    command: 'error',
                    text: 'Failed to save image: ' + error.message
                });
            }
        }

        async function captureSnapshot() {
            const snapshot = document.getElementById('snapshot');
            
            // Use html2canvas-like approach with canvas
            return new Promise((resolve, reject) => {
                try {
                    // Import html2canvas dynamically
                    const script = document.createElement('script');
                    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
                    script.onload = () => {
                        html2canvas(snapshot, {
                            backgroundColor: null,
                            scale: 2,
                            logging: false,
                            useCORS: true
                        }).then(canvas => {
                            resolve(canvas.toDataURL('image/png'));
                        }).catch(reject);
                    };
                    script.onerror = () => reject(new Error('Failed to load html2canvas'));
                    document.head.appendChild(script);
                } catch (error) {
                    reject(error);
                }
            });
        }

        function showStatus(message, type) {
            const status = document.getElementById('status');
            status.textContent = message;
            status.className = type;
            
            if (type === 'success') {
                setTimeout(() => {
                    status.style.display = 'none';
                }, 3000);
            }
        }

        // Initialize on load
        window.addEventListener('load', init);
    <\/script>
</body>
</html>`;
    }

    public dispose() {
        SnapWebviewPanel.currentPanel = undefined;

        this._panel.dispose();

        while (this._disposables.length) {
            const disposable = this._disposables.pop();
            if (disposable) {
                disposable.dispose();
            }
        }
    }
}
