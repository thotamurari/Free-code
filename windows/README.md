# FocusCode for Windows

This folder contains the Windows version of FocusCode (v2.2.5):

| File | Purpose |
|---|---|
| `focuscode.zip.part1`, `focuscode.zip.part2` | Split ZIP containing `focuscode.exe` (the executable is split into two parts to stay under GitHub's 100 MB file limit) |
| `wslsh.exe` | Helper used to route FocusCode shell commands into WSL |
| `focuscode.cmd` | Windows launcher (sets `SHELL` / `WSLENV` and starts `focuscode.exe`) |
| `focuscode-wsl.sh` | Optional launcher for starting the Windows `focuscode.exe` from inside WSL |
| `focuscode.brand`, `focuscode.version` | FocusCode branding / version metadata |
| `install-windows.ps1` | One-command Windows installer |

The original `focuscode.exe` SHA-256 is:

```text
5947d48fa5da2e5a43f3144c02945224b0b32a81d340ce172265bd6195b14af4
```

The installer verifies this hash after extraction.

---

## Install on Windows — step by step

### 1. Requirements

- Windows 10 or Windows 11 (x64)
- PowerShell 5.1 or newer (built into Windows)
- Git (optional, needed for the `git clone` method below)
- WSL is optional, but recommended if you want FocusCode's shell tool to run Linux commands through `wslsh.exe`

### 2. Get the repository

Using Git:

```powershell
git clone https://github.com/thotamurari/Free-code.git
cd Free-code\windows
```

Or download the repository ZIP from GitHub and extract it, then open PowerShell in the `windows` folder.

### 3. Run the Windows installer

```powershell
powershell -ExecutionPolicy Bypass -File .\install-windows.ps1
```

The installer:

1. Copies the Windows files to `%LOCALAPPDATA%\FocusCode` (or `FOCUSCODE_HOME` if set)
2. Joins `focuscode.zip.part1` + `focuscode.zip.part2`
3. Extracts `focuscode.exe`
4. Verifies the SHA-256 hash
5. Adds the install folder to your user `PATH`

### 4. Open a new terminal and verify

```powershell
focuscode --version
```

Expected:

```text
focuscode v2.2.5
```

### 5. Start FocusCode

```powershell
focuscode
```

Or run a one-shot prompt:

```powershell
focuscode run --auto "Reply with exactly one word: ok"
```

---

## Custom install directory

Install to `D:\FocusCode` instead of the default:

```powershell
powershell -ExecutionPolicy Bypass -File .\install-windows.ps1 -InstallDir "D:\FocusCode"
```

Or set the environment variable before running the installer:

```powershell
$env:FOCUSCODE_HOME = "D:\FocusCode"
powershell -ExecutionPolicy Bypass -File .\install-windows.ps1
```

---

## Launching the Windows version from WSL (optional)

After installing to `/mnt/d/FocusCode` (or somewhere reachable from WSL):

```bash
chmod +x windows/focuscode-wsl.sh
FOCUSCODE_WIN_DIR=/mnt/d/FocusCode ./windows/focuscode-wsl.sh
```

This reproduces the original WSL wrapper: it sets `SHELL` to `D:\...\wslsh.exe`, adds `SHELL` to `WSLENV`, and runs the Windows `focuscode.exe`.

For the native Linux version, use the main `install.sh` in the repository root instead — it runs FocusCode natively without Windows or WSL interop.

---

## Install with an AI assistant (copy-paste prompt)

Paste this into an AI assistant that can run PowerShell commands on your Windows machine:

```text
Install FocusCode for Windows from https://github.com/thotamurari/Free-code.

Steps:
1. Check that this is Windows x64 with PowerShell 5.1+.
2. Clone the repo to $HOME\Free-code (or reuse it if already cloned):
   git clone https://github.com/thotamurari/Free-code.git "$HOME\Free-code"
3. Run the Windows installer from the windows folder:
   powershell -ExecutionPolicy Bypass -File "$HOME\Free-code\windows\install-windows.ps1"
4. Open a new terminal / reload PATH, then verify:
   focuscode --version
   focuscode debug paths
5. Report the installed location, version, and any errors.
Do not modify or remove my existing OpenCode configuration.
```

More copy-paste prompts (Linux/WSL + Windows) are in [../AI_INSTALL_PROMPT.md](../AI_INSTALL_PROMPT.md).

---

## Troubleshooting

### PowerShell blocks the script

Run it with execution policy bypass:

```powershell
powershell -ExecutionPolicy Bypass -File .\install-windows.ps1
```

### `focuscode` is not recognized after install

Open a new PowerShell/CMD window so the updated user `PATH` is loaded, or run:

```powershell
& "$env:LOCALAPPDATA\FocusCode\focuscode.cmd" --version
```

### Extracting `focuscode.exe` manually

If you only want the executable:

```powershell
cd windows
cmd /c copy /b focuscode.zip.part1+focuscode.zip.part2 focuscode.zip
Expand-Archive -LiteralPath .\focuscode.zip -DestinationPath . -Force
```

Then verify:

```powershell
Get-FileHash .\focuscode.exe -Algorithm SHA256
```

The hash must be `5947d48fa5da2e5a43f3144c02945224b0b32a81d340ce172265bd6195b14af4`.
