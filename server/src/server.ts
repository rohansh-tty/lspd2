import {
  createConnection,
  TextDocuments,
  ProposedFeatures,
  InitializeParams,
  CompletionItem,
  CompletionItemKind,
  TextDocumentPositionParams,
  TextDocumentSyncKind,
  Hover,
} from 'vscode-languageserver/node';
import { SHAPES, STYLE_PROPERTIES, KEYWORDS, DIRECTIONS } from './d2-completions';
import { validateD2Document } from './d2-validator';

import { TextDocument } from 'vscode-languageserver-textdocument';

const connection = createConnection(ProposedFeatures.all);
const documents: TextDocuments<TextDocument> = new TextDocuments(TextDocument);

connection.onInitialize((params: InitializeParams) => {
  return {
    capabilities: {
      textDocumentSync: TextDocumentSyncKind.Incremental,
      completionProvider: {
        resolveProvider: true,
        triggerCharacters: ['.', ':', ' ']
      },
      hoverProvider: true
    }
  };
});

documents.onDidChangeContent(change => {
  const diagnostics = validateD2Document(change.document);
  connection.sendDiagnostics({ uri: change.document.uri, diagnostics });
});

connection.onHover(
  (params: TextDocumentPositionParams): Hover | null => {
    const document = documents.get(params.textDocument.uri);
    if (!document) return null;
    
    const position = params.position;
    const line = document.getText({
      start: { line: position.line, character: 0 },
      end: { line: position.line + 1, character: 0 }
    });
    
    // Hover over shapes
    const VALID_SHAPES = SHAPES.map((shape)=>shape.label)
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
    const styleDocs: { [key: string]: string } = {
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
  }
);

connection.onCompletion(
  (textDocumentPosition: TextDocumentPositionParams): CompletionItem[] => {
    const document = documents.get(textDocumentPosition.textDocument.uri);
    if (!document) return [];
    
    const position = textDocumentPosition.position;
    const line = document.getText({
      start: { line: position.line, character: 0 },
      end: position
    });
    
    // After "shape:"
    if (line.match(/shape:\s*\w*$/)) {
      return SHAPES;
    }
    
    // After "style."
    if (line.match(/style\.\w*$/)) {
      return STYLE_PROPERTIES;
    }
    
    // After "direction:"
    if (line.match(/direction:\s*\w*$/)) {
      return DIRECTIONS;
    }
    
    // Default: show keywords
    return KEYWORDS;
  }
);
documents.listen(connection);
connection.listen();