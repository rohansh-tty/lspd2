"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.oldValidateD2Document = oldValidateD2Document;
exports.validateD2Document = validateD2Document;
const node_1 = require("vscode-languageserver/node");
const VALID_SHAPES = new Set([
    'rectangle', 'square', 'page', 'parallelogram', 'document',
    'cylinder', 'queue', 'package', 'step', 'callout', 'stored_data',
    'person', 'diamond', 'oval', 'circle', 'hexagon', 'cloud'
]);
const VALID_STYLE_PROPS = new Set([
    'fill', 'stroke', 'stroke-width', 'stroke-dash', 'opacity',
    'font-size', 'font-color', 'animated', 'bold', 'italic',
    'underline', 'border-radius', 'shadow', '3d'
]);
function oldValidateD2Document(textDocument) {
    const diagnostics = [];
    const text = textDocument.getText();
    const lines = text.split('\n');
    lines.forEach((line, i) => {
        // Validate shape values
        const shapeMatch = line.match(/shape:\s*(\w+)/);
        if (shapeMatch && !VALID_SHAPES.has(shapeMatch[1])) {
            diagnostics.push({
                severity: node_1.DiagnosticSeverity.Error,
                range: {
                    start: { line: i, character: 0 },
                    end: { line: i, character: line.length }
                },
                message: `Unknown shape '${shapeMatch[1]}'. Valid shapes: ${Array.from(VALID_SHAPES).join(', ')}`,
                source: 'lspd2'
            });
        }
        // Validate style properties
        const stylePropMatch = line.match(/style\.(\w+(-\w+)*):/);
        if (stylePropMatch && !VALID_STYLE_PROPS.has(stylePropMatch[1])) {
            diagnostics.push({
                severity: node_1.DiagnosticSeverity.Error,
                range: {
                    start: { line: i, character: 0 },
                    end: { line: i, character: line.length }
                },
                message: `Unknown style property '${stylePropMatch[1]}'`,
                source: 'lspd2'
            });
        }
    });
    return diagnostics;
}
function validateD2Document(textDocument) {
    const diagnostics = [];
    const text = textDocument.getText();
    const lines = text.split('\n');
    // Track defined nodes
    const definedNodes = new Set();
    lines.forEach((line, i) => {
        // Collect defined nodes (basic: anything with ":")
        const nodeMatch = line.match(/^(\w+):/);
        if (nodeMatch) {
            definedNodes.add(nodeMatch[1]);
        }
        // Validate shape values
        const shapeMatch = line.match(/shape:\s*(\w+)/);
        if (shapeMatch && !VALID_SHAPES.has(shapeMatch[1])) {
            diagnostics.push({
                severity: node_1.DiagnosticSeverity.Error,
                range: {
                    start: { line: i, character: line.indexOf(shapeMatch[1]) },
                    end: { line: i, character: line.indexOf(shapeMatch[1]) + shapeMatch[1].length }
                },
                message: `Unknown shape '${shapeMatch[1]}'. Did you mean '${findClosestMatch(shapeMatch[1], VALID_SHAPES)}'?`,
                source: 'lspd2'
            });
        }
        // Validate connections reference defined nodes
        const connectionMatch = line.match(/(\w+)\s*->\s*(\w+)/);
        if (connectionMatch) {
            const [_, source, target] = connectionMatch;
            if (!definedNodes.has(source)) {
                diagnostics.push({
                    severity: node_1.DiagnosticSeverity.Warning,
                    range: {
                        start: { line: i, character: line.indexOf(source) },
                        end: { line: i, character: line.indexOf(source) + source.length }
                    },
                    message: `'${source}' is not defined`,
                    source: 'lspd2'
                });
            }
            if (!definedNodes.has(target)) {
                diagnostics.push({
                    severity: node_1.DiagnosticSeverity.Warning,
                    range: {
                        start: { line: i, character: line.indexOf(target) },
                        end: { line: i, character: line.indexOf(target) + target.length }
                    },
                    message: `'${target}' is not defined`,
                    source: 'lspd2'
                });
            }
        }
    });
    return diagnostics;
}
// Fuzzy match helper
function findClosestMatch(input, validSet) {
    let closest = '';
    let minDistance = Infinity;
    for (const valid of validSet) {
        const distance = levenshteinDistance(input, valid);
        if (distance < minDistance) {
            minDistance = distance;
            closest = valid;
        }
    }
    return closest;
}
function levenshteinDistance(a, b) {
    const matrix = [];
    for (let i = 0; i <= b.length; i++) {
        matrix[i] = [i];
    }
    for (let j = 0; j <= a.length; j++) {
        matrix[0][j] = j;
    }
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            }
            else {
                matrix[i][j] = Math.min(matrix[i - 1][j - 1] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j] + 1);
            }
        }
    }
    return matrix[b.length][a.length];
}
//# sourceMappingURL=d2-validator.js.map