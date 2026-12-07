'use client'

import { useRef, useState } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import { cn } from '@/lib/utils'

interface RichTextEditorProps {
  content: string
  onChange: (html: string) => void
  className?: string
}

export default function RichTextEditor({
  content,
  onChange,
  className,
}: RichTextEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploadingImg, setUploadingImg] = useState(false)
  const [uploadErr, setUploadErr] = useState('')

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Image.configure({
        HTMLAttributes: {
          class: 'rounded-lg max-w-full h-auto my-4 border border-white/10',
        },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          rel: 'noopener noreferrer',
          class: 'text-blue-light underline underline-offset-2',
        },
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    },
    editorProps: {
      attributes: {
        class: 'tiptap prose-brightants min-h-[380px] focus:outline-none',
      },
    },
  })

  if (!editor) {
    return (
      <div className="rounded-xl border border-white/[0.10] bg-card min-h-[420px] animate-pulse" />
    )
  }

  const handleImageUpload = async (file: File | null) => {
    if (!file) return
    setUploadingImg(true)
    setUploadErr('')
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      if (!res.ok || !data?.data?.url) {
        throw new Error(data.error || 'Image upload failed')
      }
      editor.chain().focus().setImage({ src: data.data.url }).run()
    } catch (err) {
      setUploadErr(err instanceof Error ? err.message : 'Image upload failed')
    } finally {
      setUploadingImg(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const setLink = () => {
    const previousUrl = editor.getAttributes('link').href || ''
    const url = window.prompt('Enter URL (https://... or /path):', previousUrl)
    if (url === null) return
    const trimmed = url.trim()
    if (!trimmed) {
      editor.chain().focus().unsetLink().run()
      return
    }
    if (
      !/^https?:\/\//i.test(trimmed) &&
      !trimmed.startsWith('/') &&
      !trimmed.startsWith('mailto:')
    ) {
      setUploadErr('Link URL must start with https://, http://, mailto:, or /')
      return
    }
    setUploadErr('')
    editor.chain().focus().setLink({ href: trimmed }).run()
  }

  const ToolbarBtn = ({
    onClick,
    active,
    children,
    title,
    disabled,
  }: {
    onClick: () => void
    active?: boolean
    children: React.ReactNode
    title: string
    disabled?: boolean
  }) => (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-label={title}
      disabled={disabled}
      className={cn(
        'px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors duration-150 disabled:opacity-40',
        active
          ? 'bg-blue text-white'
          : 'text-text-secondary hover:text-text hover:bg-white/[0.08]'
      )}
    >
      {children}
    </button>
  )

  return (
    <div
      className={cn(
        'border border-white/[0.10] rounded-xl overflow-hidden bg-card focus-within:border-blue-light/60 transition-colors',
        className
      )}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 border-b border-white/[0.08] bg-surface">
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleBold().run()}
          active={editor.isActive('bold')}
          title="Bold"
        >
          <strong>B</strong>
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleItalic().run()}
          active={editor.isActive('italic')}
          title="Italic"
        >
          <em>I</em>
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleStrike().run()}
          active={editor.isActive('strike')}
          title="Strikethrough"
        >
          <span className="line-through">S</span>
        </ToolbarBtn>

        <span className="w-px h-5 bg-white/[0.10] mx-1" aria-hidden="true" />

        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          active={editor.isActive('heading', { level: 2 })}
          title="Heading 2"
        >
          H2
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          active={editor.isActive('heading', { level: 3 })}
          title="Heading 3"
        >
          H3
        </ToolbarBtn>

        <span className="w-px h-5 bg-white/[0.10] mx-1" aria-hidden="true" />

        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive('bulletList')}
          title="Bullet list"
        >
          List
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editor.isActive('orderedList')}
          title="Numbered list"
        >
          1. List
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          active={editor.isActive('blockquote')}
          title="Blockquote"
        >
          Quote
        </ToolbarBtn>

        <span className="w-px h-5 bg-white/[0.10] mx-1" aria-hidden="true" />

        <ToolbarBtn
          onClick={setLink}
          active={editor.isActive('link')}
          title="Add or edit link"
        >
          Link
        </ToolbarBtn>
        {editor.isActive('link') && (
          <ToolbarBtn
            onClick={() => editor.chain().focus().unsetLink().run()}
            title="Remove link"
          >
            Unlink
          </ToolbarBtn>
        )}
        <ToolbarBtn
          onClick={() => fileInputRef.current?.click()}
          disabled={uploadingImg}
          title="Upload image into post"
        >
          {uploadingImg ? 'Uploading...' : 'Image'}
        </ToolbarBtn>

        <span className="w-px h-5 bg-white/[0.10] mx-1" aria-hidden="true" />

        <ToolbarBtn
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          title="Undo"
        >
          Undo
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          title="Redo"
        >
          Redo
        </ToolbarBtn>
      </div>

      {uploadErr && (
        <div className="px-3 py-2 text-xs text-red-pale bg-red/10 border-b border-red/20">
          {uploadErr}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={(e) => handleImageUpload(e.target.files?.[0] ?? null)}
      />

      {/* Editor surface */}
      <div className="bg-[#18171b]">
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}
