import * as vscode from 'vscode';
import { SnapWebviewPanel } from './webview';

/**
 * Extension activation
 */
export function activate(context: vscode.ExtensionContext) {
    console.log('RivSnap extension is now active!');

    // Register snap command
    const snapCommand = vscode.commands.registerCommand('rivsnap.snap', async () => {
        try {
            const editor = vscode.window.activeTextEditor;
            
            if (!editor) {
                vscode.window.showErrorMessage('No active editor found!');
                return;
            }

            // Get selected text or entire document
            const selection = editor.selection;
            const selectedText = editor.document.getText(selection);
            
            if (!selectedText) {
                vscode.window.showWarningMessage('Please select some code to snap!');
                return;
            }

            // Get language ID for syntax highlighting
            let languageId = editor.document.languageId;

            // Map VS Code language IDs to highlight.js language names
            // For mixed-content files, we'll use auto-detection
            const languageMap: { [key: string]: string } = {
                'javascript': 'javascript',
                'typescript': 'typescript',
                'python': 'python',
                'java': 'java',
                'c': 'c',
                'cpp': 'cpp',
                'csharp': 'csharp',
                'go': 'go',
                'rust': 'rust',
                'php': 'php-template', // Special marker for PHP with HTML
                'html': 'html',
                'css': 'css',
                'scss': 'scss',
                'json': 'json',
                'xml': 'xml',
                'yaml': 'yaml',
                'markdown': 'markdown',
                'sql': 'sql',
                'shell': 'bash',
                'bash': 'bash',
                'powershell': 'powershell',
                'ruby': 'ruby',
                'swift': 'swift',
                'kotlin': 'kotlin',
                'dart': 'dart',
                'vue': 'html', // Vue uses HTML-like syntax
                'jsx': 'javascript',
                'tsx': 'typescript'
            };

            // Apply language mapping
            languageId = languageMap[languageId] || languageId;
            
            // Get file name
            const fileName = editor.document.fileName.split(/[\\/]/).pop() || 'untitled';
            
            // Get line numbers
            const startLine = selection.start.line + 1;
            const endLine = selection.end.line + 1;

            // Get configuration
            const config = vscode.workspace.getConfiguration('rivsnap');
            
            const codeData = {
                code: selectedText,
                language: languageId,
                fileName: fileName,
                startLine: startLine,
                endLine: endLine,
                showLineNumbers: config.get('showLineNumbers', true),
                showFileName: config.get('showFileName', true),
                backgroundColor: config.get('backgroundColor', 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'),
                padding: config.get('padding', 0),
                borderRadius: config.get('borderRadius', 8),
                fontSize: config.get('fontSize', 14),
                fontFamily: config.get('fontFamily', 'Fira Code, Consolas, Monaco, monospace'),
                showControls: config.get('showControls', false)
            };

            // Create and show webview
            SnapWebviewPanel.createOrShow(context.extensionUri, codeData);

        } catch (error) {
            vscode.window.showErrorMessage(`Error creating snapshot: ${error}`);
            console.error('AdaSnapCode error:', error);
        }
    });

    context.subscriptions.push(snapCommand);
}

/**
 * Extension deactivation
 */
export function deactivate() {
    console.log('AdaSnapCode extension is now deactivated');
}
