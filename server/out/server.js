"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_1 = require("vscode-languageserver/node");
const d2_completions_1 = require("./d2-completions");
const d2_validator_1 = require("./d2-validator");
const vscode_languageserver_textdocument_1 = require("vscode-languageserver-textdocument");
const connection = (0, node_1.createConnection)(node_1.ProposedFeatures.all);
const documents = new node_1.TextDocuments(vscode_languageserver_textdocument_1.TextDocument);
connection.onInitialize((params) => {
    return {
        capabilities: {
            textDocumentSync: node_1.TextDocumentSyncKind.Incremental,
            completionProvider: {
                resolveProvider: true,
                triggerCharacters: ['.', ':', ' ']
            },
            hoverProvider: true
        }
    };
});
documents.onDidChangeContent(change => {
    const diagnostics = (0, d2_validator_1.validateD2Document)(change.document);
    connection.sendDiagnostics({ uri: change.document.uri, diagnostics });
});
connection.onHover((params) => {
    const document = documents.get(params.textDocument.uri);
    if (!document)
        return null;
    const position = params.position;
    const line = document.getText({
        start: { line: position.line, character: 0 },
        end: { line: position.line + 1, character: 0 }
    });
    // Hover over shapes
    const VALID_SHAPES = d2_completions_1.SHAPES.map((shape) => shape.label);
    if (line.includes('shape:')) {
        for (const shape of VALID_SHAPES) {
            if (line.includes(shape)) {
                return {
                    contents: {
                        kind: 'markdown',
                        value: `**Shape: ${shape}**\n\nVisual representation for diagram elements.`
                    }
                };
            }
        }
    }
    // Hover over style properties
    const styleDocs = {
        'fill': '**fill**: Background color\n\nAccepts hex colors (#fff) or named colors (blue, red)',
        'stroke': '**stroke**: Border/line color\n\nAccepts hex colors or named colors',
        'stroke-width': '**stroke-width**: Border thickness\n\nNumber value (e.g., 2, 5)',
        'stroke-dash': '**stroke-dash**: Dashed line pattern\n\n0 = solid, 3 = small dash, 5 = medium, 10 = large',
        'animated': '**animated**: Animate connection\n\ntrue or false',
    };
    for (const [prop, doc] of Object.entries(styleDocs)) {
        if (line.includes(prop)) {
            return {
                contents: { kind: 'markdown', value: doc }
            };
        }
    }
    return null;
});
connection.onCompletion((textDocumentPosition) => {
    const document = documents.get(textDocumentPosition.textDocument.uri);
    if (!document)
        return [];
    const position = textDocumentPosition.position;
    const line = document.getText({
        start: { line: position.line, character: 0 },
        end: position
    });
    // After "shape:"
    if (line.match(/shape:\s*\w*$/)) {
        return d2_completions_1.SHAPES;
    }
    // After "style."
    if (line.match(/style\.\w*$/)) {
        return d2_completions_1.STYLE_PROPERTIES;
    }
    // After "direction:"
    if (line.match(/direction:\s*\w*$/)) {
        return d2_completions_1.DIRECTIONS;
    }
    // Default: show keywords
    return d2_completions_1.KEYWORDS;
});
documents.listen(connection);
connection.listen();
//# sourceMappingURL=server.js.map