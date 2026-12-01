import type { ComponentProps } from "react"
import { Modal } from "../Modal"
import { ModalContent } from "../Modal/ModalContent"
import { ModalTrigger } from "../Modal/ModalTrigger"
import { ModalTitle } from "../Modal/ModalTitle"
import { cn } from "@/utils/lib/cn"

export type ImageProps = Omit<ComponentProps<"img">, "alt"> & { alt: string; preview?: boolean }
export function Image({ preview = false, alt, className, ...props }: ImageProps) {
  const image = <img {...props} alt={alt} className={cn("max-w-full", className)} />
  if (!preview) return image
  return (
    <Modal>
      <ModalTrigger asChild>
        <button
          type="button"
          aria-label={alt ? `预览：${alt}` : "预览图片"}
          className="inline-block max-w-full cursor-zoom-in"
        >
          {image}
        </button>
      </ModalTrigger>
      <ModalContent aria-describedby={undefined} className="sm:max-w-4xl">
        <ModalTitle className="sr-only">{alt || "图片预览"}</ModalTitle>
        <img
          src={props.src}
          srcSet={props.srcSet}
          alt={alt}
          className="mx-auto max-h-[80dvh] max-w-full object-contain"
        />
      </ModalContent>
    </Modal>
  )
}
