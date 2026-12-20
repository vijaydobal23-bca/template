# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Installation & Setup

### 1. Install Node.js

Download and install the LTS version from https://nodejs.org, or install via winget on Windows:

```bash
winget install OpenJS.NodeJS.LTS
```

Verify the installation:

```bash
node -v
npm -v
```

### 2. Clone and Open in VS Code

```bash
git clone https://github.com/vijaydobal23-bca/template.git
cd template
code .
```

*(If you already have the folder, open it in VS Code and launch the integrated terminal with `` Ctrl + ` ``.)*

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### Available Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build for production
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run Oxlint

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
