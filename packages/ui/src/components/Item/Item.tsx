import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "../../lib/utils"

import styles from "./Item.module.css"

export type ItemVariant = "default" | "outline" | "muted"

export type ItemSize = "xs" | "sm" | "md"

export type ItemProps = useRender.ComponentProps<"div"> & {
  /** Border and fill: none (default), a 1px border (outline) or a soft fill (muted). @default "default" */
  variant?: ItemVariant
  /** Padding and gap: md (16px × 14px), sm (14px × 12px) or xs (12px × 10px). @default "md" */
  size?: ItemSize
}

export type ItemMediaVariant = "default" | "icon" | "image"

export type ItemMediaProps = React.ComponentProps<"div"> & {
  /** `icon` sizes an svg to 16px. `image` crops an img to a 40/32/24px square. @default "default" */
  variant?: ItemMediaVariant
}

/** A vertical list of Items. Give each Item inside it `role="listitem"`. */
function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="list"
      data-slot="item-group"
      className={cn(styles.group, className)}
      {...props}
    />
  )
}

/** A horizontal line between Items. */
function ItemSeparator({ className, ...props }: SeparatorPrimitive.Props) {
  return (
    <SeparatorPrimitive
      data-slot="item-separator"
      orientation="horizontal"
      className={cn(styles.separator, className)}
      {...props}
    />
  )
}

/** One row of content: media, a title and description, and actions. */
function Item({
  className,
  variant = "default",
  size = "md",
  render,
  ...props
}: ItemProps) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">({ className: cn(styles.root, className) }, props),
    render,
    // State is emitted as data-slot / data-variant / data-size attributes.
    state: {
      slot: "item",
      variant,
      size,
    },
  })
}

function ItemMedia({
  className,
  variant = "default",
  ...props
}: ItemMediaProps) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(styles.media, className)}
      {...props}
    />
  )
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-content"
      className={cn(styles.content, className)}
      {...props}
    />
  )
}

/** The Item's title, one line. It is a div: put a heading inside it if the page needs one. */
function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-title"
      className={cn(styles.title, className)}
      {...props}
    />
  )
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="item-description"
      className={cn(styles.description, className)}
      {...props}
    />
  )
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-actions"
      className={cn(styles.actions, className)}
      {...props}
    />
  )
}

/** A full-width row above the media and content, such as a photo. */
function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-header"
      className={cn(styles.header, className)}
      {...props}
    />
  )
}

/** A full-width row below the media and content. */
function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-footer"
      className={cn(styles.footer, className)}
      {...props}
    />
  )
}

export {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
}
