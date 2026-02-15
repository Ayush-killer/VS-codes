// Splash Screen
setTimeout(() => { 
    document.getElementById('splash').style.display = 'none'; 
}, 2000);

const config = {
    lineNumbers: true,
    theme: "dracula",
    autoCloseTags: true,
    autoCloseBrackets: true,
    styleActiveLine: true,
    lineWrapping: true,
    tabSize: 4,
    extraKeys: {"Ctrl-Space": "autocomplete"} // Ctrl+Space for manual suggestions
};

const htmlEditor = CodeMirror.fromTextArea(document.getElementById("html-code"), { ...config, mode: "text/html" });
const cssEditor = CodeMirror.fromTextArea(document.getElementById("css-code"), { ...config, mode: "css" });
const jsEditor = CodeMirror.fromTextArea(document.getElementById("js-code"), { ...config, mode: "javascript" });

const editors = { 'html-box': htmlEditor, 'css-box': cssEditor, 'js-box': jsEditor };

// --- REAL EMMET LOGIC ---
htmlEditor.on("inputRead", function(cm, change) {
    if (change.text[0] === " " || change.text[0] === "!") {
        const cursor = cm.getCursor();
        const line = cm.getLine(cursor.line);
        const token = line.slice(0, cursor.ch).trim();

        if (token === "!") {
            cm.replaceRange(`<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Document</title>\n</head>\n<body>\n    \n</body>\n</html>`, {line: cursor.line, ch: cursor.ch - 1}, cursor);
            cm.setCursor({line: 8, ch: 4});
        }
    }
    // Auto Show Suggestions while typing
    if (!cm.state.completionActive && change.text[0].match(/[a-z]/i)) {
        CodeMirror.commands.autocomplete(cm, null, {completeSingle: false});
    }
});

// CSS & JS Auto-complete
[cssEditor, jsEditor].forEach(editor => {
    editor.on("inputRead", function(cm, change) {
        if (!cm.state.completionActive && change.text[0].match(/[a-z]/i)) {
            CodeMirror.commands.autocomplete(cm, null, {completeSingle: false});
        }
    });
});

function switchTab(btn, boxId) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.editor-box').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(boxId).classList.add('active');
    editors[boxId].refresh();
    editors[boxId].focus();
}

function openPreview() {
    const html = htmlEditor.getValue();
    const css = "<style>" + cssEditor.getValue() + "</style>";
    const js = "<script>" + jsEditor.getValue() + "<\/script>";
    const iframe = document.getElementById('output');
    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(html + css + js);
    doc.close();
    document.getElementById('preview-panel').style.display = 'flex';
}

function closePreview() {
    document.getElementById('preview-panel').style.display = 'none';
}

