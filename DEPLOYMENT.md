# NarCard3 deployment guide / 部署指南

NarCard3 is a statically generated Astro project. For the Beta demonstration, a root-domain deployment on Vercel, Netlify, or Cloudflare Pages is recommended. GitHub Pages project subpaths require additional base-path work and are not the recommended first release target.

NarCard3 是 Astro 静态站点。Beta 演示阶段建议部署到 Vercel、Netlify 或 Cloudflare Pages 的根地址。GitHub Pages 项目子路径仍需额外处理 `base` 和站内绝对路径，因此暂不作为首选方案。

## Build settings / 构建设置

| Setting          | Value                                          |
| ---------------- | ---------------------------------------------- |
| Runtime          | Node.js 22.23.4 or a compatible 24.12+ release |
| Install command  | `npm ci`                                       |
| Build command    | `npm run build`                                |
| Output directory | `dist`                                         |

## Environment / 环境变量

Copy `.env.example` to `.env` for local production-like builds. In the deployment provider, set:

```dotenv
PUBLIC_SITE_URL=https://your-real-domain.example
PUBLIC_QQ_GROUP=
PUBLIC_QQ_GROUP_LINK=
```

- `PUBLIC_SITE_URL` must be the final public origin without a trailing path. It controls canonical URLs, RSS, sitemap, robots.txt, JSON-LD, and Open Graph metadata.
- QQ fields are optional. When the group number is empty, the public About page does not show a QQ entry.
- Do not commit private tokens, cookies, passwords, Git credentials, or deployment secrets.

## Recommended Beta deployment / 推荐 Beta 部署

1. Fork or import `https://github.com/NostalgiaIm/NarCard3` into Vercel, Netlify, or Cloudflare Pages.
2. Select the repository root as the project directory.
3. Apply the build settings above.
4. Set `PUBLIC_SITE_URL` to the provider URL or custom domain.
5. Deploy and verify `/`, `/read-mode/`, `/editor.html`, one article, `/rss.xml`, `/sitemap.xml`, and the mobile layout.
6. Run a local release check before tagging:

   ```bash
   npm ci
   npm run check:docs
   npm run check
   npm run build
   npm run preview
   ```

## Known Beta limitations / 已知限制

- The Tauri editor is distributed as source only; signed installers and automatic updates are not available.
- Direct directory writing in the browser editor depends on the File System Access API and explicit user permission.
- GitHub Pages project-subpath deployment is not yet a supported one-click target.
- QQ is a supplementary community channel. GitHub remains the source of truth for code, issues, decisions, and releases.
