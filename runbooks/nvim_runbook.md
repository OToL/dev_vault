---
layout: runbook.njk
title: Neovim Runbook
date: 2026-06-06
---

# Setup

- Package managers:
    - \[Windows\] Chocolatery
    - \[MacOs\] Brew
- [Nvim Installation](https://github.com/neovim/neovim/releases)
- Dependencies:
    - [Git](https://git-scm.com/): `vim.pack` to clone plugins' depot
    - [NodeJS + npm](https://nodejs.org/): Debug Adapter Protocols
    - [CMake](https://cmake.org/): Plugins compiling internal C/C++ tools e.g. fzf-native
    - rust: Unreal UDEV plugin to build its project scanner tool
    - ripgrep
    - fzf
    - fd
    - curl
- [Nerd Fonts](https://github.com/ryanoasis/nerd-fonts)

# Keymaps

## Normal Mode

- CTRL+q: add a cursor

## Insert Mode

- CTL+v \<key\>: Display the actual key

## Visual Mode

- an : visually select outer node 
- in : visually select inner node 

# Grep

- \<leader\>sg: Telescope workspace grep
- [Telescope] Ctrl+i: Search in specific file (--iglob)

# Marks 

- m': toggle mark on current line
- m\<char\>: set mark \<char\> (a-z: file, A-Z: global)
- '\<char\>: go to mark \<char\>
- ]' / [': next/previous mark in buffer
- \<leader\>s': Telescope marks

# Bookmarks

- ]" / [": next/previous bookmark in buffer
- m": toggle bookmark on current line

# Quick Fix

- Quick fix command:
    - cdo \<cmd\>: apply a command to each quick fix line
    - cfdo \<cmd\>: apply a command to once per file of the quick fix entries
- \<qfix cmd\> \<cmd1\> | \<cmd2\> | ... : chain commands for each cdo/cfdo execution
    ```
    :cdo s/aa/bb/g | update | bd
    ```
