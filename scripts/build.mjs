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

function tmRule(name, scope, fg, fontStyle = '') {
  const styleLine = fontStyle ? `\n        <key>fontStyle</key><string>${fontStyle}</string>` : '';
  return `    <dict>
      <key>name</key><string>${name}</string>
      <key>scope</key><string>${scope}</string>
      <key>settings</key>
      <dict>
        <key>foreground</key><string>${fg}</string>${styleLine}
      </dict>
    </dict>`;
}

function buildTmTheme(p) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>name</key><string>${p.name}</string>
  <key>author</key><string>${palette.author}</string>
  <key>settings</key>
  <array>
    <dict>
      <key>settings</key>
      <dict>
        <key>background</key><string>${p.bg}</string>
        <key>foreground</key><string>${p.fg}</string>
        <key>caret</key><string>${p.violet}</string>
        <key>lineHighlight</key><string>${p.bgHover}</string>
        <key>selection</key><string>${p.bgSelect}</string>
      </dict>
    </dict>
${tmRule('Comment', 'comment, punctuation.definition.comment', p.faint, 'italic')}
${tmRule('Keyword', 'keyword, storage.type, storage.modifier', p.violet)}
${tmRule('Function', 'entity.name.function, support.function', p.cyan)}
${tmRule('Type', 'entity.name.type, entity.name.class, support.type', p.azure)}
${tmRule('String', 'string, markup.inline.raw', p.lime)}
${tmRule('Number and Constant', 'constant.numeric, constant.language, constant.character', p.orange)}
${tmRule('Operator', 'keyword.operator, punctuation.accessor', p.pink)}
${tmRule('Attribute', 'entity.other.attribute-name, meta.decorator', p.yellow)}
${tmRule('Invalid', 'invalid, invalid.illegal', p.red)}
${tmRule('Markup Heading', 'markup.heading', p.violet, 'bold')}
${tmRule('Diff Inserted', 'markup.inserted', p.lime)}
${tmRule('Diff Deleted', 'markup.deleted', p.red)}
${tmRule('Diff Changed', 'markup.changed', p.orange)}
  </array>
</dict>
</plist>
`;
}

const PORTS = [
  // ── TERMINALS ──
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

  // ── AI & AGENTS ──
  {
    id: 'codex',
    cat: 'agents',
    label: 'Codex CLI',
    dir: 'codex',
    filename: p => `${p.slug}.tmTheme`,
    hint: p => `Save to ~/.codex/themes/${p.slug}.tmTheme and run /theme or set theme = "${p.slug}" under [tui] in ~/.codex/config.toml`,
    build: buildTmTheme,
  },
  {
    id: 'claude',
    cat: 'agents',
    label: 'Claude Code',
    dir: 'claude',
    filename: p => `${p.slug}.json`,
    hint: p => `Save to ~/.claude/themes/${p.slug}.json and select "${p.name}" via /theme`,
    build: p => JSON.stringify({
      name: p.name,
      base: p.type,
      overrides: {
        claude: p.violet,
        claudeShimmer: p.pink,
        promptBorder: p.borderFocus,
        promptBorderShimmer: p.violet,
        text: p.fg,
        subtle: p.meta,
        success: p.lime,
        error: p.red,
        warning: p.yellow,
        suggestion: p.cyan,
        permission: p.orange,
        diffAdded: p.lime,
        diffRemoved: p.red,
      },
    }, null, 2) + '\n',
  },
  {
    id: 'pi',
    cat: 'agents',
    label: 'Pi',
    dir: 'pi',
    filename: p => `${p.slug}.json`,
    hint: p => `Save to ~/.pi/agent/themes/${p.slug}.json and run pi --use-theme ${p.slug}`,
    build: p => JSON.stringify({
      $schema: 'https://pi.dev/schemas/theme.schema.json',
      name: p.slug,
      appearance: p.type,
      vars: {
        bg: p.bg,
        bgPanel: p.bgPanel,
        bgSurface: p.bgSurface,
        bgSelect: p.bgSelect,
        bgUser: p.bgUser,
        bgOk: p.bgOkTint,
        bgErr: p.bgErrTint,
        bgWarn: p.bgWarnTint,
        fg: p.fg,
        dim: p.dim,
        meta: p.meta,
        faint: p.faint,
        border: p.border,
        borderQuiet: p.borderQuiet,
        borderFocus: p.borderFocus,
        violet: p.violet,
        pink: p.pink,
        red: p.red,
        orange: p.orange,
        yellow: p.yellow,
        lime: p.lime,
        cyan: p.cyan,
        azure: p.azure,
      },
      colors: {
        accent: 'violet',
        border: 'border',
        borderAccent: 'borderFocus',
        borderMuted: 'borderQuiet',
        success: 'lime',
        error: 'red',
        warning: 'yellow',
        muted: 'meta',
        dim: 'faint',
        text: 'fg',
        thinkingText: 'pink',
        selectedBg: 'bgSelect',
        scrollbarTrack: 'borderQuiet',
        scrollbarThumb: 'border',
        searchMatchBg: 'bgWarn',
        searchMatchText: 'fg',
        userMessageBg: 'bgUser',
        userMessageText: 'fg',
        customMessageBg: 'bgSelect',
        customMessageText: 'dim',
        customMessageLabel: 'violet',
        toolPendingBg: 'bgSurface',
        toolSuccessBg: 'bgOk',
        toolErrorBg: 'bgErr',
        toolTitle: 'fg',
        toolOutput: 'dim',
        mdHeading: 'violet',
        mdLink: 'azure',
        mdLinkUrl: 'meta',
        mdCode: 'orange',
        mdCodeBlock: 'fg',
        mdCodeBlockBorder: 'border',
        mdQuote: 'meta',
        mdQuoteBorder: 'pink',
        mdHr: 'border',
        mdListBullet: 'violet',
        toolDiffAdded: 'lime',
        toolDiffRemoved: 'red',
        toolDiffContext: 'meta',
        syntaxComment: 'faint',
        syntaxKeyword: 'violet',
        syntaxFunction: 'cyan',
        syntaxVariable: 'fg',
        syntaxString: 'lime',
        syntaxNumber: 'orange',
        syntaxType: 'azure',
        syntaxOperator: 'pink',
        syntaxPunctuation: 'meta',
        thinkingOff: 'faint',
        thinkingMinimal: 'meta',
        thinkingLow: 'azure',
        thinkingMedium: 'violet',
        thinkingHigh: 'pink',
        thinkingXhigh: 'orange',
        thinkingMax: 'red',
        bashMode: 'cyan',
      },
      export: {
        pageBg: p.bg,
        cardBg: p.bgSurface,
        infoBg: p.bgInfoTint,
      },
    }, null, 2) + '\n',
  },
  {
    id: 'omp',
    cat: 'agents',
    label: 'Oh My Pi (omp)',
    dir: 'omp',
    filename: p => `${p.slug}.json`,
    hint: p => `Save to ~/.omp/agent/themes/${p.slug}.json and select "${p.slug}" in /settings`,
    build: p => JSON.stringify({
      name: p.slug,
      vars: {
        bgPanel: p.bgPanel,
        bgSurface: p.bgSurface,
        bgSelect: p.bgSelect,
        bgUser: p.bgUser,
        bgOk: p.bgOkTint,
        bgErr: p.bgErrTint,
        fg: p.fg,
        dim: p.dim,
        meta: p.meta,
        faint: p.faint,
        border: p.border,
        borderQuiet: p.borderQuiet,
        borderFocus: p.borderFocus,
        violet: p.violet,
        pink: p.pink,
        red: p.red,
        orange: p.orange,
        yellow: p.yellow,
        lime: p.lime,
        cyan: p.cyan,
        azure: p.azure,
      },
      colors: {
        accent: 'violet',
        border: 'border',
        borderAccent: 'borderFocus',
        borderMuted: 'borderQuiet',
        success: 'lime',
        error: 'red',
        warning: 'yellow',
        muted: 'meta',
        dim: 'faint',
        text: 'fg',
        thinkingText: 'pink',
        selectedBg: 'bgSelect',
        userMessageBg: 'bgUser',
        userMessageText: 'fg',
        customMessageBg: 'bgSelect',
        customMessageText: 'dim',
        customMessageLabel: 'violet',
        toolPendingBg: 'bgSurface',
        toolSuccessBg: 'bgOk',
        toolErrorBg: 'bgErr',
        toolTitle: 'fg',
        toolOutput: 'dim',
        mdHeading: 'violet',
        mdLink: 'azure',
        mdLinkUrl: 'meta',
        mdCode: 'orange',
        mdCodeBlock: 'fg',
        mdCodeBlockBorder: 'border',
        mdQuote: 'meta',
        mdQuoteBorder: 'pink',
        mdHr: 'border',
        mdListBullet: 'violet',
        toolDiffAdded: 'lime',
        toolDiffRemoved: 'red',
        toolDiffContext: 'meta',
        syntaxComment: 'faint',
        syntaxKeyword: 'violet',
        syntaxFunction: 'cyan',
        syntaxVariable: 'fg',
        syntaxString: 'lime',
        syntaxNumber: 'orange',
        syntaxType: 'azure',
        syntaxOperator: 'pink',
        syntaxPunctuation: 'meta',
        thinkingOff: 'faint',
        thinkingMinimal: 'meta',
        thinkingLow: 'azure',
        thinkingMedium: 'violet',
        thinkingHigh: 'pink',
        thinkingXhigh: 'orange',
        thinkingMax: 'red',
        bashMode: 'cyan',
        pythonMode: 'yellow',
        statusLineBg: 'bgPanel',
        statusLineSep: 'border',
        statusLineModel: 'violet',
        statusLinePath: 'azure',
        statusLineGitClean: 'lime',
        statusLineGitDirty: 'orange',
        statusLineContext: 'cyan',
        statusLineSpend: 'yellow',
        statusLineStaged: 'lime',
        statusLineDirty: 'orange',
        statusLineUntracked: 'pink',
        statusLineOutput: 'meta',
        statusLineCost: 'yellow',
        statusLineSubagents: 'pink',
      },
    }, null, 2) + '\n',
  },
  {
    id: 'opencode',
    cat: 'agents',
    label: 'OpenCode',
    dir: 'opencode',
    filename: p => `${p.slug}.json`,
    hint: p => `Save to ~/.config/opencode/themes/${p.slug}.json and select "${p.slug}" via /theme`,
    build: p => JSON.stringify({
      $schema: 'https://opencode.ai/theme.json',
      defs: {
        bg: p.bg,
        bgPanel: p.bgPanel,
        bgSurface: p.bgSurface,
        bgSelect: p.bgSelect,
        bgOk: p.bgOkTint,
        bgErr: p.bgErrTint,
        fg: p.fg,
        strong: p.strong,
        meta: p.meta,
        faint: p.faint,
        border: p.border,
        borderQuiet: p.borderQuiet,
        borderFocus: p.borderFocus,
        violet: p.violet,
        pink: p.pink,
        red: p.red,
        orange: p.orange,
        yellow: p.yellow,
        lime: p.lime,
        cyan: p.cyan,
        azure: p.azure,
      },
      theme: {
        primary: 'violet',
        secondary: 'cyan',
        accent: 'orange',
        error: 'red',
        warning: 'yellow',
        success: 'lime',
        info: 'azure',
        text: 'fg',
        textMuted: 'meta',
        background: 'bg',
        backgroundPanel: 'bgPanel',
        backgroundElement: 'bgSurface',
        border: 'border',
        borderActive: 'borderFocus',
        borderSubtle: 'borderQuiet',
        diffAdded: 'lime',
        diffRemoved: 'red',
        diffContext: 'meta',
        diffHunkHeader: 'violet',
        diffHighlightAdded: 'lime',
        diffHighlightRemoved: 'red',
        diffAddedBg: 'bgOk',
        diffRemovedBg: 'bgErr',
        diffContextBg: 'bgPanel',
        diffLineNumber: 'faint',
        diffAddedLineNumberBg: 'bgOk',
        diffRemovedLineNumberBg: 'bgErr',
        markdownText: 'fg',
        markdownHeading: 'violet',
        markdownLink: 'azure',
        markdownLinkText: 'cyan',
        markdownCode: 'orange',
        markdownBlockQuote: 'meta',
        markdownEmph: 'pink',
        markdownStrong: 'strong',
        markdownHorizontalRule: 'border',
        markdownListItem: 'violet',
        markdownListEnumeration: 'orange',
        markdownImage: 'azure',
        markdownImageText: 'cyan',
        markdownCodeBlock: 'fg',
        syntaxComment: 'faint',
        syntaxKeyword: 'violet',
        syntaxFunction: 'cyan',
        syntaxVariable: 'fg',
        syntaxString: 'lime',
        syntaxNumber: 'orange',
        syntaxType: 'azure',
        syntaxOperator: 'pink',
        syntaxPunctuation: 'meta',
      },
    }, null, 2) + '\n',
  },
  {
    id: 'crush',
    cat: 'agents',
    label: 'Crush',
    dir: 'crush',
    filename: p => `${p.slug}.json`,
    hint: p => `Save to ~/.config/crush/themes/${p.slug}.json and pick "${p.slug}" via ctrl+p Themes`,
    build: p => JSON.stringify({
      'Background Color': p.bg,
      'Foreground Color': p.fg,
      'Bold Color': p.strong,
      'Cursor Color': p.violet,
      'Cursor Text Color': p.chipFg,
      'Selection Color': p.bgSelect,
      'Selected Text Color': p.strong,
      ...Object.fromEntries(p.ansi.map((hex, i) => [`Ansi ${i} Color`, hex])),
    }, null, 2) + '\n',
  },
  {
    id: 'herdr',
    cat: 'agents',
    label: 'Herdr',
    dir: 'herdr',
    filename: p => `${p.slug}.toml`,
    hint: () => 'Paste into ~/.config/herdr/config.toml and run herdr server reload-config',
    build: p => `# ${p.name} for Herdr
[theme]
name = "${p.type === 'dark' ? 'catppuccin' : 'catppuccin-latte'}"

[theme.custom]
panel_bg      = "${p.bg}"
sidebar_bg    = "${p.bgPanel}"
active_row_bg = "${p.bgHover}"
selection_bg  = "${p.bgSelect}"
surface0      = "${p.bgSurface}"
surface1      = "${p.bgHover}"
overlay0      = "${p.border}"
overlay1      = "${p.faint}"
text          = "${p.fg}"
subtext0      = "${p.meta}"
accent        = "${p.violet}"
mauve         = "${p.violet}"
peach         = "${p.orange}"
teal          = "${p.cyan}"
blue          = "${p.azure}"
green         = "${p.lime}"
yellow        = "${p.yellow}"
red           = "${p.red}"
`,
  },
  {
    id: 'hermes',
    cat: 'agents',
    label: 'Hermes',
    dir: 'hermes',
    filename: p => `${p.slug}.yaml`,
    hint: p => `Save to ~/.hermes/skins/${p.slug}.yaml and run /skin ${p.slug}`,
    build: p => `# ${p.name} skin for Hermes Agent
name: ${p.slug}
description: "${p.name} OKLCH palette for Hermes CLI"

colors:
  banner_border: "${p.borderFocus}"
  banner_title: "${p.violet}"
  banner_accent: "${p.cyan}"
  banner_dim: "${p.faint}"
  banner_text: "${p.fg}"
  ui_accent: "${p.pink}"
  ui_label: "${p.lime}"
`,
  },
  {
    id: 'goose',
    cat: 'agents',
    label: 'Goose CLI',
    dir: 'goose',
    filename: p => `${p.slug}.tmTheme`,
    hint: p => `Save to $(bat --config-dir)/themes/${p.slug}.tmTheme, run bat cache --build, and set goose_cli_${p.type}_theme: "${p.slug}" in ~/.config/goose/config.yaml`,
    build: buildTmTheme,
  },

  // ── EDITORS & IDES ──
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

  // ── WEB ──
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
fs.rmSync(portsDir, { recursive: true, force: true });
fs.mkdirSync(portsDir, { recursive: true });

const manifest = { terminals: [], agents: [], editors: [], web: [] };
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

console.log(`Built ${fileCount} port files across ${PORTS.length} apps and ports/manifest.json`);
