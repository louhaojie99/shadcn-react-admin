import type { FC, ComponentProps } from "react"
import { Modal } from "../Modal"
import { ModalContent } from "../Modal/ModalContent"
import { ModalTrigger } from "../Modal/ModalTrigger"
import { ModalTitle } from "../Modal/ModalTitle"
import { cn } from "@/utils/cn"

export interface ImageProps extends Omit<ComponentProps<"img">, "alt"> {
  /** 图片的替代文本。 */
  alt: string
  /** 是否允许点击预览图片。 */
  preview?: boolean
}

export const Image: FC<ImageProps> = (props) => {
  const { preview = false, alt, src, srcSet, className, ...restProps } = props

  const image = (
    <img
      {...restProps}
      src={src}
      srcSet={srcSet}
      alt={alt}
      className={cn("max-w-full", className)}
    />
  )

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
          src={src}
          srcSet={srcSet}
          alt={alt}
          className="mx-auto max-h-[80dvh] max-w-full object-contain"
        />
      </ModalContent>
    </Modal>
  )
}
