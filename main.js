// 1. Initialize the Editor
const editor = grapesjs.init({
    container: '#gjs',
    height: '100vh',
    fromElement: true,
    storageManager: {
        type: 'local',
        autosave: true,
        stepsBeforeSave: 1,
    },
    plugins: ['gjs-preset-newsletter'],
    pluginsOpts: {
        'gjs-preset-newsletter': {
            modalTitleImport: 'Import Template',
            // Let's customize the color picker palette
            colorPalette: ['#6c5ce7', '#00b894', '#fdcb6e', '#e17055', '#d63031'],
        }
    }
});

// 2. Custom Block Manager: Add a "Modern Hero" Component
// This shows GitHub viewers you know how to extend the library
const blockManager = editor.BlockManager;

blockManager.add('modern-hero', {
    label: 'Modern Hero',
    category: 'Basic',
    attributes: { class: 'fa fa-image' },
    content: `
        <div style="padding: 40px; background-color: #6c5ce7; text-align: center; color: white; font-family: sans-serif; border-radius: 8px;">
            <h1 style="font-size: 2.5em; margin-bottom: 10px;">Welcome Aboard!</h1>
            <p style="font-size: 1.2em; opacity: 0.9;">We are excited to have you here.</p>
            <a href="#" style="display: inline-block; padding: 12px 24px; background: white; color: #6c5ce7; text-decoration: none; border-radius: 5px; font-weight: bold; margin-top: 20px;">Get Started</a>
        </div>
    `
});

// 3. Add Custom Panels (Buttons)
const panelManager = editor.Panels;

// Add 'Clear Canvas' Button
panelManager.addButton('options', {
    id: 'clear-canvas',
    className: 'fa fa-trash',
    command: 'canvas-clear',
    attributes: { title: 'Clear Canvas' }
});

// Add 'Download' Button
panelManager.addButton('options', {
    id: 'download-html',
    className: 'fa fa-download',
    command: 'download-pkg',
    attributes: { title: 'Download HTML' }
});

// 4. Define Commands
const cmdManager = editor.Commands;

// Command: Download
cmdManager.add('download-pkg', {
    run: (editor) => {
        const html = editor.runCommand('gjs-get-inlined-html');
        const blob = new Blob([html], { type: 'text/html' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'email-template.html';
        a.click();
        showToast('Template downloaded successfully!');
    }
});

// Command: Clear Canvas
cmdManager.add('canvas-clear', {
    run: (editor) => {
        if(confirm('Are you sure you want to clear the canvas?')) {
            editor.DomComponents.clear();
            showToast('Canvas cleared');
        }
    }
});

// 5. Utility: Toast Notification Helper
function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.remove();
    }, 3000);
}
