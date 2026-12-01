#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const palette = JSON.parse(fs.readFileSync(path.join(root, 'palette.json'), 'utf8'));

function hexToRgbFloat(hex) {
  const h = hex.replace('#', '');
  return [0, 2, 4].map(i => (parseInt(h.slice(i, i + 2), 16) / 255).toFixed(6));
}

function itermEntry(key, hex) {
  const [r, g, b] = hexToRgbFloat(hex);
  return `  <key>${key}</key>
  <dict>
    <key>Color Space</key><string>sRGB</string>
    <key>Red Component</key><real>${r}</real>
    <key>Green Component</key><real>${g}</real>
    <key>Blue Component</key><real>${b}</real>
  </dict>`;
}

const PORTS = [
  // Editors and IDEs
  {
    id: 'vscode',
    cat: 'editors',
    label: 'VS Code',
    dir: 'vscode',
    filename: p => `${p.slug}-color-theme.json`,
    hint: () => 'Place inside a VS Code theme extension or reference via workbench.colorCustomizations',
    build: p => JSON.stringify({
      $schema: 'vscode://schemas/color-theme',
      name: p.name,
      type: p.type,
      semanticHighlighting: true,
      colors: {
        'editor.background': p.bg,
        'editor.foreground': p.fg,
        'editor.lineHighlightBackground': p.bgHover,
        'editor.selectionBackground': p.bgSelect,
        'editorCursor.foreground': p.violet,
        'editorLineNumber.foreground': p.faint,
        'editorLineNumber.activeForeground': p.strong,
        'editorIndentGuide.background1': p.borderQuiet,
        'editorIndentGuide.activeBackground1': p.border,
        'sideBar.background': p.bgPanel,
        'sideBar.foreground': p.dim,
        'sideBar.border': p.borderQuiet,
        'activityBar.background': p.bgPanel,
        'activityBar.foreground': p.strong,
        'activityBar.inactiveForeground': p.faint,
        'activityBarBadge.background': p.violet,
        'activityBarBadge.foreground': p.chipFg,
        'titleBar.activeBackground': p.bgPanel,
        'titleBar.activeForeground': p.fg,
        'statusBar.background': p.bgPanel,
        'statusBar.foreground': p.meta,
        'statusBar.border': p.borderQuiet,
        'tab.activeBackground': p.bg,
        'tab.activeForeground': p.strong,
        'tab.inactiveBackground': p.bgPanel,
        'tab.inactiveForeground': p.meta,
        'tab.activeBorderTop': p.violet,
        'panel.background': p.bgPanel,
        'panel.border': p.borderQuiet,
        'focusBorder': p.borderFocus,
        'input.background': p.bg,
        'input.border': p.border,
        'input.foreground': p.strong,
        'button.background': p.violet,
        'button.foreground': p.chipFg,
        'list.activeSelectionBackground': p.bgSelect,
        'list.activeSelectionForeground': p.strong,
        'list.hoverBackground': p.bgHover,
        'diffEditor.insertedTextBackground': p.bgOkTint,
        'diffEditor.removedTextBackground': p.bgErrTint,
        'gitDecoration.addedResourceForeground': p.lime,
        'gitDecoration.modifiedResourceForeground': p.orange,
        'gitDecoration.deletedResourceForeground': p.red,
        'terminal.background': p.bgPanel,
        'terminal.foreground': p.fg,
        'terminal.ansiBlack': p.ansi[0],
        'terminal.ansiRed': p.ansi[1],
        'terminal.ansiGreen': p.ansi[2],
        'terminal.ansiYellow': p.ansi[3],
        'terminal.ansiBlue': p.ansi[4],
        'terminal.ansiMagenta': p.ansi[5],
        'terminal.ansiCyan': p.ansi[6],
        'terminal.ansiWhite': p.ansi[7],
        'terminal.ansiBrightBlack': p.ansi[8],
        'terminal.ansiBrightRed': p.ansi[9],
        'terminal.ansiBrightGreen': p.ansi[10],
        'terminal.ansiBrightYellow': p.ansi[11],
        'terminal.ansiBrightBlue': p.ansi[12],
        'terminal.ansiBrightMagenta': p.ansi[13],
        'terminal.ansiBrightCyan': p.ansi[14],
        'terminal.ansiBrightWhite': p.ansi[15],
      },
      tokenColors: [
        { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: p.faint, fontStyle: 'italic' } },
        { scope: ['keyword', 'storage.type', 'storage.modifier'], settings: { foreground: p.violet } },
        { scope: ['entity.name.function', 'support.function'], settings: { foreground: p.cyan } },
        { scope: ['entity.name.type', 'entity.name.class', 'support.type'], settings: { foreground: p.azure } },
        { scope: ['string', 'markup.inline.raw.string'], settings: { foreground: p.lime } },
        { scope: ['constant.numeric', 'constant.language', 'constant.character'], settings: { foreground: p.orange } },
        { scope: ['keyword.operator', 'punctuation.accessor'], settings: { foreground: p.pink } },
        { scope: ['entity.other.attribute-name', 'meta.decorator'], settings: { foreground: p.yellow } },
        { scope: ['invalid', 'invalid.illegal'], settings: { foreground: p.red } },
        { scope: ['markup.heading'], settings: { foreground: p.violet, fontStyle: 'bold' } },
        { scope: ['markup.bold'], settings: { foreground: p.strong, fontStyle: 'bold' } },
      ],
    }, null, 2) + '\n',
  },
  {
    id: 'neovim',
    cat: 'editors',
    label: 'Neovim',
    dir: 'neovim',
    filename: p => `${p.slug}.lua`,
    hint: p => `Save to ~/.config/nvim/colors/${p.slug}.lua then run :colorscheme ${p.slug}`,
    build: p => `-- ${p.name} for Neovim
vim.cmd("hi clear")
if vim.fn.exists("syntax_on") == 1 then vim.cmd("syntax reset") end
vim.o.termguicolors = true
vim.o.background = "${p.type}"
vim.g.colors_name = "${p.slug}"

local c = {
  bg = "${p.bg}", bg_panel = "${p.bgPanel}", bg_surface = "${p.bgSurface}",
  bg_hover = "${p.bgHover}", bg_select = "${p.bgSelect}",
  bg_ok = "${p.bgOkTint}", bg_err = "${p.bgErrTint}", bg_warn = "${p.bgWarnTint}",
  strong = "${p.strong}", fg = "${p.fg}", dim = "${p.dim}", meta = "${p.meta}", faint = "${p.faint}",
  border = "${p.border}", border_quiet = "${p.borderQuiet}",
  violet = "${p.violet}", pink = "${p.pink}", red = "${p.red}", orange = "${p.orange}",
  yellow = "${p.yellow}", lime = "${p.lime}", cyan = "${p.cyan}", azure = "${p.azure}",
}

local hi = function(group, opts) vim.api.nvim_set_hl(0, group, opts) end

-- UI
hi("Normal",       { fg = c.fg, bg = c.bg })
hi("NormalFloat",  { fg = c.fg, bg = c.bg_surface })
hi("FloatBorder",  { fg = c.border, bg = c.bg_surface })
hi("CursorLine",   { bg = c.bg_hover })
hi("Visual",       { bg = c.bg_select })
hi("LineNr",       { fg = c.faint })
hi("CursorLineNr", { fg = c.strong, bold = true })
hi("StatusLine",   { fg = c.meta, bg = c.bg_panel })
hi("WinSeparator", { fg = c.border_quiet })
hi("Search",       { fg = c.bg, bg = c.yellow })
hi("IncSearch",    { fg = c.bg, bg = c.orange })
hi("Pmenu",        { fg = c.dim, bg = c.bg_surface })
hi("PmenuSel",     { fg = c.strong, bg = c.bg_select, bold = true })

-- Syntax and Treesitter
hi("Comment",      { fg = c.faint, italic = true })
hi("Keyword",      { fg = c.violet })
hi("Statement",    { fg = c.violet })
hi("Function",     { fg = c.cyan })
hi("Type",         { fg = c.azure })
hi("String",       { fg = c.lime })
hi("Number",       { fg = c.orange })
hi("Constant",     { fg = c.orange })
hi("Operator",     { fg = c.pink })
hi("PreProc",      { fg = c.yellow })
hi("Identifier",   { fg = c.fg })
hi("Delimiter",    { fg = c.meta })
hi("Error",        { fg = c.red, bold = true })

hi("@comment",     { link = "Comment" })
hi("@keyword",     { link = "Keyword" })
hi("@function",    { link = "Function" })
hi("@type",        { link = "Type" })
hi("@string",      { link = "String" })
hi("@number",      { link = "Number" })
hi("@operator",    { link = "Operator" })
hi("@attribute",   { fg = c.yellow })
hi("@variable",    { fg = c.fg })

-- Diagnostics and Diff
hi("DiagnosticError", { fg = c.red })
hi("DiagnosticWarn",  { fg = c.yellow })
hi("DiagnosticInfo",  { fg = c.azure })
hi("DiagnosticHint",  { fg = c.cyan })
hi("DiffAdd",         { bg = c.bg_ok })
hi("DiffDelete",      { bg = c.bg_err })
hi("DiffChange",      { bg = c.bg_warn })

-- Terminal ANSI 0 to 15
${p.ansi.map((hex, i) => `vim.g.terminal_color_${i} = "${hex}"`).join('\n')}
`,
  },
  {
    id: 'helix',
    cat: 'editors',
    label: 'Helix',
    dir: 'helix',
    filename: p => `${p.slug}.toml`,
    hint: p => `Save to ~/.config/helix/themes/${p.slug}.toml and set theme = "${p.slug}" in config.toml`,
    build: p => `# ${p.name} for Helix

"ui.background" = { bg = "bg" }
"ui.text" = { fg = "fg" }
"ui.text.focus" = { fg = "strong", modifiers = ["bold"] }
"ui.cursor" = { fg = "chip_fg", bg = "violet" }
"ui.cursorline.primary" = { bg = "bg_hover" }
"ui.selection" = { bg = "bg_select" }
"ui.linenr" = { fg = "faint" }
"ui.linenr.selected" = { fg = "strong" }
"ui.statusline" = { fg = "meta", bg = "bg_panel" }
"ui.statusline.normal" = { fg = "chip_fg", bg = "violet", modifiers = ["bold"] }
"ui.statusline.insert" = { fg = "chip_fg", bg = "lime", modifiers = ["bold"] }
"ui.statusline.select" = { fg = "chip_fg", bg = "orange", modifiers = ["bold"] }
"ui.popup" = { fg = "fg", bg = "bg_surface" }
"ui.window" = { fg = "border_quiet" }
"ui.menu" = { fg = "dim", bg = "bg_surface" }
"ui.menu.selected" = { fg = "strong", bg = "bg_select" }

"comment" = { fg = "faint", modifiers = ["italic"] }
"keyword" = { fg = "violet" }
"function" = { fg = "cyan" }
"type" = { fg = "azure" }
"string" = { fg = "lime" }
"constant" = { fg = "orange" }
"constant.numeric" = { fg = "orange" }
"operator" = { fg = "pink" }
"attribute" = { fg = "yellow" }
"punctuation" = { fg = "meta" }
"variable" = { fg = "fg" }
"markup.heading" = { fg = "violet", modifiers = ["bold"] }
"markup.raw" = { fg = "orange" }
"markup.link.url" = { fg = "azure", underline = { style = "line" } }

"diagnostic.error" = { underline = { color = "red", style = "curl" } }
"diagnostic.warning" = { underline = { color = "yellow", style = "curl" } }
"error" = "red"
"warning" = "yellow"
"info" = "azure"
"hint" = "cyan"
"diff.plus" = "lime"
"diff.minus" = "red"
"diff.delta" = "orange"

[palette]
bg = "${p.bg}"
bg_panel = "${p.bgPanel}"
bg_surface = "${p.bgSurface}"
bg_hover = "${p.bgHover}"
bg_select = "${p.bgSelect}"
strong = "${p.strong}"
fg = "${p.fg}"
dim = "${p.dim}"
meta = "${p.meta}"
faint = "${p.faint}"
chip_fg = "${p.chipFg}"
border_quiet = "${p.borderQuiet}"
violet = "${p.violet}"
pink = "${p.pink}"
red = "${p.red}"
orange = "${p.orange}"
yellow = "${p.yellow}"
lime = "${p.lime}"
cyan = "${p.cyan}"
azure = "${p.azure}"
`,
  },
  {
    id: 'zed',
    cat: 'editors',
    label: 'Zed',
    dir: 'zed',
    filename: p => `${p.slug}.json`,
    hint: p => `Place in ~/.config/zed/themes/${p.slug}.json and select "${p.name}" in Theme Selector`,
    build: p => JSON.stringify({
      $schema: 'https://zed.dev/schema/themes/v0.2.0.json',
      name: 'Essence',
      author: palette.author,
      themes: [
        {
          name: p.name,
          appearance: p.type,
          style: {
            border: p.border,
            'border.variant': p.borderQuiet,
            'border.focused': p.borderFocus,
            background: p.bgPanel,
            'surface.background': p.bgSurface,
            'elevated_surface.background': p.bgSurface,
            'editor.background': p.bg,
            'editor.foreground': p.fg,
            'editor.gutter.background': p.bg,
            'editor.active_line.background': p.bgHover,
            'editor.line_number': p.faint,
            'editor.active_line_number': p.strong,
            text: p.fg,
            'text.muted': p.meta,
            'text.accent': p.violet,
            'status_bar.background': p.bgPanel,
            'title_bar.background': p.bgPanel,
            'tab_bar.background': p.bgPanel,
            'tab.active_background': p.bg,
            'tab.inactive_background': p.bgPanel,
            'terminal.background': p.bgPanel,
            'terminal.foreground': p.fg,
            'terminal.ansi.black': p.ansi[0],
            'terminal.ansi.red': p.ansi[1],
            'terminal.ansi.green': p.ansi[2],
            'terminal.ansi.yellow': p.ansi[3],
            'terminal.ansi.blue': p.ansi[4],
            'terminal.ansi.magenta': p.ansi[5],
            'terminal.ansi.cyan': p.ansi[6],
            'terminal.ansi.white': p.ansi[7],
            'terminal.ansi.bright_black': p.ansi[8],
            'terminal.ansi.bright_red': p.ansi[9],
            'terminal.ansi.bright_green': p.ansi[10],
            'terminal.ansi.bright_yellow': p.ansi[11],
            'terminal.ansi.bright_blue': p.ansi[12],
            'terminal.ansi.bright_magenta': p.ansi[13],
            'terminal.ansi.bright_cyan': p.ansi[14],
            'terminal.ansi.bright_white': p.ansi[15],
            error: p.red,
            warning: p.yellow,
            info: p.azure,
            created: p.lime,
            modified: p.orange,
            deleted: p.red,
            syntax: {
              comment: { color: p.faint, font_style: 'italic' },
              keyword: { color: p.violet },
              function: { color: p.cyan },
              type: { color: p.azure },
              string: { color: p.lime },
              number: { color: p.orange },
              constant: { color: p.orange },
              operator: { color: p.pink },
              attribute: { color: p.yellow },
              punctuation: { color: p.meta },
              variable: { color: p.fg },
            },
          },
        },
      ],
    }, null, 2) + '\n',
  },

  // Terminals
  {
    id: 'ghostty',
    cat: 'terminals',
    label: 'Ghostty',
    dir: 'ghostty',
    filename: p => p.slug,
    hint: p => `Save to ~/.config/ghostty/themes/${p.slug} and set theme = ${p.slug}`,
    build: p => `# ${p.name} for Ghostty
background = ${p.bg}
foreground = ${p.fg}
cursor-color = ${p.violet}
cursor-text = ${p.chipFg}
selection-background = ${p.bgSelect}
selection-foreground = ${p.strong}

${p.ansi.map((hex, i) => `palette = ${i}=${hex}`).join('\n')}
`,
  },
  {
    id: 'kitty',
    cat: 'terminals',
    label: 'Kitty',
    dir: 'kitty',
    filename: p => `${p.slug}.conf`,
    hint: p => `Save to ~/.config/kitty/themes/${p.slug}.conf and add include themes/${p.slug}.conf`,
    build: p => `# ${p.name} for Kitty
foreground            ${p.fg}
background            ${p.bg}
selection_foreground  ${p.strong}
selection_background  ${p.bgSelect}
cursor                ${p.violet}
cursor_text_color     ${p.chipFg}
url_color             ${p.azure}

active_border_color   ${p.borderFocus}
inactive_border_color ${p.borderQuiet}
active_tab_foreground ${p.strong}
active_tab_background ${p.bgSurface}
inactive_tab_foreground ${p.meta}
inactive_tab_background ${p.bgPanel}

${p.ansi.map((hex, i) => `color${String(i).padEnd(2, ' ')} ${hex}`).join('\n')}
`,
  },
  {
    id: 'alacritty',
    cat: 'terminals',
    label: 'Alacritty',
    dir: 'alacritty',
    filename: p => `${p.slug}.toml`,
    hint: p => `Import in ~/.config/alacritty/alacritty.toml via general.import = ["${p.slug}.toml"]`,
    build: p => `# ${p.name} for Alacritty
[colors.primary]
background = "${p.bg}"
foreground = "${p.fg}"

[colors.cursor]
text = "${p.chipFg}"
cursor = "${p.violet}"

[colors.selection]
text = "${p.strong}"
background = "${p.bgSelect}"

[colors.normal]
black   = "${p.ansi[0]}"
red     = "${p.ansi[1]}"
green   = "${p.ansi[2]}"
yellow  = "${p.ansi[3]}"
blue    = "${p.ansi[4]}"
magenta = "${p.ansi[5]}"
cyan    = "${p.ansi[6]}"
white   = "${p.ansi[7]}"

[colors.bright]
black   = "${p.ansi[8]}"
red     = "${p.ansi[9]}"
green   = "${p.ansi[10]}"
yellow  = "${p.ansi[11]}"
blue    = "${p.ansi[12]}"
magenta = "${p.ansi[13]}"
cyan    = "${p.ansi[14]}"
white   = "${p.ansi[15]}"
`,
  },
  {
    id: 'wezterm',
    cat: 'terminals',
    label: 'WezTerm',
    dir: 'wezterm',
    filename: p => `${p.slug}.toml`,
    hint: p => `Save to ~/.config/wezterm/colors/${p.slug}.toml and set config.color_scheme = "${p.name}"`,
    build: p => `# ${p.name} for WezTerm
[metadata]
name = "${p.name}"

[colors]
foreground = "${p.fg}"
background = "${p.bg}"
cursor_bg = "${p.violet}"
cursor_fg = "${p.chipFg}"
cursor_border = "${p.violet}"
selection_bg = "${p.bgSelect}"
selection_fg = "${p.strong}"
scrollbar_thumb = "${p.border}"
split = "${p.borderQuiet}"

ansi = [
  ${p.ansi.slice(0, 8).map(h => `"${h}"`).join(', ')},
]
brights = [
  ${p.ansi.slice(8, 16).map(h => `"${h}"`).join(', ')},
]
`,
  },
  {
    id: 'wt',
    cat: 'terminals',
    label: 'Windows Terminal',
    dir: 'windows-terminal',
    filename: p => `${p.slug}.json`,
    hint: () => 'Paste into the "schemes" array in Windows Terminal settings.json',
    build: p => JSON.stringify({
      name: p.name,
      background: p.bg,
      foreground: p.fg,
      cursorColor: p.violet,
      selectionBackground: p.bgSelect,
      black: p.ansi[0], red: p.ansi[1], green: p.ansi[2], yellow: p.ansi[3],
      blue: p.ansi[4], purple: p.ansi[5], cyan: p.ansi[6], white: p.ansi[7],
      brightBlack: p.ansi[8], brightRed: p.ansi[9], brightGreen: p.ansi[10], brightYellow: p.ansi[11],
      brightBlue: p.ansi[12], brightPurple: p.ansi[13], brightCyan: p.ansi[14], brightWhite: p.ansi[15],
    }, null, 2) + '\n',
  },
  {
    id: 'iterm2',
    cat: 'terminals',
    label: 'iTerm2',
    dir: 'iterm2',
    filename: p => `${p.name.replace(' ', '-')}.itermcolors`,
    hint: () => 'Download and import in iTerm2 under Settings, Profiles, Colors',
    build: p => `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
${p.ansi.map((hex, i) => itermEntry(`Ansi ${i} Color`, hex)).join('\n')}
${itermEntry('Background Color', p.bg)}
${itermEntry('Foreground Color', p.fg)}
${itermEntry('Bold Color', p.strong)}
${itermEntry('Cursor Color', p.violet)}
${itermEntry('Cursor Text Color', p.chipFg)}
${itermEntry('Selection Color', p.bgSelect)}
${itermEntry('Selected Text Color', p.strong)}
</dict>
</plist>
`,
  },

  // Web and CLI
  {
    id: 'css',
    cat: 'web',
    label: 'CSS Variables',
    dir: 'css',
    filename: p => `${p.slug}.css`,
    hint: () => 'Include in your stylesheet',
    build: p => `/* ${p.name}: CSS Custom Properties */
:root {
  /* Backgrounds */
  --es-bg:           ${p.bg};
  --es-bg-panel:     ${p.bgPanel};
  --es-bg-surface:   ${p.bgSurface};
  --es-bg-code:      ${p.bgCode};
  --es-bg-hover:     ${p.bgHover};
  --es-bg-select:    ${p.bgSelect};

  /* Text */
  --es-strong:       ${p.strong};
  --es-fg:           ${p.fg};
  --es-dim:          ${p.dim};
  --es-meta:         ${p.meta};
  --es-faint:        ${p.faint};
  --es-chip-fg:      ${p.chipFg};

  /* Lines */
  --es-border:       ${p.border};
  --es-border-quiet: ${p.borderQuiet};
  --es-border-focus: ${p.borderFocus};
  --es-rule:         ${p.rule};

  /* Accents */
  --es-violet:       ${p.violet};
  --es-pink:         ${p.pink};
  --es-red:          ${p.red};
  --es-orange:       ${p.orange};
  --es-yellow:       ${p.yellow};
  --es-lime:         ${p.lime};
  --es-cyan:         ${p.cyan};
  --es-azure:        ${p.azure};
}
`,
  },
  {
    id: 'tailwind',
    cat: 'web',
    label: 'Tailwind v4',
    dir: 'tailwind',
    filename: p => `${p.slug}.css`,
    hint: () => 'Import in your Tailwind CSS v4 entrypoint',
    build: p => `/* ${p.name}: Tailwind CSS v4 @theme */
@theme {
  --color-es-bg:         ${p.bg};
  --color-es-panel:      ${p.bgPanel};
  --color-es-surface:    ${p.bgSurface};
  --color-es-border:     ${p.border};
  --color-es-strong:     ${p.strong};
  --color-es-fg:         ${p.fg};
  --color-es-meta:       ${p.meta};
  --color-es-faint:      ${p.faint};

  --color-es-violet:     ${p.violet};
  --color-es-pink:       ${p.pink};
  --color-es-red:        ${p.red};
  --color-es-orange:     ${p.orange};
  --color-es-yellow:     ${p.yellow};
  --color-es-lime:       ${p.lime};
  --color-es-cyan:       ${p.cyan};
  --color-es-azure:      ${p.azure};
}
`,
  },
  {
    id: 'ka',
    cat: 'web',
    label: 'ka CLI',
    dir: 'ka',
    filename: p => `${p.slug}.toml`,
    hint: p => `Save to ~/.config/ka/themes/${p.slug}.toml and run /theme ${p.slug}`,
    build: p => `# ${p.name} theme for ka
[color]
bg             = "${p.bg}"
bg_panel       = "${p.bgPanel}"
bg_surface     = "${p.bgSurface}"
bg_code        = "${p.bgCode}"
bg_user        = "${p.bgUser}"
bg_tool        = "${p.bgTool}"
bg_err_tint    = "${p.bgErrTint}"
bg_select      = "${p.bgSelect}"
bg_hover       = "${p.bgHover}"
shadow         = "${p.shadow}"

fg             = "${p.fg}"
strong         = "${p.strong}"
ink_dim        = "${p.dim}"
meta           = "${p.meta}"
faint          = "${p.faint}"
chip_fg        = "${p.chipFg}"

border         = "${p.border}"
border_focus   = "${p.borderFocus}"
border_quiet   = "${p.borderQuiet}"
rule           = "${p.rule}"

accent         = "${p.violet}"
user           = "${p.orange}"
tool           = "${p.cyan}"
think          = "${p.pink}"
ok             = "${p.lime}"
warn           = "${p.yellow}"
err            = "${p.red}"
link           = "${p.azure}"
sel_bg         = "${p.bgSelect}"
sel_fg         = "${p.strong}"

heading        = "${p.violet}"
code_inline    = "${p.orange}"
code_block     = "${p.fg}"
syntax_comment = "${p.faint}"
syntax_keyword = "${p.violet}"
syntax_string  = "${p.lime}"
syntax_number  = "${p.orange}"
`,
  },
  {
    id: 'json',
    cat: 'web',
    label: 'Raw JSON',
    dir: 'json',
    filename: p => `${p.slug}.json`,
    hint: () => 'Machine-readable token file for custom scripts',
    build: p => JSON.stringify(p, null, 2) + '\n',
  },
];

const portsDir = path.join(root, 'ports');
fs.mkdirSync(portsDir, { recursive: true });

const manifest = { editors: [], terminals: [], web: [] };
let fileCount = 0;

for (const port of PORTS) {
  const dirPath = path.join(portsDir, port.dir);
  fs.mkdirSync(dirPath, { recursive: true });

  const files = {};
  const hints = {};

  for (const mode of ['dark', 'light']) {
    const p = palette.themes[mode];
    const filename = port.filename(p);
    const relPath = `ports/${port.dir}/${filename}`;
    const content = port.build(p);
    fs.writeFileSync(path.join(root, relPath), content, 'utf8');
    files[mode] = { filename, path: relPath };
    hints[mode] = port.hint(p);
    fileCount++;
  }

  manifest[port.cat].push({
    id: port.id,
    label: port.label,
    files,
    hints,
  });
}

fs.writeFileSync(
  path.join(portsDir, 'manifest.json'),
  JSON.stringify(manifest, null, 2) + '\n',
  'utf8'
);

console.log(`Built ${fileCount} port files and ports/manifest.json`);
