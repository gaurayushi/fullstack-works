# Third-Party Licenses

Generated from `package.json` — license field of each installed package.

## Runtime dependencies

| Package                | License |
| ----------------------- | ------- |
| next                    | MIT     |
| react                   | MIT     |
| react-dom               | MIT     |
| react-icons             | MIT     |
| framer-motion           | MIT     |
| next-themes             | MIT     |
| @sentry/nextjs          | MIT     |
| three                   | MIT     |
| three-globe             | MIT     |
| @react-three/fiber      | MIT     |
| @react-three/drei       | MIT     |
| clsx                    | MIT     |
| tailwind-merge          | MIT     |
| react-lottie            | MIT     |
| mini-svg-data-uri       | MIT     |

## Development dependencies

| Package                | License    |
| ----------------------- | ---------- |
| typescript              | Apache-2.0 |
| tailwindcss             | MIT        |
| tailwindcss-animate     | MIT        |
| postcss                 | MIT        |
| autoprefixer            | MIT        |
| eslint                  | MIT        |
| eslint-config-next      | MIT        |
| eslint-config-prettier  | MIT        |
| eslint-plugin-prettier  | MIT        |
| prettier                | MIT        |
| @types/*                | MIT        |

Everything above is MIT except TypeScript (Apache-2.0). Both are permissive and
require no source disclosure or attribution in the shipped site.

## Icons rendered through `react-icons`

`react-icons` itself is MIT, but it re-exports glyphs from several upstream icon
projects, each under its own license. This project only imports from three of
those sets:

| Icon set (import path)      | Used for                                   | License                                                              |
| ---------------------------- | -------------------------------------------- | --------------------------------------------------------------------- |
| Font Awesome (`react-icons/fa`) | Social, contact, and technology icons        | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)             |
| Simple Icons (`react-icons/si`) | Brand/tech marks (React, Tailwind, Node, MongoDB, Chrome) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)         |
| Ionicons 5 (`react-icons/io5`)  | Miscellaneous UI icons                        | MIT                                                                    |

Font Awesome's CC BY 4.0 license technically calls for attribution; this file
serves as that attribution.

## Note

`react-icon` (singular — not `react-icons`) is present in `package.json` but is
not imported anywhere in the codebase. It appears to be a leftover from a typo'd
install and is safe to remove with `npm uninstall react-icon` next time
`package.json` is touched.
