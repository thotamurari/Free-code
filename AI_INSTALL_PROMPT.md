# Install FocusCode with an AI assistant

Copy the prompt below and paste it into an AI coding assistant that can run
terminal commands (for example Claude Code, OpenCode, Codex, Cursor, or any
agent with shell access).

---

## Universal prompt (Linux / WSL / Windows)

```text
Please install FocusCode from the official repository:
https://github.com/thotamurari/Free-code

Follow these steps carefully:

1. Detect my environment first:
   - Linux or WSL2 (x86_64): use the native Linux installer.
   - Windows (not inside WSL): use the Windows PowerShell installer.
   Do not run Windows commands on Linux or Linux commands on Windows unless
   you are specifically using WSL.

2. If I am on Linux or WSL2:
   a. Make sure git, curl, tar, and Bun are available:
      - git, curl, tar can be installed with the system package manager.
      - If Bun is missing, install it with:
        curl -fsSL https://bun.sh/install | bash
        and add $HOME/.bun/bin to PATH.
   b. Clone the repository if it is not already cloned:
      git clone https://github.com/thotamurari/Free-code.git "$HOME/Free-code"
   c. Run the installer:
      cd "$HOME/Free-code" && chmod +x install.sh && ./install.sh
   d. Make sure $HOME/.local/bin is in PATH for future shells.
   e. Open a fresh shell or export PATH, then verify:
      focuscode --version
      focuscode debug paths

3. If I am on Windows:
   a. Check that PowerShell 5.1 or newer is available.
   b. Clone the repository if it is not already cloned:
      git clone https://github.com/thotamurari/Free-code.git "$HOME\Free-code"
   c. Run the Windows installer:
      powershell -ExecutionPolicy Bypass -File "$HOME\Free-code\windows\install-windows.ps1"
   d. Open a new terminal or reload PATH, then verify:
      focuscode --version
      focuscode debug paths
   e. Alternative for Windows users who prefer a direct download: the complete
      FocusCode_CLI.zip is available on Google Drive at
      https://drive.google.com/file/d/1G22MVX7XQcwj2LHkNZ_XkHWLCOeh76JZ/view?usp=sharing
      Download and extract it, then run build\focuscode.exe.

4. If focuscode --version does not report v2.2.5, inspect the installer
   output and fix the error before finishing.

5. Report:
   - which platform/install path was used
   - the installed location
   - the focuscode --version output
   - any warnings or remaining steps.

Do not overwrite my existing OpenCode configuration in ~/.config/opencode,
and do not remove or modify a vanilla opencode installation.
```

---

## Shorter Linux / WSL prompt

```text
Install FocusCode natively on this Linux/WSL machine from
https://github.com/thotamurari/Free-code:

- Ensure git, curl, tar, and Bun are installed (install Bun via https://bun.sh/install if needed).
- Clone the repo to ~/Free-code if needed.
- Run ./install.sh from the repo root.
- Ensure ~/.local/bin is on PATH.
- Verify with `focuscode --version` (must show focuscode v2.2.5) and `focuscode debug paths`.
- Report the result and fix any errors. Keep my existing ~/.config/opencode and vanilla opencode untouched.
```

---

## Shorter Windows prompt

```text
Install FocusCode for Windows from https://github.com/thotamurari/Free-code:

- Direct download (complete ZIP):
  https://drive.google.com/file/d/1G22MVX7XQcwj2LHkNZ_XkHWLCOeh76JZ/view?usp=sharing
- Or clone the repo to %USERPROFILE%\Free-code and run:
  powershell -ExecutionPolicy Bypass -File "$HOME\Free-code\windows\install-windows.ps1"
- Open a new terminal / reload PATH and verify `focuscode --version` shows focuscode v2.2.5.
- Report the installed location and any errors. Keep my existing OpenCode config untouched.
```
