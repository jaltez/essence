<p align="center">
  <img src="assets/logo.svg" alt="Essence logo" width="84" height="84" />
</p>

<h1 align="center">Essence</h1>

<p align="center">
  Warm graphite and warm paper color scheme calibrated in OKLCH for terminals, AI coding agents, and editors.<br />
  <a href="https://jaltez.github.io/essence/">Live preview and downloads</a>
</p>

## Palette

Dark mode uses warm graphite `#171615` with `#E3E0DC` primary text. Light mode uses warm paper `#FBF8F3` with `#201E1C` primary text. Every accent stays inside the sRGB gamut and clears WCAG AA and APCA `|Lc| >= 55`.

| Accent | Dark | Light | Role |
| :--- | :--- | :--- | :--- |
| Violet | `#C0A3FF` | `#6A43B0` | Accent, keywords |
| Pink | `#EF93D9` | `#9F337F` | Operators, special |
| Red | `#FE8589` | `#B12532` | Errors, deletions |
| Orange | `#FCA169` | `#AE4F0C` | Numbers, prompts |
| Yellow | `#ECC865` | `#91680A` | Warnings, attributes |
| Lime | `#9DD677` | `#417820` | Success, strings |
| Cyan | `#60D3E9` | `#087485` | Functions, tools |
| Azure | `#7CBBFC` | `#1063AE` | Types, links |

## Ports

Each directory in `ports/` contains both dark and light files (44 files across 22 apps). Essence is built into `ka` by default, so no separate file is needed there.

- **Terminals:** `ports/ghostty/`, `ports/kitty/`, `ports/alacritty/`, `ports/wezterm/`, `ports/windows-terminal/`, `ports/iterm2/`
- **AI & Agents:** `ports/codex/`, `ports/claude/`, `ports/pi/`, `ports/omp/`, `ports/opencode/`, `ports/crush/`, `ports/herdr/`, `ports/hermes/`, `ports/goose/`
- **Editors & IDEs:** `ports/vscode/`, `ports/neovim/`, `ports/helix/`, `ports/zed/`
- **Web:** `ports/css/`, `ports/tailwind/`, `ports/json/`

## Rebuilding port files

`palette.json` is the source for all color values. Run Node to rebuild all 44 port files and `ports/manifest.json`:

```sh
node scripts/build.mjs
```

## License

MIT. Made by [Javier Altez](https://javieraltez.com).
