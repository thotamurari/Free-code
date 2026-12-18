#!/bin/sh
# Launch the Windows FocusCode executable from WSL/Linux.
#
# By default this expects the Windows files at /mnt/d/FocusCode.
# Override with either a Linux path or a Windows path, for example:
#   FOCUSCODE_WIN_DIR=/mnt/c/Users/you/FocusCode ./focuscode-wsl.sh
#   FOCUSCODE_WIN_DIR='C:\Users\you\FocusCode' ./focuscode-wsl.sh

WIN_DIR="${FOCUSCODE_WIN_DIR:-/mnt/d/FocusCode}"

case "$WIN_DIR" in
  [A-Za-z]:\\*)
    WIN_DIR_WIN="$WIN_DIR"
    if command -v wslpath >/dev/null 2>&1; then
      WIN_DIR="$(wslpath -u "$WIN_DIR_WIN")"
    fi
    ;;
  *)
    if ! command -v wslpath >/dev/null 2>&1; then
      echo "wslpath not found; set FOCUSCODE_WIN_DIR to a Windows path like D:\\FocusCode" >&2
      exit 1
    fi
    WIN_DIR_WIN="$(wslpath -w "$WIN_DIR")"
    ;;
esac

WIN_DIR_WIN="${WIN_DIR_WIN%\\}"
export SHELL="${WIN_DIR_WIN}\\wslsh.exe"

case ":$WSLENV:" in
  *:SHELL:*|*:SHELL/*:*) ;;
  *) export WSLENV="${WSLENV:+$WSLENV:}SHELL" ;;
esac

exec "$WIN_DIR/focuscode.exe" "$@"
