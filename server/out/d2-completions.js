"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DIRECTIONS = exports.KEYWORDS = exports.STYLE_PROPERTIES = exports.SHAPES = void 0;
const node_1 = require("vscode-languageserver/node");
exports.SHAPES = [
    { label: 'rectangle', kind: node_1.CompletionItemKind.EnumMember, detail: 'Basic rectangle shape' },
    { label: 'square', kind: node_1.CompletionItemKind.EnumMember, detail: 'Square shape' },
    { label: 'page', kind: node_1.CompletionItemKind.EnumMember, detail: 'Document/page shape' },
    { label: 'parallelogram', kind: node_1.CompletionItemKind.EnumMember, detail: 'Parallelogram shape' },
    { label: 'document', kind: node_1.CompletionItemKind.EnumMember, detail: 'Document with curved bottom' },
    { label: 'cylinder', kind: node_1.CompletionItemKind.EnumMember, detail: 'Database/cylinder shape' },
    { label: 'queue', kind: node_1.CompletionItemKind.EnumMember, detail: 'Message queue shape' },
    { label: 'package', kind: node_1.CompletionItemKind.EnumMember, detail: 'Package/module shape' },
    { label: 'step', kind: node_1.CompletionItemKind.EnumMember, detail: 'Step/process shape' },
    { label: 'callout', kind: node_1.CompletionItemKind.EnumMember, detail: 'Callout/comment shape' },
    { label: 'stored_data', kind: node_1.CompletionItemKind.EnumMember, detail: 'Stored data shape' },
    { label: 'person', kind: node_1.CompletionItemKind.EnumMember, detail: 'Person/user icon' },
    { label: 'diamond', kind: node_1.CompletionItemKind.EnumMember, detail: 'Diamond/decision shape' },
    { label: 'oval', kind: node_1.CompletionItemKind.EnumMember, detail: 'Oval/ellipse shape' },
    { label: 'circle', kind: node_1.CompletionItemKind.EnumMember, detail: 'Circle shape' },
    { label: 'hexagon', kind: node_1.CompletionItemKind.EnumMember, detail: 'Hexagon shape' },
    { label: 'cloud', kind: node_1.CompletionItemKind.EnumMember, detail: 'Cloud shape' },
];
exports.STYLE_PROPERTIES = [
    { label: 'fill', kind: node_1.CompletionItemKind.Property, detail: 'Background color (hex or name)', insertText: 'fill: ' },
    { label: 'stroke', kind: node_1.CompletionItemKind.Property, detail: 'Border/line color', insertText: 'stroke: ' },
    { label: 'stroke-width', kind: node_1.CompletionItemKind.Property, detail: 'Border thickness', insertText: 'stroke-width: ' },
    { label: 'stroke-dash', kind: node_1.CompletionItemKind.Property, detail: 'Dash pattern (0=solid)', insertText: 'stroke-dash: ' },
    { label: 'opacity', kind: node_1.CompletionItemKind.Property, detail: 'Transparency (0-1)', insertText: 'opacity: ' },
    { label: 'font-size', kind: node_1.CompletionItemKind.Property, detail: 'Text size', insertText: 'font-size: ' },
    { label: 'font-color', kind: node_1.CompletionItemKind.Property, detail: 'Text color', insertText: 'font-color: ' },
    { label: 'animated', kind: node_1.CompletionItemKind.Property, detail: 'Animate connection', insertText: 'animated: ' },
    { label: 'bold', kind: node_1.CompletionItemKind.Property, detail: 'Bold text', insertText: 'bold: ' },
    { label: 'italic', kind: node_1.CompletionItemKind.Property, detail: 'Italic text', insertText: 'italic: ' },
    { label: 'underline', kind: node_1.CompletionItemKind.Property, detail: 'Underline text', insertText: 'underline: ' },
    { label: 'border-radius', kind: node_1.CompletionItemKind.Property, detail: 'Corner rounding', insertText: 'border-radius: ' },
    { label: 'shadow', kind: node_1.CompletionItemKind.Property, detail: 'Drop shadow', insertText: 'shadow: ' },
    { label: '3d', kind: node_1.CompletionItemKind.Property, detail: '3D effect', insertText: '3d: ' },
];
exports.KEYWORDS = [
    { label: 'direction', kind: node_1.CompletionItemKind.Keyword, detail: 'Layout direction' },
    { label: 'shape', kind: node_1.CompletionItemKind.Keyword, detail: 'Element shape' },
    { label: 'style', kind: node_1.CompletionItemKind.Keyword, detail: 'Styling container' },
    { label: 'vars', kind: node_1.CompletionItemKind.Keyword, detail: 'Variables container' },
];
exports.DIRECTIONS = [
    { label: 'up', kind: node_1.CompletionItemKind.Enum },
    { label: 'down', kind: node_1.CompletionItemKind.Enum },
    { label: 'left', kind: node_1.CompletionItemKind.Enum },
    { label: 'right', kind: node_1.CompletionItemKind.Enum },
];
//# sourceMappingURL=d2-completions.js.map