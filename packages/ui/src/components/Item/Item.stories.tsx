import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  ChevronRightIcon,
  HeartIcon,
  MapPinIcon,
  MountainIcon,
  UsersIcon,
} from "lucide-react"

import { Badge } from "../Badge"
import { Button } from "../Button"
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
  type ItemSize,
  type ItemVariant,
} from "./Item"

const variants: ItemVariant[] = ["default", "outline", "muted"]
const sizes: ItemSize[] = ["md", "sm", "xs"]

/** A local placeholder photo, so stories don't load anything from the network. */
function photo(from: string, to: string, width = 640, height = 400) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="${width}" height="${height}" fill="url(#g)"/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const trails = [
  {
    name: "Martins Lookout Loop",
    place: "Springwood, NSW · Hard · 11.4 mi",
    colors: ["#c3e88d", "#4f7a28"],
  },
  {
    name: "Grand Canyon Track",
    place: "Blackheath, NSW · Moderate · 3.9 mi",
    colors: ["#9bd1e5", "#2f6f86"],
  },
  {
    name: "Wentworth Falls Circuit",
    place: "Wentworth Falls, NSW · Easy · 2.1 mi",
    colors: ["#f2c89b", "#9a5a2c"],
  },
] as const

const meta = {
  title: "Components/Item",
  component: Item,
  tags: ["autodocs"],
  args: {
    variant: "outline",
    size: "md",
  },
  argTypes: {
    variant: { control: "inline-radio", options: variants },
    size: { control: "inline-radio", options: sizes },
    className: { control: "text" },
    render: { control: false },
  },
  decorators: [
    // A phone-width column; the StateMatrix story sets `wide` to get more room.
    (Story, { parameters }) => (
      <div className={parameters.wide ? "w-[64rem] max-w-full" : "w-[24rem] max-w-full"}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Item>

export default meta
type Story = StoryObj<typeof meta>

/** Change variant and size with the controls. */
export const Playground: Story = {
  render: (args) => (
    <Item {...args}>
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
  ),
}

/** `default` has no border or fill, `outline` a 1px border, `muted` a soft fill. */
export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {variants.map((variant) => (
        <Item key={variant} {...args} variant={variant}>
          <ItemContent>
            <ItemTitle>Variant {variant}</ItemTitle>
            <ItemDescription>Springwood, NSW · Hard · 11.4 mi</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </div>
  ),
}

/** Padding, gap and image size shrink with `size`: 40px, 32px and 24px images. */
export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {sizes.map((size) => (
        <Item key={size} {...args} size={size}>
          <ItemMedia variant="image">
            <img src={photo("#c3e88d", "#4f7a28", 80, 80)} alt="" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Size {size}</ItemTitle>
            <ItemDescription>Springwood, NSW · Hard · 11.4 mi</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button
              variant="outline"
              size={size === "xs" ? "xs" : "sm"}
              iconOnly
              aria-label={`Save trail (size ${size})`}
            >
              <HeartIcon />
            </Button>
          </ItemActions>
        </Item>
      ))}
    </div>
  ),
}

/**
 * `ItemMedia` variants. With a description, an icon sits 2px down, level with
 * the title; an image sits flush with the top. Without one, media is centred.
 */
export const Media: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Item {...args}>
        <ItemContent>
          <ItemTitle>No media</ItemTitle>
          <ItemDescription>Springwood, NSW · Hard · 11.4 mi</ItemDescription>
        </ItemContent>
      </Item>
      <Item {...args}>
        <ItemMedia variant="icon">
          <MapPinIcon aria-hidden />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Icon</ItemTitle>
          <ItemDescription>Springwood, NSW · Hard · 11.4 mi</ItemDescription>
        </ItemContent>
      </Item>
      <Item {...args}>
        <ItemMedia variant="image">
          <img src={photo("#9bd1e5", "#2f6f86", 80, 80)} alt="" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Image</ItemTitle>
          <ItemDescription>Springwood, NSW · Hard · 11.4 mi</ItemDescription>
        </ItemContent>
      </Item>
      <Item {...args}>
        <ItemMedia variant="icon">
          <MapPinIcon aria-hidden />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Icon, no description</ItemTitle>
        </ItemContent>
      </Item>
    </div>
  ),
}

/**
 * The whole Item is one link, through `render`. It shows the focus ring on
 * keyboard focus and a muted fill on hover. Keep buttons out of a link Item:
 * the chevron is decoration, hidden from screen readers.
 */
export const AsLink: Story = {
  render: (args) => (
    <Item {...args} render={<a href="#martins-lookout" />}>
      <ItemMedia variant="image">
        <img src={photo("#c3e88d", "#4f7a28", 80, 80)} alt="" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Martins Lookout Loop</ItemTitle>
        <ItemDescription>Springwood, NSW · Hard · 11.4 mi</ItemDescription>
      </ItemContent>
      <ItemActions>
        <ChevronRightIcon aria-hidden className="size-4" />
      </ItemActions>
    </Item>
  ),
}

/**
 * A list of links. `role="listitem"` goes on a wrapper, because on the link
 * itself it would replace the link role.
 */
export const LinkList: Story = {
  render: (args) => (
    <ItemGroup aria-label="Nearby trails">
      {trails.map((trail) => (
        <div role="listitem" key={trail.name}>
          <Item {...args} render={<a href={`#${trail.name}`} />}>
            <ItemMedia variant="image">
              <img src={photo(trail.colors[0], trail.colors[1], 80, 80)} alt="" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{trail.name}</ItemTitle>
              <ItemDescription>{trail.place}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <ChevronRightIcon aria-hidden className="size-4" />
            </ItemActions>
          </Item>
        </div>
      ))}
    </ItemGroup>
  ),
}

/**
 * A club card: a 200px photo in `ItemHeader`, then the title and description.
 * The photo's 18px corners match the Item's.
 */
export const ClubCard: Story = {
  render: (args) => (
    <Item {...args}>
      <ItemHeader>
        <img
          src={photo("#c3e88d", "#4f7a28")}
          alt=""
          className="h-[200px] w-full rounded-2xl object-cover"
        />
      </ItemHeader>
      <ItemContent>
        <ItemTitle>Blue Mountains Walkers</ItemTitle>
        <ItemDescription>
          Weekend hikes around Katoomba, from easy lookouts to full-day
          circuits. All levels welcome.
        </ItemDescription>
      </ItemContent>
    </Item>
  ),
}

/** `ItemFooter` is a full-width row under the content, for a count and an action. */
export const HeaderAndFooter: Story = {
  render: (args) => (
    <Item {...args}>
      <ItemHeader>
        <img
          src={photo("#9bd1e5", "#2f6f86")}
          alt=""
          className="h-[200px] w-full rounded-2xl object-cover"
        />
      </ItemHeader>
      <ItemContent>
        <ItemTitle>
          Sydney Trail Runners <Badge variant="secondary">New</Badge>
        </ItemTitle>
        <ItemDescription>Tuesday and Saturday runs on bush tracks.</ItemDescription>
      </ItemContent>
      <ItemFooter>
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <UsersIcon aria-hidden className="size-4" /> 128 members
        </span>
        <Button size="sm">Join club</Button>
      </ItemFooter>
    </Item>
  ),
}

/**
 * A plain list in an `ItemGroup`, with media and actions. The group is a
 * list, so each Item gets `role="listitem"`. Name each button after its Item.
 */
export const List: Story = {
  args: { variant: "default" },
  render: (args) => (
    <ItemGroup aria-label="Saved trails">
      {trails.map((trail) => (
        <Item {...args} role="listitem" key={trail.name}>
          <ItemMedia variant="image">
            <img src={photo(trail.colors[0], trail.colors[1], 80, 80)} alt="" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{trail.name}</ItemTitle>
            <ItemDescription>{trail.place}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button
              variant="outline"
              size="sm"
              iconOnly
              aria-label={`Remove ${trail.name} from saved`}
            >
              <HeartIcon />
            </Button>
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  ),
}

/** `ItemSeparator` draws a line between Items. Set the group's gap to 0 with it. */
export const WithSeparators: Story = {
  args: { variant: "default", size: "sm" },
  render: (args) => (
    <ItemGroup aria-label="Saved trails" className="gap-0">
      {trails.map((trail, index) => (
        <div role="listitem" key={trail.name}>
          {index > 0 && <ItemSeparator />}
          <Item {...args}>
            <ItemMedia variant="icon">
              <MountainIcon aria-hidden />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{trail.name}</ItemTitle>
              <ItemDescription>{trail.place}</ItemDescription>
            </ItemContent>
          </Item>
        </div>
      ))}
    </ItemGroup>
  ),
}

/**
 * Every variant at every size, plain and as a link. Hover and focus-visible
 * need a real pointer or keyboard: try them on the link column.
 */
export const StateMatrix: Story = {
  parameters: { wide: true },
  render: (args) => (
    <table className="w-full table-fixed border-separate border-spacing-x-4 border-spacing-y-3 text-sm">
      <thead>
        <tr>
          <th scope="col" className="w-20">
            <span className="sr-only">Variant</span>
          </th>
          {sizes.map((size) => (
            <th
              key={size}
              scope="col"
              className="text-left font-medium text-muted-foreground"
            >
              {size}
            </th>
          ))}
          <th scope="col" className="text-left font-medium text-muted-foreground">
            link (md)
          </th>
        </tr>
      </thead>
      <tbody>
        {variants.map((variant) => (
          <tr key={variant}>
            <th
              scope="row"
              className="text-left font-medium text-muted-foreground"
            >
              {variant}
            </th>
            {sizes.map((size) => (
              <td key={size}>
                <Item {...args} variant={variant} size={size}>
                  <ItemMedia variant="icon">
                    <MountainIcon aria-hidden />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>Martins Lookout</ItemTitle>
                    <ItemDescription>Hard · 11.4 mi</ItemDescription>
                  </ItemContent>
                </Item>
              </td>
            ))}
            <td>
              <Item
                {...args}
                variant={variant}
                size="md"
                render={<a href={`#${variant}`} />}
              >
                <ItemMedia variant="icon">
                  <MountainIcon aria-hidden />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>Martins Lookout</ItemTitle>
                  <ItemDescription>Hard · 11.4 mi</ItemDescription>
                </ItemContent>
              </Item>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
}

/** Every variant under `.dark`, the class a theme switcher sets on an ancestor. */
export const Dark: Story = {
  render: (args) => (
    <div className="dark flex flex-col gap-4 rounded-2xl bg-background p-6 text-foreground">
      {variants.map((variant) => (
        <Item
          key={variant}
          {...args}
          variant={variant}
          render={<a href={`#dark-${variant}`} />}
        >
          <ItemMedia variant="icon">
            <MountainIcon aria-hidden />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Variant {variant}</ItemTitle>
            <ItemDescription>Springwood, NSW · Hard · 11.4 mi</ItemDescription>
          </ItemContent>
          <ItemActions>
            <ChevronRightIcon aria-hidden className="size-4" />
          </ItemActions>
        </Item>
      ))}
    </div>
  ),
}

/** A Tailwind utility in `className` beats the module style without `!important`. */
export const ClassNameOverride: Story = {
  args: { className: "rounded-md border-dashed bg-blue-50 px-8" },
  render: (args) => (
    <Item {...args}>
      <ItemContent>
        <ItemTitle>Overridden</ItemTitle>
        <ItemDescription>Square-ish corners, dashed border, blue fill.</ItemDescription>
      </ItemContent>
    </Item>
  ),
}
