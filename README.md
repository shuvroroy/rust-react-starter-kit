# Laravel for Rust + React Starter Kit

This starter kit pairs Laravel for Rust 0.1.4 with the React, Tailwind, and shadcn/ui layouts from the [Laravel React starter kit](https://github.com/laravel/react-starter-kit/tree/50a9f6c1011183b6a005eda47625f910ea99fb80). Rust handles routing, sessions, validation, and persistence. Inertia connects the Rust handlers to the React pages.

## Run locally

Use Rust 1.99 or later and Node.js 24 LTS. On a fresh checkout, create your local environment file and install the frontend dependencies.

```sh
cp .env.example .env
npm install
cargo run -- key:generate
```

New installations use a local SQLite file and serve at `http://localhost:8000`. To use PostgreSQL, set `DB_CONNECTION=postgres` and `DATABASE_URL` to your PostgreSQL URL in `.env`. Then migrate and start the application.

```sh
cargo run -- migrate
npm run dev
```

The development command runs the Rust server, queue worker, and Vite together. Register from the welcome page, then follow the verification link in the worker output to open the dashboard. Locally, `MAIL_MAILER=log` writes verification and password reset links to the application log. Configure a mail provider and run a queue worker for delivery in production.

## Features

| Area | Features |
| --- | --- |
| Welcome and dashboard | Illustrated Rust welcome page with the installed framework version, responsive dashboard, collapsible sidebar, breadcrumbs, and account menu |
| Authentication | Registration, login, remember me, logout, forgotten passwords, and password resets |
| Email verification | Signed links, resend, and verified access to the dashboard |
| Profile | Edit name and email, verify a changed address, and delete the account after entering the current password |
| Security | Recent password confirmation, password changes, and request throttling |
| Appearance | Light, dark, and system themes with persistent theme and sidebar preferences |
| Layout options | Sidebar and header application layouts, and simple, card, and split authentication layouts |
| Teams (optional) | Personal and shared teams, team dashboards, owner/admin/member roles, and email invitations |

To switch the application or authentication layout, change the layout import in `resources/js/layouts/app-layout.tsx` or `resources/js/layouts/auth-layout.tsx`.

Three settings in `.env` control the optional authentication flows. All default to `true`.

| Setting | Effect when set to `false` |
| --- | --- |
| `AUTH_REGISTRATION` | Closes public sign-up. With teams enabled, an invitee can still register with the invited email address through the emailed link. |
| `AUTH_EMAIL_VERIFICATION` | Allows dashboard and settings access before email verification and skips verification mail. |
| `AUTH_PASSWORD_CONFIRMATION` | Opens Security settings without a separate password prompt. Changing a password and deleting an account still require the current password. |

Teams are off by default. Run `cargo run -- migrate`, set `AUTH_TEAMS=true` in `.env`, and restart the app. Existing users receive a personal team on their next visit. Use the team switcher to create or switch teams and **Settings → Teams** to manage members and invitations. Turning the feature off preserves memberships.

Team invitations expire after three days. Run the queue worker to deliver invitation emails and the scheduler (`schedule:run` every minute) to prune expired invitations daily. The team screens follow the [Laravel React teams starter kit](https://github.com/laravel/react-starter-kit/tree/4221483dfd493f9e1e67c7167d706ace2fff9f22).

The production password rule requires at least 12 characters with mixed case, a number, and a symbol. Authenticator-based two-factor authentication, recovery codes, passkeys, and compromised-password checks are unavailable in Laravel for Rust 0.1.4. PHP’s Chisel installer and Wayfinder route generator are specific to the upstream toolchain.

## Checks

```sh
cargo test
cargo clippy --all-targets -- -D warnings
npm run types:check
npm run check
npm run build:ssr
```

The Rust tests use isolated databases. When running tests against PostgreSQL, the configured role needs permission to create databases.

## License

The starter kit is distributed under the [MIT license](LICENSE.md).
