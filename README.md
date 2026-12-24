# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Contact enquiry form

The contact form is intentionally not connected to a submission service by default. To receive enquiries, configure `VITE_CONTACT_ENDPOINT` at build time with the URL of a trusted backend endpoint. For local development, set it in an untracked `.env.local`; for deployment, set it in the hosting provider's environment configuration. The endpoint URL is public configuration, not a place for API keys or other credentials.

The frontend sends a JSON `POST` containing `name`, `email`, `company`, `website`, `service`, `budget`, `details`, and a spam-trap `fax` field. The backend must independently validate and sanitize every submitted field, apply server-side spam controls such as rate limiting and honeypot checks, and protect any email-provider credentials on the server. Return JSON `{ "success": true }` only after the enquiry has actually been accepted for delivery. For field validation failures, return HTTP `422` with JSON such as `{ "errors": { "email": "Enter a valid email address." } }`. Other failures must use a non-2xx response. Until this endpoint is configured, the form clearly directs visitors to `hello@automatemind.com` and does not report a successful submission.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
