"use client";

import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import {
  LuBold, LuItalic, LuList, LuListOrdered, LuCode, LuUndo, LuRedo, LuTrash2,
} from "react-icons/lu";
import clsx from "clsx";

export default function NoteEditor({
  storageKey = "mystudysphere-notes",
  placeholder = "Write your notes here…",
}: {
  storageKey?: string;
  placeholder?: string;
}) {
  const editor = useEditor({
    extensions: [
      // Disable StarterKit's history and add our own History explicitly
      Placeholder.configure({ placeholder }),
    ],
    content: "<p></p>",
    autofocus: false,
    editable: true,
    immediatelyRender: false, // avoids hydration mismatch in Next.js
    editorProps: {
      // Put styling directly on the contenteditable node
      attributes: {
        class:
          "min-h-[320px] rounded-xl border border-slate-200 p-4 prose prose-slate max-w-none focus:outline-none",
      },
    },
  });

  // Load saved HTML
  useEffect(() => {
    if (!editor) return;
    const saved = typeof window !== "undefined" ? localStorage.getItem(storageKey) : null;
    if (saved) editor.commands.setContent(saved, false);
  }, [editor, storageKey]);

  // Persist on change
  useEffect(() => {
    if (!editor) return;
    const unsub = editor.on("update", () => {
      localStorage.setItem(storageKey, editor.getHTML());
    });
    return () => { unsub?.(); };
  }, [editor, storageKey]);

  if (!editor) return null;

  const Btn = ({
    onClick,
    active = false,
    disabled = false,
    children,
    label,
  }: {
    onClick: () => void;
    active?: boolean;
    disabled?: boolean;
    children: React.ReactNode;
    label: string;
  }) => (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={clsx(
        "h-9 w-9 inline-flex items-center justify-center rounded-md border",
        active ? "bg-sky-50 border-sky-300 text-sky-700" : "bg-white border-slate-200 text-slate-700",
        disabled && "opacity-50 cursor-not-allowed"
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );

  return (
    <div className="rounded-2xl bg-white shadow ring-1 ring-slate-200">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 p-3 border-b border-slate-200">
        <Btn onClick={() => editor.chain().focus().toggleBold().run()}
             active={editor.isActive("bold")} label="Bold">
          <LuBold size={16} />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleItalic().run()}
             active={editor.isActive("italic")} label="Italic">
          <LuItalic size={16} />
        </Btn>

        <span className="mx-1 h-5 w-px bg-slate-200" />

        {/* Lists */}
        <Btn onClick={() => editor.chain().focus().toggleBulletList().run()}
             active={editor.isActive("bulletList")} label="Bullet list">
          <LuList size={16} />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleOrderedList().run()}
             active={editor.isActive("orderedList")} label="Ordered list">
          <LuListOrdered size={16} />
        </Btn>

        {/* Code block */}
        <Btn onClick={() => editor.chain().focus().toggleCodeBlock().run()}
             active={editor.isActive("codeBlock")} label="Code block">
          <LuCode size={16} />
        </Btn>

        <span className="mx-1 h-5 w-px bg-slate-200" />

        {/* History */}
        <Btn onClick={() => editor.chain().focus().undo().run()}
             disabled={!editor.can().undo()} label="Undo">
          <LuUndo size={16} />
        </Btn>
        <Btn onClick={() => editor.chain().focus().redo().run()}
             disabled={!editor.can().redo()} label="Redo">
          <LuRedo size={16} />
        </Btn>

        <span className="mx-1 h-5 w-px bg-slate-200" />

        {/* Clear (use setContent for reliability across versions) */}
        <Btn onClick={() => editor.chain().focus().setContent("<p></p>", false).run()}
             label="Clear">
          <LuTrash2 size={16} />
        </Btn>
      </div>

      {/* Editor surface */}
      <div className="p-4">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
