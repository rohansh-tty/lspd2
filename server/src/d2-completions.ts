import { CompletionItem, CompletionItemKind } from 'vscode-languageserver/node';

export const SHAPES: CompletionItem[] = [
  { label: 'rectangle', kind: CompletionItemKind.EnumMember, detail: 'Basic rectangle shape' },
  { label: 'square', kind: CompletionItemKind.EnumMember, detail: 'Square shape' },
  { label: 'page', kind: CompletionItemKind.EnumMember, detail: 'Document/page shape' },
  { label: 'parallelogram', kind: CompletionItemKind.EnumMember, detail: 'Parallelogram shape' },
  { label: 'document', kind: CompletionItemKind.EnumMember, detail: 'Document with curved bottom' },
  { label: 'cylinder', kind: CompletionItemKind.EnumMember, detail: 'Database/cylinder shape' },
  { label: 'queue', kind: CompletionItemKind.EnumMember, detail: 'Message queue shape' },
  { label: 'package', kind: CompletionItemKind.EnumMember, detail: 'Package/module shape' },
  { label: 'step', kind: CompletionItemKind.EnumMember, detail: 'Step/process shape' },
  { label: 'callout', kind: CompletionItemKind.EnumMember, detail: 'Callout/comment shape' },
  { label: 'stored_data', kind: CompletionItemKind.EnumMember, detail: 'Stored data shape' },
  { label: 'person', kind: CompletionItemKind.EnumMember, detail: 'Person/user icon' },
  { label: 'diamond', kind: CompletionItemKind.EnumMember, detail: 'Diamond/decision shape' },
  { label: 'oval', kind: CompletionItemKind.EnumMember, detail: 'Oval/ellipse shape' },
  { label: 'circle', kind: CompletionItemKind.EnumMember, detail: 'Circle shape' },
  { label: 'hexagon', kind: CompletionItemKind.EnumMember, detail: 'Hexagon shape' },
  { label: 'cloud', kind: CompletionItemKind.EnumMember, detail: 'Cloud shape' },
];

export const STYLE_PROPERTIES: CompletionItem[] = [
  { label: 'fill', kind: CompletionItemKind.Property, detail: 'Background color (hex or name)', insertText: 'fill: ' },
  { label: 'stroke', kind: CompletionItemKind.Property, detail: 'Border/line color', insertText: 'stroke: ' },
  { label: 'stroke-width', kind: CompletionItemKind.Property, detail: 'Border thickness', insertText: 'stroke-width: ' },
  { label: 'stroke-dash', kind: CompletionItemKind.Property, detail: 'Dash pattern (0=solid)', insertText: 'stroke-dash: ' },
  { label: 'opacity', kind: CompletionItemKind.Property, detail: 'Transparency (0-1)', insertText: 'opacity: ' },
  { label: 'font-size', kind: CompletionItemKind.Property, detail: 'Text size', insertText: 'font-size: ' },
  { label: 'font-color', kind: CompletionItemKind.Property, detail: 'Text color', insertText: 'font-color: ' },
  { label: 'animated', kind: CompletionItemKind.Property, detail: 'Animate connection', insertText: 'animated: ' },
  { label: 'bold', kind: CompletionItemKind.Property, detail: 'Bold text', insertText: 'bold: ' },
  { label: 'italic', kind: CompletionItemKind.Property, detail: 'Italic text', insertText: 'italic: ' },
  { label: 'underline', kind: CompletionItemKind.Property, detail: 'Underline text', insertText: 'underline: ' },
  { label: 'border-radius', kind: CompletionItemKind.Property, detail: 'Corner rounding', insertText: 'border-radius: ' },
  { label: 'shadow', kind: CompletionItemKind.Property, detail: 'Drop shadow', insertText: 'shadow: ' },
  { label: '3d', kind: CompletionItemKind.Property, detail: '3D effect', insertText: '3d: ' },
];

export const KEYWORDS: CompletionItem[] = [
  { label: 'direction', kind: CompletionItemKind.Keyword, detail: 'Layout direction' },
  { label: 'shape', kind: CompletionItemKind.Keyword, detail: 'Element shape' },
  { label: 'style', kind: CompletionItemKind.Keyword, detail: 'Styling container' },
  { label: 'vars', kind: CompletionItemKind.Keyword, detail: 'Variables container' },
];

export const DIRECTIONS: CompletionItem[] = [
  { label: 'up', kind: CompletionItemKind.Enum },
  { label: 'down', kind: CompletionItemKind.Enum },
  { label: 'left', kind: CompletionItemKind.Enum },
  { label: 'right', kind: CompletionItemKind.Enum },
];