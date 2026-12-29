# aeztora

Add Aeztora UI components and blocks to your React project with one command.
The code is copied into your project and becomes yours.

    npx aeztora add button dialog       one or more components or blocks
    npx aeztora list                    every name
    npx aeztora list calendar           only what matches a word
    npx aeztora login                   open Pro with your licence key

The first `add` in a project also sets it up: it writes `components.json`, the theme and the packages it needs.
You need React and Tailwind CSS 4. It works with Next.js, Vite and every other setup shadcn/ui supports.

Part of the kit is free. The rest is Pro and needs a licence key. `login` checks the key and keeps it in your home folder,
never in your project. On a build server set `AEZTORA_LICENSE` instead.

`npx aeztora --help` shows the options.

## Licence

This tool is MIT. The writing of files is done by the [shadcn](https://ui.shadcn.com) tool, also MIT.
