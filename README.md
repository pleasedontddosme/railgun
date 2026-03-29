# Railgun

A modern, dark-themed desktop GUI for [John the Ripper](https://www.openwall.com/john/) — built with Electron, React, and TypeScript.

![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20Linux%20%7C%20macOS-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **Hash Cracking** — Dictionary, incremental, mask, and single attack modes with real-time terminal output
- **Session Management** — Create, stop, and resume cracking sessions with tabbed interface
- **Live Stats** — Speed charts, progress ring with ETA, and per-core CPU/RAM monitoring
- **Results Viewer** — Filterable cracked password table with CSV, JSON, and plaintext export
- **Wordlist Management** — Browse and select wordlists with line count preview
- **Rule Editor** — Edit JtR rule files (planned: CodeMirror integration)
- **Settings** — Configurable JtR path, default wordlists, session directory, and performance options
- **Keyboard Shortcuts** — `Ctrl+Shift+P` command palette, `Ctrl+N` new session, `Ctrl+B` toggle sidebar, and more

## Stack

| Layer | Technology |
|-------|-----------|
| Desktop | Electron |
| Frontend | React 19 + TypeScript |
| Build | electron-vite + Vite 7 |
| Styling | Tailwind CSS 4 |
| State | Zustand |
| Terminal | xterm.js |
| Charts | Recharts |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [John the Ripper](https://www.openwall.com/john/) binaries

### Install

```bash
git clone https://github.com/pleasedontddosme/railgun.git
cd railgun
npm install
```

### JtR Binaries

Place John the Ripper binaries in the appropriate platform directory:

```
resources/jtr/win32/run/john.exe
resources/jtr/linux/run/john
resources/jtr/darwin/run/john
```

These directories are gitignored. If no bundled binary is found, Railgun falls back to `john` on your system PATH.

### Development

```bash
npm run dev
```

### Build

```bash
# Windows
npm run package:win

# Linux
npm run package:linux

# macOS
npm run package:mac
```

## Project Structure

```
src/
  main/           # Electron main process
    ipc/          # IPC handlers (file, session, jtr)
    jtr/          # JtR process manager, output parser, binary resolver
    services/     # System monitor
  preload/        # Context bridge (renderer API)
  renderer/       # React frontend
    src/
      components/ # UI components (crack, layout, results, settings, stats, terminal)
      hooks/      # Event listeners, keyboard shortcuts
      stores/     # Zustand state (layout, session, stats, settings, system)
      styles/     # Theme CSS variables, globals
  shared/         # Types and IPC channel constants
```

## Security

Railgun is designed with security in mind:

- **Context isolation** — Renderer has no direct Node.js access; all operations go through a typed IPC bridge
- **Content Security Policy** — Restricts script/style/image sources
- **Input validation** — All JtR arguments are validated against allowlists and regex patterns before spawning processes
- **Path sanitization** — File operations validate paths and block null byte injection
- **No shell interpolation** — Process spawning uses `execFile`/`spawn` argument arrays, never string interpolation

## License

MIT
