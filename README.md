# Hono Vercel Starter Template

A lightweight and ready-to-use starter template for building serverless applications using [Hono](https://hono.dev/) and deploying to [Vercel](https://vercel.com/). This template sets up the basics so you can focus on building your API without worrying about configuration.

👉[Live Demo](https://hono-test-umber.vercel.app/)

## 🚀 Features

- ⚡ Built on [Hono](https://hono.dev/), a fast, simple, and modern web framework for edge computing
- 🧩 Compatible with Vercel serverless functions (API routes)
- 🛠️ Minimal setup — just clone, install, and deploy
- 📁 Organized file structure for clean development

## 🗂 Project Structure

```bash

/hono-vercel-starter
├── src/
│   ├── db/
│       └──MOCK_DB.ts
│   ├── routes/
│       └── book.routes.ts
│       └── user.routes.ts
│       └── post.routes.ts
│   └── index.ts
├── .gitignore
├── bun.lock
├── package.json
├── README.md
└── tsconfig.json

```

## 🛠 Installation

```bash
git clone https://github.com/devusimple/hono-vercel-starter.git

cd hono-vercel-starter

#
npm install
#
bun install # recommended
#
pnpm install
```

## ▶️ Development

You can test your function locally using [Vercel CLI](https://vercel.com/docs/cli):

```bash
vercel dev
```

## 🚀 Deployment

Deploy instantly to Vercel:

```bash
vercel
```

Make sure you're logged in via `vercel login`.

## 🧱 Built With

- [Hono](https://hono.dev/)
- [Vercel](https://vercel.com/)
- [TypeScript](https://www.typescriptlang.org/)

## 📄 License

MIT License. See `LICENSE` file for more information.

## 🙌 Acknowledgments

Inspired by the Hono documentation and the simplicity of Vercel's serverless deployment model.

---

Happy coding! 🚀
