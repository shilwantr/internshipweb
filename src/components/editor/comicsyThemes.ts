import type { Monaco } from '@monaco-editor/react';

export type EditorThemeId = 'darkula-comicsy' | 'whitecula-comicsy';

export function registerComicsyThemes(monaco: Monaco) {
  // 1. DARKULA COMICSY — Deep comic-ink Darcula with punchy neon-comic syntax highlights
  monaco.editor.defineTheme('darkula-comicsy', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'comment', foreground: '7E85A3', fontStyle: 'italic' },
      { token: 'keyword', foreground: 'FF5C8A', fontStyle: 'bold' }, // Comic Magenta-Red
      { token: 'type', foreground: '4CE0FF', fontStyle: 'bold' }, // Comic Cyan
      { token: 'string', foreground: '5CFF8D' }, // Comic Neon Green
      { token: 'number', foreground: 'FFD93D', fontStyle: 'bold' }, // Comic Action Yellow
      { token: 'delimiter', foreground: 'F4F4F8' },
      { token: 'identifier', foreground: 'E8EAFF' },
      { token: 'function', foreground: 'B48EFF', fontStyle: 'bold' }, // Comic Violet
    ],
    colors: {
      'editor.background': '#16161E',
      'editor.foreground': '#F4F4F8',
      'editorLineNumber.foreground': '#5C6382',
      'editorLineNumber.activeForeground': '#FFD93D',
      'editor.lineHighlightBackground': '#232333',
      'editor.selectionBackground': '#FF5C8A44',
      'editorCursor.foreground': '#FFD93D',
      'editorIndentGuide.background': '#2A2B3D',
      'editorGutter.background': '#121219',
    },
  });

  // 2. WHITECULA COMICSY — Crisp comic-newsprint white with bold jet-black ink contrast
  monaco.editor.defineTheme('whitecula-comicsy', {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'comment', foreground: '6B7280', fontStyle: 'italic' },
      { token: 'keyword', foreground: 'E11D48', fontStyle: 'bold' }, // Comic Crimson Ink
      { token: 'type', foreground: '0284C7', fontStyle: 'bold' }, // Comic Cobalt Blue
      { token: 'string', foreground: '059669', fontStyle: 'bold' }, // Comic Emerald Ink
      { token: 'number', foreground: 'D97706', fontStyle: 'bold' }, // Comic Amber Ink
      { token: 'delimiter', foreground: '111111' },
      { token: 'identifier', foreground: '111827' },
      { token: 'function', foreground: '6D28D9', fontStyle: 'bold' }, // Comic Ink Purple
    ],
    colors: {
      'editor.background': '#FFFDF7',
      'editor.foreground': '#111111',
      'editorLineNumber.foreground': '#9CA3AF',
      'editorLineNumber.activeForeground': '#E11D48',
      'editor.lineHighlightBackground': '#FEF3C766',
      'editor.selectionBackground': '#FDE04788',
      'editorCursor.foreground': '#E11D48',
      'editorIndentGuide.background': '#E5E7EB',
      'editorGutter.background': '#F9F5EB',
    },
  });
}
