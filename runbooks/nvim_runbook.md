---
layout: runbook.njk
title: Neovim Runbook
date: 2026-06-06
---

# Setup

- Package managers:
    - \[Windows\] Chocolatery
    - \[MacOs\] Brew
    - \[Linux\] APT, Pacman, etc.
- [Neovim](https://github.com/neovim/neovim/releases)
- Dependencies:
    - [Git](https://git-scm.com/): `vim.pack` to install neovim plugins
    - [NodeJS + npm](https://nodejs.org/): Debug Adapter Protocols
    - [CMake](https://cmake.org/): Plugins compiling internal C/C++ tools e.g. fzf-native
    - rust: Unreal UDEV plugin to build its project scanner tool
    - ripgrep
    - fzf
    - fd
    - curl
- [Nerd Fonts](https://github.com/ryanoasis/nerd-fonts)
- [Config](https://github.com/OToL/dotfiles/tree/main/)

# General


| Keymap        |  Context   | Info                                                           |
|---------------|:----------:|----------------------------------------------------------------|
| CTRL+q        |   INSERT   | Insert a new cursor                                            |
| an/in         |   VISUAL   | Select outer/inner node                                        |
| CTR+v \<key\> |   INSERT   | Display terminal `key` code                                    |
| <leader>bd    |   NORMAL   | Close current buffer                                           |
| <leader>ba    |   NORMAL   | Select entire buffer content                                   |
| <leader>bk    |   NORMAL   | Close all other buffer                                         |
| <leader>bf    |   NORMAL   | Buffer fuzzy search                                            |
| CTRL+a/x      |   INSERT   | Increment/decrement value                                      |
| CTRL+xo       |   INSERT   | Invoke completion                                              |
| CTRL+wv       |   INSERT   | Horizontal split                                               |
| CTRL+ws       |   INSERT   | Vertical split                                                 |
| CTRL+wz       |   INSERT   | Toggle zoom current buffer                                     |
| <leader>yp    | INSERT;OIL | Copy current buffer/entry full path to clipboard               |
| <leader>yP    | INSERT;OIL | Copy current buffer/entry relative path to clipboard           |
| <leader>yf    | INSERT;OIL | Copy current buffer/entry name to clipboard                    |
| <leader>yd    | INSERT;OIL | Copy current buffer/entry relative directory path to clipboard |
| <leader>yD    | INSERT;OIL | Copy current buffer/entry full directory path to clipboard     |
| ALT+w         |   INSERT   | Close current window                                           |
| ALT+f         |   INSERT   | Close floating windows                                         |
| g<            |   NORMAL   | Go to shell command output e.g. :!pwd                          |


# LSP


| Keymap | Context | Info                                       |
|--------|:-------:|--------------------------------------------|
| grs    | NORMAL  | Show signature                             |
| CTRL+s | INSERT  | Show/hide signature                        |
| grh    | NORMAL  | Clang toggle header/source                 |
| gra    | NORMAL  | Show code action                           |
| grn    | NORMAL  | Rename symbol                              |
| grp    | NORMAL  | Show definition in floating window         |
| grr    | NORMAL  | Show symbols preference                    |
| grd    | NORMAL  | Go to symbol's definition                  |
| grD    | NORMAL  | Open symbol's definition in vertical split |
| ]/[d   | INSERT  | Next/previous diagnostic                   |
| :cc    | COMMAND | First diagnostic                           |


# Search


| Intent                                        | Command           |
|-----------------------------------------------|-------------------|
| Next/previous match                           | n / N             |
| Search word under the cursor forward/backward | * / #             |
| Force case sensitive                          | /foo\\C           |
| Force case insensitive                        | /foo\\c           |
| Starts/ends with                              | /\\\<foo /foo\\>  |
| Line starts/ends with                         | /^foo /foo$       |
| Whole word only                               | /\\<foo\\>        |
| Use regex without backslashes                 | /\vfoo(bar\|baz)+ |
| Treat everything literally                    | /\Vfoo.bar        |


# Grep


| Keymap       | Context | Info                                     |
|--------------|:-------:|------------------------------------------|
| \<leader\>sg | NORMAL  | Telescope's grep in workspace            |
| \<leader\>sg |   OIL   | Telescope's grep in current Oil folder   |
| CTRL+i       |   OIL   | Grep in files matching pattern (--iglob) |


# Marks 


| Keymap       | Context | Info                                             |
|--------------|:-------:|--------------------------------------------------|
| m'           | NORMAL  | Toggle lowercase mark on current line            |
| m\<char\>    | NORMAL  | Set mark \<char\> (a-z: file, A-Z: global)       |
| '\<char\>    | NORMAL  | Go to mark \<char\>                              |
| ]/['         | NORMAL  | Next/previous mark in buffer                     |
| \<leader\>s' | NORMAL  | Telescope marks                                  |
| :delm!       | COMMAND | Delete all lowercase marks in the current buffer |


# Bookmarks


| Keymap        | Context | Info                            |
|---------------|:-------:|---------------------------------|
| m"            | NORMAL  | Toggle bookmark on current line |
| ]/["          | NORMAL  | Next/previous bookmark          |
| \<leader\>s"" | NORMAL  | Telescope bookmarks             |


# Quick Fix


| Keymap                                   |  Context  | Info                                                                             |
|------------------------------------------|:---------:|----------------------------------------------------------------------------------|
| CTR+q                                    | TELESCOPE | Send current list to quickfix                                                    |
| ]/[q                                     |  NORMAL   | Next/previous quickfix entry                                                     |
| <leader>td                               |  NORMAL   | Toggle qucikfix window                                                           |
| cdo \<cmd\>                              |  COMMAND  | Apply a command to each quickfix line                                            |
| cfdo \<cmd\>                             |  COMMAND  | Apply a command to once per file of the quick fix entries                        |
| \<qfix cmd\> \<cmd1\> \| \<cmd2\> \| ... |  COMMAND  | chain commands for each cdo/cfdo execution e.g. `:cdo s/aa/bb/g \| update \| bd` |


# Folds


| Keymap | Context | Info                                                 |
|--------|:-------:|------------------------------------------------------|
| za     | NORMAL  | Toggle fold under cursor                             |
| zA     | NORMAL  | Toggle fold under cursor and all nested folds        |
| zc/zo  | NORMAL  | Close/open fold under cursor                         |
| zC/zO  | NORMAL  | Close/open fold under cursor and all nested folds    |
| zM/zR  | NORMAL  | Close/open all folds in file                         |
| zm/zr  | NORMAL  | Fold one more/one less level in whole file           |
| zv     | NORMAL  | Unfold just enough to show cursor line               |
| zx     | NORMAL  | Recompute folds (when they look wrong after editing) |
| ]/[z   | NORMAL  | Next/previous fold start (repeatable with ; and ,)   |


# Spelling


| Keymap          | Context | Info                                                     |
|-----------------|:-------:|----------------------------------------------------------|
| \<leader\>ts    | NORMAL  | Toggle spell check (on by default for markdown/git/text) |
| :ToggleSpelling | COMMAND | Toggle spell check                                       |
| ]/[S            | NORMAL  | Next/previous misspelled word                            |
| z=              | NORMAL  | Suggestions for word under cursor                        |
| 1z=             | NORMAL  | Replace word with first suggestion                       |
| CTRL+x s        | INSERT  | Suggestions as completion menu                           |
| :spellrepall    | COMMAND | Repeat last z= fix on all matching words in file         |


# Git


| Keymap            |     Context      | Info                                                      |
|-------------------|:----------------:|-----------------------------------------------------------|
| \<leader\>gl      |      NORMAL      | Open lazygit                                              |
| \<leader\>gd      |      NORMAL      | Toggle inline buffer diff using mini.diff                 |
| \<leader\>gD      |      NORMAL      | Workspace diff browser aka CODEDIFF context               |
| \<leader\>gh      |      NORMAL      | Buffer git history                                        |
| \<leader\>gH      |      NORMAL      | Depot git history                                         |
| gHgh              |      NORMAL      | Undo the hunk under the cursor                            |
| ]/[h              |      NORMAL      | Next/previous hunk                                        |
| :Gitsigns \<cmd\> |     COMMAND      | Invoke git command                                        |
| a                 |     LAZYGIT      | Stage all files                                           |
| C                 |     LAZYGIT      | Commit staged files                                       |
| P                 |     LAZYGIT      | Push committed files                                      |
| q                 |     LAZYGIT      | Quit lazygit                                              |
| ?                 |     LAZYGIT      | Open the help                                             |
| \<Enter\>         |     LAZYGIT      | Open conflict view of selected file (conflicts marked UU) |
| m                 |     LAZYGIT      | Merge/rebase menu: continue, abort, skip                  |
| M                 |     LAZYGIT      | Open a menu of merge conflict options                     |
| space             | LAZYGIT CONFLICT | Keep selected version                                     |
| b                 | LAZYGIT CONFLICT | Keep both versions                                        |
| z                 | LAZYGIT CONFLICT | Undo last choice                                          |
| e                 | LAZYGIT CONFLICT | Edit file to resolve by hand                              |
| ]/[c              |     CODEDIFF     | Next/previous hunk                                        |
| ]/[f              |     CODEDIFF     | Next/previous file                                        |
| -                 |     CODEDIFF     | Stage/unstage current file                                |
| gS                |     CODEDIFF     | Switch between staged/unstaged diff of current file       |
| do/dp             |     CODEDIFF     | Get change from/put change to other side                  |
| gc                |     CODEDIFF     | Toggle only hunks/whole file                              |
| t                 |     CODEDIFF     | Toggle side by side/single pane layout                    |
| gf                |     CODEDIFF     | Open file in a normal tab                                 |
| q                 |     CODEDIFF     | Close                                                     |
| g?                |     CODEDIFF     | Show all keymaps                                          |
