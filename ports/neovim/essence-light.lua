-- Essence Light for Neovim
vim.cmd("hi clear")
if vim.fn.exists("syntax_on") == 1 then vim.cmd("syntax reset") end
vim.o.termguicolors = true
vim.o.background = "light"
vim.g.colors_name = "essence-light"

local c = {
  bg = "#FBF8F3", bg_panel = "#F2EEE8", bg_surface = "#FFFFFF",
  bg_hover = "#EAE5DD", bg_select = "#EBE4F7",
  bg_ok = "#EEF5E8", bg_err = "#FCECEE", bg_warn = "#FBF3DE",
  strong = "#11100E", fg = "#201E1C", dim = "#3C3935", meta = "#5D5954", faint = "#746F6A",
  border = "#D3CFC8", border_quiet = "#E7E2DC",
  violet = "#6A43B0", pink = "#9F337F", red = "#B12532", orange = "#AE4F0C",
  yellow = "#91680A", lime = "#417820", cyan = "#087485", azure = "#1063AE",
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
vim.g.terminal_color_0 = "#201E1C"
vim.g.terminal_color_1 = "#B12532"
vim.g.terminal_color_2 = "#417820"
vim.g.terminal_color_3 = "#91680A"
vim.g.terminal_color_4 = "#1063AE"
vim.g.terminal_color_5 = "#6A43B0"
vim.g.terminal_color_6 = "#087485"
vim.g.terminal_color_7 = "#D3CFC8"
vim.g.terminal_color_8 = "#5D5954"
vim.g.terminal_color_9 = "#AE4F0C"
vim.g.terminal_color_10 = "#4E8C28"
vim.g.terminal_color_11 = "#A87A14"
vim.g.terminal_color_12 = "#2576C4"
vim.g.terminal_color_13 = "#9F337F"
vim.g.terminal_color_14 = "#178A9C"
vim.g.terminal_color_15 = "#FBF8F3"
