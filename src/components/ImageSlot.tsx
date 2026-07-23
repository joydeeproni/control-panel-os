import { type DragEvent, useState } from 'react'
import { cn } from '../lib/cn'
import { TextInput } from './TextInput'

export interface SlotImage {
  src: string
  name?: string
  caption?: string
  link?: string
}

export interface ImageSlotProps {
  /** Zero-based slot index; shown as "Slot {index + 1}". */
  index: number
  /** The uploaded image, or null/undefined for an empty (drop) slot. */
  image?: SlotImage | null
  showCaption?: boolean
  showLink?: boolean
  captionPlaceholder?: string
  linkPlaceholder?: string
  onFiles?: (files: File[]) => void
  onCaption?: (value: string) => void
  onLink?: (value: string) => void
  onCrop?: () => void
  onRemove?: () => void
  className?: string
}

/** A single media slot: an empty drop target, or a filled card with a
 * thumbnail plus caption/link fields and crop/remove actions. */
export function ImageSlot({
  index, image, showCaption = true, showLink = true,
  captionPlaceholder = 'Caption', linkPlaceholder = 'Link URL',
  onFiles, onCaption, onLink, onCrop, onRemove, className,
}: ImageSlotProps) {
  const [drag, setDrag] = useState(false)
  const filled = !!image

  const dropProps = onFiles && {
    onDragOver: (e: DragEvent) => { e.preventDefault(); setDrag(true) },
    onDragLeave: () => setDrag(false),
    onDrop: (e: DragEvent) => {
      e.preventDefault(); setDrag(false)
      if (e.dataTransfer.files.length) onFiles(Array.from(e.dataTransfer.files))
    },
  }

  return (
    <div
      className={cn('cpos-slot', !filled && 'cpos-slot--empty', drag && 'cpos-slot--drag', className)}
      {...dropProps}
    >
      <div className="cpos-slot__thumb">
        {filled && <img src={image!.src} alt={image!.name ?? ''} draggable={false} />}
      </div>
      <div className="cpos-slot__body">
        <span className="cpos-slot__name">Slot {index + 1}</span>
        <span className="cpos-slot__meta">{filled ? (image!.name ?? 'Image') : 'Drop image'}</span>
        {filled && showCaption && onCaption && (
          <TextInput small value={image!.caption ?? ''} placeholder={captionPlaceholder} onChange={onCaption} />
        )}
        {filled && showLink && onLink && (
          <TextInput small type="url" value={image!.link ?? ''} placeholder={linkPlaceholder} onChange={onLink} />
        )}
      </div>
      {filled && (
        <div className="cpos-slot__actions">
          {onCrop && <button type="button" title="Crop" className="cpos-slot__action" onClick={onCrop}>⛶</button>}
          {onRemove && <button type="button" title="Remove" className="cpos-slot__action" onClick={onRemove}>✕</button>}
        </div>
      )}
    </div>
  )
}
