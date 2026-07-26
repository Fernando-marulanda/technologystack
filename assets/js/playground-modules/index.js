/**
 * index.js
 * Registry of specialized playground modules.
 * Maps playground IDs to their custom renderers.
 */

import * as cssTools from './css-tools.js';
import * as jsonTools from './json-tools.js';
import * as regexTools from './regex-tools.js';
import * as colorLab from './color-lab.js';
import * as diffViewer from './diff-viewer.js';
import * as markdownTools from './markdown-tools.js';
import * as sqlTools from './sql-tools.js';
import * as editorEnhanced from './editor-enhanced.js';
import * as textTools from './text-tools.js';

export const registry = {
  'css': cssTools,
  'json': jsonTools,
  'regex': regexTools,
  'color-lab': colorLab,
  'diff-viewer': diffViewer,
  'markdown': markdownTools,
  'sql': sqlTools,
  'typescript': editorEnhanced,
  'python': editorEnhanced,
  'php': editorEnhanced,
  'bash': editorEnhanced,
  'powershell': editorEnhanced,
  'cron': editorEnhanced,
  'dockerfile': editorEnhanced,
  'gitignore': editorEnhanced,
  'openapi': editorEnhanced,
  'toml': editorEnhanced,
  'ini': editorEnhanced,
  'yaml': editorEnhanced,
  'base64': textTools,
  'url': textTools,
  'unicode': textTools,
  'uuid': textTools,
  'jwt': textTools,
  'svg': editorEnhanced,
  'ascii': textTools,
  'csv': editorEnhanced,
  'html': null,
  'xml': editorEnhanced
};

export function getRenderer(id) {
  return registry[id] || null;
}
