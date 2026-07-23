import { type DragEvent, type ReactNode, useRef, useState } from 'react'
import { cn } from '../lib/cn'

export interface DropzoneProps {
  onFiles: (files: File[]) => void
  accept?: string
  multiple?: boolean
  children?: ReactNode
  className?: string
}

/** Click-to-pick or drag-and-drop file upload area. */
export function Dropzone({ onFiles, accept = 'image/*', multiple = true, children, className }: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [drag, setDrag] = useState(false)

  const emit = (list: FileList | null) => {
    if (list && list.length) onFiles(Array.from(list))
  }

  return (
    <button
      type="button"
      className={cn('cpos-dropzone', className)}
      data-drag={drag || undefined}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e: DragEvent) => { e.preventDefault(); setDrag(true) }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e: DragEvent) => { e.preventDefault(); setDrag(false); emit(e.dataTransfer.files) }}
    >
      {children ?? 'Drop images or click to upload'}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        onChange={(e) => { emit(e.target.files); e.target.value = '' }}
      />
    </button>
  )
}
