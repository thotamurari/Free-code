# Free-code — FocusCode Native Linux

Native Linux/WSL build of **FocusCode** (v2.2.5), rebuilt from its JavaScript bundle with Linux native modules.

FocusCode runs as its own app, separate from vanilla `opencode`:

- Its own command: `focuscode`
- Its own data, state, and cache directories
- Its own background service
- Its own FocusCode branding and Focus persona injection
- Native Linux shell, grep, glob, read, and edit tools
- Native FFF library (`libfff_c.so`) and Linux ripgrep

It can share `~/.config/opencode` with vanilla `opencode` for model/provider configuration.

---

## Windows version

**Windows users — download the complete ZIP (Google Drive):**  
[Download FocusCode_CLI.zip](https://drive.google.com/file/d/1G22MVX7XQcwj2LHkNZ_XkHWLCOeh76JZ/view?usp=sharing)

A Windows build is also included in the [`windows/`](windows/README.md) folder:

- `focuscode.exe` (split ZIP parts)
- `wslsh.exe`, `focuscode.cmd`, `focuscode-wsl.sh`
- `install-windows.ps1` one-command Windows installer
- Full Windows guide: [`windows/README.md`](windows/README.md)

Quick Windows install (from the repository):

```powershell
git clone https://github.com/thotamurari/Free-code.git
cd Free-code\windows
powershell -ExecutionPolicy Bypass -File .\install-windows.ps1
```

---

## Install using an AI assistant

You can let an AI coding agent install FocusCode for you. Copy the full prompt from [`AI_INSTALL_PROMPT.md`](AI_INSTALL_PROMPT.md), or use this short version:

```text
Please install FocusCode from https://github.com/thotamurari/Free-code.
Detect whether I am on Linux/WSL or Windows, then use the matching installer:
- Linux/WSL: clone the repo, run ./install.sh, ensure ~/.local/bin is on PATH, verify `focuscode --version` shows focuscode v2.2.5.
- Windows: download the complete ZIP from Google Drive if preferred:
  https://drive.google.com/file/d/1G22MVX7XQcwj2LHkNZ_XkHWLCOeh76JZ/view?usp=sharing
  or clone the repo, run windows\install-windows.ps1 with PowerShell ExecutionPolicy Bypass, open a new terminal, verify `focuscode --version`.
Keep my existing ~/.config/opencode and any vanilla opencode installation untouched, and report the installed path, version, and any errors.
```

---

## Requirements

- Linux or WSL2 on **x86_64**
- `bash`, `git`, `curl`, `tar`
- [Bun](https://bun.sh/) — the installer installs Bun automatically if it is missing
- Internet access on first run for:
  - downloading Linux `ripgrep` into `~/.cache/focuscode/opencode/bin/rg`
  - fetching the models.dev catalog

Optional: an existing OpenCode config at `~/.config/opencode/opencode.jsonc` for model/provider settings.

---

## Install — step by step

### 1. Install git and Bun

On Debian/Kali/Ubuntu/WSL:

```bash
sudo apt update
sudo apt install -y git curl tar
```

Install Bun if you do not already have it:

```bash
curl -fsSL https://bun.sh/install | bash
```

Make sure Bun is in your PATH (new shells usually load this automatically):

```bash
export PATH="$HOME/.bun/bin:$PATH"
bun --version
```

### 2. Clone the repository

```bash
git clone https://github.com/thotamurari/Free-code.git
cd Free-code
```

### 3. Run the installer

```bash
chmod +x install.sh
./install.sh
```

By default this installs:

- the app bundle to `~/.local/share/FocusCode-native`
- the launcher to `~/.local/bin/focuscode`

### 4. Add the launcher directory to your PATH

Skip this if `~/.local/bin` is already in your PATH.

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
```

### 5. Verify the installation

```bash
which focuscode
focuscode --version
```

Expected version output:

```text
focuscode v2.2.5
```

### 6. Start FocusCode

```bash
focuscode
```

Or run a one-shot prompt:

```bash
focuscode run --auto -m opencode/deepseek-v4.1-flash-free "Reply with exactly one word: ok"
```

---

## Custom install locations

You can override the install directory and launcher directory:

```bash
FOCUSCODE_INSTALL_DIR="$HOME/apps/FocusCode-native" \
FOCUSCODE_BIN_DIR="$HOME/.local/bin" \
./install.sh
```

The installer rewrites the bundle's baked-in paths to your chosen install directory, so it works from any location.

---

## Model / provider configuration

FocusCode shares the standard OpenCode config directory:

```text
~/.config/opencode/opencode.jsonc
```

If you already use `opencode`, your existing model/provider config is reused automatically.

Minimal example using a free model:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "model": "opencode/deepseek-v4.1-flash-free"
}
```

List available models with:

```bash
focuscode models
```

For other providers, add their credentials/providers to `opencode.jsonc`.

---

## First run and troubleshooting

### First run says `Model unavailable`

On a brand-new FocusCode data directory, the very first run may fail while the models.dev catalog is being cached. Run the same command once more and it will succeed.

### `Managed service port ... is already in use` or stale background service

Reset FocusCode's own background service (does not affect vanilla `opencode`):

```bash
pkill -f 'FocusCode-native/focuscode serve --service' || true
rm -f ~/.local/state/focuscode/opencode/service.json
```

Then run `focuscode` again. A fresh service will start automatically.

### Grep tool reports `ripgrep execution failed`

Make sure `curl` and `tar` are installed and that the first run can access GitHub:

```bash
sudo apt install -y curl tar
```

The Linux `rg` binary is cached at:

```text
~/.cache/focuscode/opencode/bin/rg
```

Delete that cache directory and run again to re-download it.

### FocusCode vs vanilla opencode

They are independent. `focuscode` does not overwrite or replace `opencode`, and vanilla `opencode` keeps using its original data directories.

---

## Data locations

| Purpose | Path |
|---|---|
| App bundle | `~/.local/share/FocusCode-native` |
| Launcher | `~/.local/bin/focuscode` |
| FocusCode data / DB | `~/.local/share/focuscode/opencode` |
| FocusCode state | `~/.local/state/focuscode/opencode` |
| FocusCode cache | `~/.cache/focuscode/opencode` |
| Shared config | `~/.config/opencode` |

---

## Uninstall

From the cloned repository:

```bash
./uninstall.sh
```

Or manually remove the app and launcher:

```bash
rm -rf ~/.local/share/FocusCode-native
rm -f ~/.local/bin/focuscode
```

To also remove FocusCode's data, state, and cache:

```bash
rm -rf ~/.local/share/focuscode ~/.local/state/focuscode ~/.cache/focuscode
```

Your shared `~/.config/opencode` config is never removed automatically.
