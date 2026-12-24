import React, { useEffect, useRef } from 'react';
import Editor, { type OnMount } from '@monaco-editor/react';
import type { SupportedLanguage } from '../../data/blind75/types';
import { type EditorThemeId, registerComicsyThemes } from './comicsyThemes';

const MONACO_LANG_MAP: Record<SupportedLanguage, string> = {
  cpp: 'cpp',
  c: 'c',
  java: 'java',
  python: 'python',
};

interface Props {
  slug: string;
  language: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  code: string;
  onCodeChange: (val: string) => void;
  theme: EditorThemeId;
  onThemeToggle: () => void;
  onReset: () => void;
  onRun: () => void;
  onSubmit: () => void;
  isRunning: boolean;
}

export const ComicsyCodeEditor: React.FC<Props> = ({
  language,
  onLanguageChange,
  code,
  onCodeChange,
  theme,
  onThemeToggle,
  onReset,
  onRun,
  onSubmit,
  isRunning,
}) => {
  const isDark = theme === 'darkula-comicsy';
  const runRef = useRef(onRun);
  const submitRef = useRef(onSubmit);

  useEffect(() => {
    runRef.current = onRun;
    submitRef.current = onSubmit;
  }, [onRun, onSubmit]);

  const handleMount: OnMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => runRef.current());
    editor.addCommand(
      monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.Enter,
      () => submitRef.current()
    );
  };

  return (
    <div
      className={`flex flex-col h-full rounded-xl border-[3px] border-[#111111] shadow-[5px_5px_0px_#111111] overflow-hidden ${
        isDark ? 'bg-[#16161E] text-[#F4F4F8]' : 'bg-[#FFFDF7] text-[#111111]'
      }`}
    >
      {/* Comicsy Top Toolbar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b-[3px] border-[#111111] ${
          isDark ? 'bg-[#222230]' : 'bg-[#FFE97F]'
        }`}
      >
        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value as SupportedLanguage)}
            aria-label="Select programming language"
            className="px-2.5 py-1 text-xs font-black uppercase tracking-wide rounded-md border-2 border-[#111111] bg-white text-[#111111] shadow-[2px_2px_0px_#111111] cursor-pointer"
          >
            <option value="cpp">C++ 17</option>
            <option value="c">C (GCC)</option>
            <option value="java">Java 15</option>
            <option value="python">Python 3</option>
          </select>

          <button
            type="button"
            onClick={onThemeToggle}
            className="px-2.5 py-1 text-xs font-black uppercase tracking-wide rounded-md border-2 border-[#111111] bg-[#A78BFA] text-[#111111] shadow-[2px_2px_0px_#111111] active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
          >
            {isDark ? 'Darkula Comicsy' : 'Whitecula Comicsy'}
          </button>

          <button
            type="button"
            onClick={onReset}
            className="px-2.5 py-1 text-xs font-bold rounded-md border-2 border-[#111111] bg-white text-[#111111] shadow-[2px_2px_0px_#111111] cursor-pointer"
          >
            Reset
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={isRunning}
            onClick={onRun}
            title="Ctrl/Cmd + Enter"
            className="px-3.5 py-1.5 text-xs font-black uppercase rounded-md border-2 border-[#111111] bg-[#38BDF8] text-[#111111] shadow-[3px_3px_0px_#111111] disabled:opacity-50 active:translate-x-[2px] active:translate-y-[2px] cursor-pointer"
          >
            {isRunning ? 'Running...' : 'Run Samples'}
          </button>
          <button
            type="button"
            disabled={isRunning}
            onClick={onSubmit}
            title="Ctrl/Cmd + Shift + Enter"
            className="px-4 py-1.5 text-xs font-black uppercase rounded-md border-2 border-[#111111] bg-[#00E676] text-[#111111] shadow-[3px_3px_0px_#111111] disabled:opacity-50 active:translate-x-[2px] active:translate-y-[2px] cursor-pointer"
          >
            Submit & Judge
          </button>
        </div>
      </div>

      {/* Monaco Surface */}
      <div className="flex-1 min-h-[380px]">
        <Editor
          beforeMount={registerComicsyThemes}
          height="380px"
          language={MONACO_LANG_MAP[language]}
          value={code}
          theme={theme}
          onChange={(v) => onCodeChange(v ?? '')}
          onMount={handleMount}
          options={{
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            fontLigatures: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            padding: { top: 12, bottom: 12 },
            cursorBlinking: 'smooth',
          }}
        />
      </div>
    </div>
  );
};
