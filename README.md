# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.


# NovaTech Solutions — Digital Transformation Agency Web App

Modern frontend web application built with **React**, **Vite**, and layered **CSS** (`@layer base` / `@layer components`) for **NovaTech Solutions** in Chennai, Tamil Nadu.

## Key Features
- **Split Hero Showcase** with brand highlights and floating capability summary card
- **Custom SVG Brand Logo Mark** & responsive navigation bar
- **Dark / Light Theme Switcher** persisted in `localStorage`
- **Smooth Ambient Cursor Glow Ball** powered by `requestAnimationFrame`
- **Full Agency Sections**: About Us, Services, Why Choose Us, 5-Stage Work Process, Selected Projects, Impact Stats, Client Testimonials, Interactive FAQ, Call-to-Action, Contact Form, and Footer

## Tech Stack
- React.js
- Vite
- Custom CSS with CSS variables and `@layer` architecture

## Local Development

```bash
npm install
npm run dev