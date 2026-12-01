-- Essence Dark for Neovim
vim.cmd("hi clear")
if vim.fn.exists("syntax_on") == 1 then vim.cmd("syntax reset") end
vim.o.termguicolors = true
vim.o.background = "dark"
vim.g.colors_name = "essence-dark"

local c = {
  bg = "#171615", bg_panel = "#10100F", bg_surface = "#1F1E1C",
  bg_hover = "#272523", bg_select = "#2B2636",
  bg_ok = "#1B2619", bg_err = "#2D1A1C", bg_warn = "#2A2416",
  strong = "#F4F2EF", fg = "#E3E0DC", dim = "#C3BFB9", meta = "#A7A29C", faint = "#94908A",
  border = "#3C3935", border_quiet = "#272523",
  violet = "#C0A3FF", pink = "#EF93D9", red = "#FE8589", orange = "#FCA169",
  yellow = "#ECC865", lime = "#9DD677", cyan = "#60D3E9", azure = "#7CBBFC",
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
vim.g.terminal_color_0 = "#171615"
vim.g.terminal_color_1 = "#FE8589"
vim.g.terminal_color_2 = "#9DD677"
vim.g.terminal_color_3 = "#ECC865"
vim.g.terminal_color_4 = "#7CBBFC"
vim.g.terminal_color_5 = "#C0A3FF"
vim.g.terminal_color_6 = "#60D3E9"
vim.g.terminal_color_7 = "#E3E0DC"
vim.g.terminal_color_8 = "#746F6A"
vim.g.terminal_color_9 = "#FCA169"
vim.g.terminal_color_10 = "#B1E28F"
vim.g.terminal_color_11 = "#F4D680"
vim.g.terminal_color_12 = "#96CAFD"
vim.g.terminal_color_13 = "#EF93D9"
vim.g.terminal_color_14 = "#80DFEF"
vim.g.terminal_color_15 = "#F4F2EF"
