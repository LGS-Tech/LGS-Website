# LGS website

The landing page is https://lgstech.co. **Sign in** and **Get Started** open
https://app.lgstech.co. Visiting the app does not sign anyone in.

`app.lgstech.co` is a free DNS record on the domain you already own. In
Bluehost, add a CNAME named `app` pointing at `lgs-tech.github.io`. Do not buy
hosting. Publish the app repo before this site, or `lgstech.co` will be blank
until both deploys finish.

A demo request emails `info@lgstech.co` through FormSubmit. It does not create
an account or start a trial. `info@lgstech.co` must open the first FormSubmit
activation email before later requests are delivered.

Pricing is a 30-day free trial of the organisation's map, followed by GBP 100
per month including 5 seats, plus GBP 15 per additional seat per month.
The pricing configuration lives in [src/data/pricing.ts](src/data/pricing.ts).
Requesting a demo does not start that trial.

## React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

## Demo form delivery

The optional Comments field is included in the enquiry sent to `info@lgstech.co`.
FormSubmit must be activated from that mailbox. Check Inbox and Spam for its
activation email. Browser acceptance does not establish inbox delivery: verify a
labelled test arrives before treating automatic delivery as operational.

The form times out after 20 seconds and requires an explicit success response.
On failure it preserves the entered values and offers an email draft containing
all details and comments. The visitor must send that draft themselves. This is
an alternative route, not an automatic retry, because a timed-out request may
still have been delivered.

Run `node scripts/test-demo-request.mjs` for request/response and fallback checks.
