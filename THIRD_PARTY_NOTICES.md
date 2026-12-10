# Third-party notices / 第三方资源说明

NarCard3 source code is released under the repository's [MIT License](./LICENSE). The project also uses third-party software and remotely served fonts with their own terms.

NarCard3 源码遵循仓库中的 [MIT License](./LICENSE)。项目还使用了具有独立许可条款的第三方软件与在线字体。

## Runtime and build dependencies

- Astro and the official Astro packages: MIT License.
- KaTeX, `rehype-katex`, and `remark-math`: see the licenses included with their npm packages; KaTeX is MIT licensed.
- Sass, TypeScript, Vite, Tauri, and the Rust crates used by the optional desktop editor: see the license metadata shipped with each package or crate.

## Fonts and CDN resources

- Google Fonts families requested by the site include UnifrakturMaguntia, Cinzel, Cormorant Garamond, Grenze, and JetBrains Mono. Review each family on Google Fonts before redistributing local copies.
- LXGW WenKai Webfont is loaded from jsDelivr. Review the upstream LXGW WenKai and webfont package licenses before bundling it locally.
- The browser and desktop editor may load KaTeX-related resources from jsDelivr according to their Content Security Policy.

## Repository media

- `docs/media/narcard3-hero.png` is a maintainer-supplied promotional asset. Confirm that its source material and fonts are licensed for public redistribution before the first tagged release.
- `public/images/reading-room.svg` is distributed with the template. Confirm its authorship or source license before replacing or republishing it outside this project.
- Do not add music, photographs, icons, screenshots, or generated artwork unless redistribution rights are clear. Remove sensitive EXIF metadata where appropriate.

This notice is an inventory, not legal advice. When dependency versions or media assets change, update this file before publishing a release.
