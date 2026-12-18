#!/usr/bin/env bash
# FocusCode native Linux uninstaller.
# Removes the app bundle and launcher. User data/config are kept unless you
# remove them manually (see README.md).

set -euo pipefail

INSTALL_DIR="${FOCUSCODE_INSTALL_DIR:-$HOME/.local/share/FocusCode-native}"
BIN_DIR="${FOCUSCODE_BIN_DIR:-$HOME/.local/bin}"

if [ -z "$INSTALL_DIR" ] || [ "$INSTALL_DIR" = "/" ]; then
  echo "Refusing to remove unsafe install directory: '$INSTALL_DIR'" >&2
  exit 1
fi

if [ -d "$INSTALL_DIR" ]; then
  rm -rf "$INSTALL_DIR"
  echo "Removed bundle: $INSTALL_DIR"
fi

if [ -f "$BIN_DIR/focuscode" ]; then
  rm -f "$BIN_DIR/focuscode"
  echo "Removed launcher: $BIN_DIR/focuscode"
fi

echo
echo "User data and config were left untouched:"
echo "  ~/.local/share/focuscode"
echo "  ~/.local/state/focuscode"
echo "  ~/.cache/focuscode"
echo "  ~/.config/opencode"
