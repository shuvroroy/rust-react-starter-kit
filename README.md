# Laravel for Rust + React Starter Kit

This starter kit pairs Laravel for Rust 0.1.4 with the React, Tailwind, and shadcn/ui layouts from the [Laravel React starter kit](https://github.com/laravel/react-starter-kit/tree/50a9f6c1011183b6a005eda47625f910ea99fb80). Rust handles routing, sessions, validation, and persistence. Inertia connects the Rust handlers to the React pages. The Chisel installer and Wayfinder route generator are specific to the upstream PHP kit.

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
| Teams (optional) | Personal and shared teams, team dashboards, owner/admin/member roles, and email invitations. Screens follow the [React starter kit’s teams branch](https://github.com/laravel/react-starter-kit/tree/4221483dfd493f9e1e67c7167d706ace2fff9f22). |

To switch the application or authentication layout, change the layout import in `resources/js/layouts/app-layout.tsx` or `resources/js/layouts/auth-layout.tsx`.

## Authentication and teams

Configure these settings in `.env` and restart the app after making changes.

| Setting | Default | When enabled |
| --- | --- | --- |
| `AUTH_REGISTRATION` | `true` | Anyone can sign up from the welcome or login page. |
| `AUTH_EMAIL_VERIFICATION` | `true` | Sends a verification email at sign-up and requires a verified address for the dashboard and protected settings. Users can still edit their profile before verifying. |
| `AUTH_PASSWORD_CONFIRMATION` | `true` | Prompts for the current password before opening **Settings → Security** if the user hasn’t confirmed it recently. |
| `AUTH_TEAMS` | `false` | Enables personal and shared teams, team switching, and email invitations. |

For **invitation-only registration**, set `AUTH_REGISTRATION=false` and `AUTH_TEAMS=true`. Existing users can sign in as usual. New users can register through a signed invitation link using the email address that received it.

### Team setup

Run `cargo run -- migrate` before enabling teams. Existing users receive a personal team on their next visit. Use the team switcher to create or switch teams and **Settings → Teams** to manage members and invitations. Disabling teams preserves existing memberships.

Invitations expire after three days. In production, run a queue worker to deliver invitation emails and run `laravel schedule:run` every minute so the daily cleanup can remove expired invitations.

### Passwords

In production, passwords must contain at least 12 characters, including uppercase and lowercase letters, a number, and a symbol. Changing a password from Security settings or deleting an account always requires the current password, even when `AUTH_PASSWORD_CONFIRMATION=false`.

Authenticator-based two-factor authentication, recovery codes, passkeys, and compromised-password checks require a separate implementation.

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
