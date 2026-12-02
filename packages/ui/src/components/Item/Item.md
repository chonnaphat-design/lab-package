# Item

**Purpose:** One row of content about one thing, with optional media, a title and description, and actions, such as a trail in a list of saved trails.

## When to use

- A list of things of the same kind, each with an icon or thumbnail and one or two actions, such as saved trails.
- A row that opens a detail page, where the whole row is the link.
- A compact card with a photo on top, then a title and a description, such as a club.
- A single row of settings or account details with a button beside it.

## When not to use

| Instead of an item for…                                        | Use                                                       |
| -------------------------------------------------------------- | --------------------------------------------------------- |
| Data people compare across columns, such as amounts and dates  | **Table**                                                 |
| Rich content with several sections, a heading and a footer of actions | **Card**                                          |
| A list of commands, such as Edit and Delete                    | TODO: the package has no Menu yet.                        |
| A single action                                                | **Button**                                                |
| A row with more than two buttons                               | Fewer actions, or open a detail page. Buttons crowd the title on a narrow screen. |

## Writing the content

- **Title:** short and specific, such as "Martins Lookout Loop". It stays on one line and is cut with an ellipsis, so put the words that tell rows apart first.
- **Description:** one or two short facts, such as "Springwood, NSW · Hard · 11.4 mi". It is cut after two lines.
- **Actions:** an icon button for a quick action such as Save, or one short text button.

## Anatomy

| Part                | Role                                                                    |
| ------------------- | ----------------------------------------------------------------------- |
| **Item**            | The row: border or fill, rounded corners, padding. Can render as a link. |
| **ItemMedia**       | An icon or a square image before the content.                          |
| **ItemContent**     | Holds the title and description. Takes the space that's left.          |
| **ItemTitle**       | The title, one line.                                                    |
| **ItemDescription** | Muted supporting text under the title, up to two lines.                 |
| **ItemActions**     | Buttons after the content.                                              |
| **ItemHeader**      | A full-width row above the media and content, such as a photo.          |
| **ItemFooter**      | A full-width row below them, such as a count and a button.             |
| **ItemGroup**       | A list of Items, with the gap between them.                             |
| **ItemSeparator**   | A line between Items.                                                   |

## Import and use

Install the package, then import its stylesheet **once** at the root of your app, such as in `app/layout.tsx`:

```bash
npm install @chonny_iamsrithong/lab-package
```

```tsx
import "@chonny_iamsrithong/lab-package/styles.css"
```

Then import the component where you use it:

```tsx
import {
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
} from "@chonny_iamsrithong/lab-package"

<Item variant="outline">
  <ItemContent>
    <ItemTitle>Martins Lookout Loop</ItemTitle>
    <ItemDescription>Springwood, NSW · Hard · 11.4 mi</ItemDescription>
  </ItemContent>
</Item>
```

- Import only the parts you use.
- Item has no `"use client"` and needs none: it renders in Server Components. A file that passes a function, such as `onClick` on a button in ItemActions, must start with `"use client"`.
- Icons in the stories come from `lucide-react`. Install it in your app to use them: `npm install lucide-react`.

## Lists

ItemGroup is a list for screen readers, so they announce how many Items it holds.

- **Give each Item `role="listitem"`,** as the `List` story does.
- **Name the list** with `aria-label`, such as "Saved trails".
- **A link Item is the exception.** `role="listitem"` on the link would replace its link role. Wrap the link in a `div` with `role="listitem"` instead, as the `LinkList` story does.
- **Separators go inside a list item,** before the Item, as the `WithSeparators` story does. A list may only contain list items. Set the group's gap to 0 when you use separators.
- **Name each button after its Item,** such as `aria-label="Remove Martins Lookout Loop from saved"`, so it makes sense out of context.

## Links

To make the whole Item open one thing, render it as a link with `render={<a href="…" />}`, or your router's link, such as Next.js `<Link href="…" />`. The `AsLink` story does this.

- A link Item gets a muted fill on hover and the shared focus ring on keyboard focus.
- **Screen readers read the whole Item as the link's name.** Keep the title and description short.
- **Keep buttons out of a link Item.** A button inside a link is invalid HTML and confuses screen readers and keyboards. A chevron that only hints at the link is fine; hide it with `aria-hidden`.
- Only links get the hover fill. A plain Item must not look clickable.

## Props and variants

### Item

| Prop        | Default   | What it does                                                         |
| ----------- | --------- | -------------------------------------------------------------------- |
| `variant`   | `default` | `default`: no border or fill. `outline`: a 1px border. `muted`: a soft fill. |
| `size`      | `md`      | `md`: 16px × 14px padding, 14px gap. `sm`: 14px × 12px, 14px gap. `xs`: 12px × 10px, 10px gap. |
| `render`    | `<div>`   | The element to render, such as a link.                               |
| `className` | none      | For one-off tweaks, such as width.                                  |

Item has 18px corners at every size. With one line of title and description, an Item is 74px tall at `md`, 70px at `sm` and 64px at `xs`.

Item's `variant` names describe its surface, so they don't follow the package's `primary` … `link` scale. shadcn calls `md` `default`.

### ItemMedia

| Prop      | Default   | What it does                                                         |
| --------- | --------- | -------------------------------------------------------------------- |
| `variant` | `default` | `default`: no sizing. `icon`: a 16px icon. `image`: a square image, 40px at `md`, 32px at `sm`, 24px at `xs`, with 10px corners (8px at `xs`). |

With a description, an icon sits 2px down, level with the title's first line, and an image sits flush with the top of the title. Without one, media is centred.

- **Decorative image:** `alt=""` when the title already says what it shows, as the stories do.
- **Meaningful image:** describe it in `alt`.
- **Icons are decoration.** Hide them with `aria-hidden`.

### ItemTitle and ItemDescription

The title is one line and the description up to two; longer text is cut with an ellipsis. Screen readers still read the full text. A badge inside the title sits after the text.

ItemTitle is a `div`. If the page needs headings to navigate by, such as a list of clubs, put a heading inside it.

A link inside the description is underlined.

### ItemHeader and ItemFooter

Full-width rows above and below the media and content. The `ClubCard` story puts a 200px-tall photo with 18px corners in ItemHeader. The `HeaderAndFooter` story adds a member count and a Join button in ItemFooter.

### ItemActions

One or two buttons. Use **Button** with `size="sm"` (or `xs` in an `xs` Item). An icon-only button needs an `aria-label`.

### ItemGroup and ItemSeparator

ItemGroup stacks Items with a 16px gap, or 10px when they are `sm` and 8px when they are `xs`. ItemSeparator is a 1px line with 8px of space above and below.

Dark mode is applied automatically when a `.dark` class is set on a parent element.

## Contrast

| What                                   | Light | Dark | Needs     |
| -------------------------------------- | ----- | ---- | --------- |
| Description on the page                | 5.27  | 8.43 | 4.5       |
| Description on the `muted` fill        | 5.01  | 7.39 | 4.5       |
| Description on the hover fill          | 4.78  | 6.14 | 4.5       |
| Focus border against the page          | 5.25  | 4.60 | 3         |
| `outline` border against the page      | 1.23  | 1.26 | see below |
| Hover fill against the `muted` fill    | 1.05  | 1.20 | none      |

The border and fills are decoration: an Item is identified by its content, so WCAG 1.4.11 doesn't require 3:1. On a `muted` link Item the hover change is very faint; the cursor still changes. TODO: decide whether `muted` links need a stronger hover. axe (WCAG 2.2 AA) passes every story.

## Tokens used

| Token                | Used for                                              |
| -------------------- | ----------------------------------------------------- |
| `--border`           | `outline` border, and ItemSeparator                   |
| `--muted`            | `muted` fill at 50%, and the hover fill of a link Item |
| `--muted-foreground` | Description text                                      |
| `--ring`             | Focus border and ring                                 |
| `--link`             | A link in the description, on hover                   |
| `--radius`           | Corners: 1.8 × `--radius` (18px) for the Item, 1 × (10px) for image media, 0.8 × (8px) at `xs` |

## Example

The `Playground` story:

```tsx
import { HeartIcon, MountainIcon } from "lucide-react"
import {
  Button,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@chonny_iamsrithong/lab-package"

<Item variant="outline">
  <ItemMedia variant="icon">
    <MountainIcon aria-hidden />
  </ItemMedia>
  <ItemContent>
    <ItemTitle>Martins Lookout Loop</ItemTitle>
    <ItemDescription>Springwood, NSW · Hard · 11.4 mi</ItemDescription>
  </ItemContent>
  <ItemActions>
    <Button
      variant="outline"
      size="sm"
      iconOnly
      aria-label="Save Martins Lookout Loop"
    >
      <HeartIcon />
    </Button>
  </ItemActions>
</Item>
```
