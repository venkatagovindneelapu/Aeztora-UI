# Aeztora UI

React components and full page blocks that you copy into your project. The code becomes yours.
Built with Tailwind CSS 4 and Base UI, and based on [shadcn/ui](https://ui.shadcn.com).

This repository holds the free part: 161 components, 209 blocks and the `aeztora` command.
See them live at **[www.aeztora.com](https://www.aeztora.com)**.

## Add one to your project

You need React and Tailwind CSS 4, for example in Next.js or Vite.

    npx aeztora add button dialog
    npx aeztora list free

The first `add` also sets the project up: it writes `components.json`, the theme and the packages it needs.
Then use it:

```tsx
import { Button } from "@/components/ui/button"

export function Save() {
  return <Button>Save changes</Button>
}
```

## Copy by hand

1. Copy the file from `src/components/ui`, or the whole folder from `src/components/blocks`.
2. Copy `src/lib/utils.ts` and `src/styles`, and import `src/styles/index.css` in your app.
3. In `items.json`, look up the item: `packages` are the npm packages it needs, `needs` are the other components.

The imports start with `@/`, which stands for your `src` folder.

## What is where

    src/components/ui        components, one file each
    src/components/blocks    blocks, one folder each
    src/examples             examples of the components
    src/hooks, src/lib       small shared helpers
    src/styles               the theme: colours, corners and shadows
    items.json               every item with its summary, packages and files
    cli                      the source of the aeztora command

## Work on it

Needs Node 22.18 or newer.

    npm install
    npm run setup:cli
    npm run check

See [CONTRIBUTING.md](CONTRIBUTING.md) before you send a change.

## Pro

More components and blocks are part of Aeztora UI Pro. Their code is not in this repository.
You can look at all of them at [www.aeztora.com](https://www.aeztora.com).

## Licence

[MIT](LICENSE). Parts are based on shadcn/ui, copyright (c) 2023 shadcn, also MIT.

The sample photos are not in this repository. The code loads them from www.aeztora.com. They come from Unsplash, under the
[Unsplash License](https://unsplash.com/license). Put your own pictures in their place before you publish something.
