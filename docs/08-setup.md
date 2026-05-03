# 08 — Setup

> **Purpose:** Get from zero to a running dev environment.

## System dependencies

### Ubuntu / Debian

```bash
sudo apt update
sudo apt install -y \
  libwebkit2gtk-4.1-dev \
  build-essential \
  curl wget file \
  libxdo-dev \
  libssl-dev \
  libayatana-appindicator3-dev \
  librsvg2-dev \
  pkg-config
```

### Arch / Manjaro

```bash
sudo pacman -S --needed \
  webkit2gtk-4.1 \
  base-devel \
  curl wget file \
  openssl \
  libayatana-appindicator \
  librsvg \
  pkgconf
```

### Fedora

```bash
sudo dnf install -y \
  webkit2gtk4.1-devel \
  openssl-devel \
  curl wget file \
  libappindicator-gtk3-devel \
  librsvg2-devel \
  @development-tools
```

## Toolchains

```bash
# Rust (stable)
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
source "$HOME/.cargo/env"
rustup default stable

# Node 20 via fnm
curl -fsSL https://fnm.vercel.app/install | bash
exec $SHELL
fnm install 20
fnm default 20

# pnpm
npm install -g pnpm

# Tauri CLI
cargo install tauri-cli --version "^2.0.0" --locked
```

Verify:

```bash
rustc --version       # 1.78+
node --version        # v20.x
pnpm --version        # 9.x
cargo tauri --version # 2.x
```

## Bootstrapping the project (first time only)

If the repo is already cloned, skip to "Daily dev loop".

```bash
git clone <repo-url> lumen
cd lumen
pnpm install
```

Tauri will auto-fetch Rust deps on first `cargo tauri dev`.

## Daily dev loop

```bash
# Start dev (frontend + backend hot reload)
pnpm tauri dev
```

This:

1. Starts Vite on `http://localhost:1420`.
2. Compiles Rust (slow first time, fast incrementally).
3. Opens the desktop window pointed at Vite.
4. Frontend hot-reloads on save. Rust changes trigger restart.

### Useful commands

| Command | What it does |
|---|---|
| `pnpm tauri dev` | Full dev mode |
| `pnpm dev` | Frontend only (Vite) — for UI work without Rust changes |
| `pnpm build` | Production build of frontend |
| `pnpm tauri build` | Production binary (slow) |
| `pnpm lint` | ESLint + Prettier check |
| `pnpm lint:fix` | Auto-fix |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` | Vitest |
| `cargo fmt --manifest-path src-tauri/Cargo.toml` | Format Rust |
| `cargo clippy --manifest-path src-tauri/Cargo.toml -- -D warnings` | Lint Rust |
| `cargo test --manifest-path src-tauri/Cargo.toml` | Test Rust |

## Building release binaries

```bash
pnpm tauri build
```

Output goes to `src-tauri/target/release/bundle/`:

- `appimage/` — AppImage
- `deb/` — Debian package
- `rpm/` — RPM package

Flatpak packaging is set up in `packaging/flatpak/` (added in M5).

## Environment variables

| Variable | Purpose |
|---|---|
| `RUST_LOG=debug` | Enable debug logs from Rust |
| `LUMEN_VAULT` | Default vault path (skips picker) |
| `LUMEN_DEV_DEVTOOLS=1` | Force devtools open in dev |

`.env` files are not used; configuration is per-vault in `.lumen/settings.json`.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `webkit2gtk` not found | Install system deps for your distro (above) |
| `cargo tauri dev` hangs at "Compiling tauri" | First build is slow; wait 2-5 min |
| White screen on launch | Check Vite is up; check devtools console |
| "command not found" from frontend | Did you register it in `invoke_handler!`? |
| Hot reload not working in editor | Restart `pnpm tauri dev` |
| Build fails with linker errors | `sudo apt install build-essential` (or distro equivalent) |
| Wayland: window doesn't show up | Try `GDK_BACKEND=x11 pnpm tauri dev` to confirm Wayland-specific bug |

## IDE setup

### Cursor / VS Code

Recommended extensions:

- `rust-lang.rust-analyzer`
- `tauri-apps.tauri-vscode`
- `esbenp.prettier-vscode`
- `dbaeumer.vscode-eslint`
- `bradlc.vscode-tailwindcss`

Workspace settings (`.vscode/settings.json`):

```json
{
  "rust-analyzer.linkedProjects": ["src-tauri/Cargo.toml"],
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[rust]": {
    "editor.defaultFormatter": "rust-lang.rust-analyzer"
  }
}
```

### JetBrains (RustRover / WebStorm)

Open the repo root. Mark `src-tauri` as a Cargo project. Mark `src` as a Resource Root.
