# DevBox · 开发者工具箱

纯浏览器本地运行的开发者小工具集合，所有计算都在客户端完成，数据不上传。
技术栈：**Vite + React 19 + TypeScript + Tailwind CSS v4**。

## 在线地址

https://jiarou129.github.io/devbox/

## 包含的工具

| 工具 | 说明 |
| --- | --- |
| JSON 格式化 | 美化 / 压缩 / 语法校验 |
| 时间戳转换 | 时间戳 ⇄ 日期，自动识别秒 / 毫秒 |
| 正则测试 | 实时匹配，显示位置与捕获分组 |
| Base64 | UTF-8 安全的编码 / 解码 |
| Hash 摘要 | SHA-1 / 256 / 384 / 512（Web Crypto） |
| URL 编解码 | encode / decode |
| UUID 生成 | v4，批量生成与复制 |
| JWT 解析 | 仅解码 Header / Payload / Signature |
| 颜色转换 | HEX ⇄ RGB ⇄ HSL，带取色器 |
| JSON ⇄ YAML | 双向转换 |
| 文本统计 | 字符 / 词 / 行 / 字节数 |

## 本地开发

```bash
npm install
npm run dev      # http://localhost:5173
```

## 生产构建

```bash
npm run build    # 产物在 dist/
npm run preview  # 本地预览构建产物
```

## 部署

纯静态站点，构建后把 `dist/` 丢到任意静态托管即可：

- **Vercel / Netlify / Cloudflare Pages**：根目录 `dist/`，构建命令 `npm run build`。
- **GitHub Pages**：把 `dist/` 推到 `gh-pages` 分支开启 Pages。
- **自有服务器（hadoop101）**：`npm run build` 后把 `dist/` 放到 Nginx 静态目录。

> 注意：Hash 工具依赖 Web Crypto，需在 `https` 或 `localhost` 安全上下文中使用。
