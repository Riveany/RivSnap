import * as vscode from 'vscode';
import { SnapWebviewPanel } from './webview';

/**
 * Extension activation
 */
export function activate(context: vscode.ExtensionContext) {
    console.log('AdaSnapCode extension is now active!');

    // Register snap command
    const snapCommand = vscode.commands.registerCommand('adasnapcode.snap', async () => {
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
            const languageId = editor.document.languageId;
            
            // Get file name
            const fileName = editor.document.fileName.split(/[\\/]/).pop() || 'Untitled';
            
            // Get line numbers
            const startLine = selection.start.line + 1;
            const endLine = selection.end.line + 1;

            // Get configuration
            const config = vscode.workspace.getConfiguration('adasnapcode');
            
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
