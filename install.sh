#!/usr/bin/env bash
# FocusCode native Linux installer
#
# Installs the bundled FocusCode application and creates the `focuscode`
# launcher. The installed bundle's baked-in absolute paths are rewritten to
# the chosen install directory, so the repo can be cloned anywhere.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SOURCE_DIR="$SCRIPT_DIR/bundle"
INSTALL_DIR="${FOCUSCODE_INSTALL_DIR:-$HOME/.local/share/FocusCode-native}"
BIN_DIR="${FOCUSCODE_BIN_DIR:-$HOME/.local/bin}"
BAKED_PATH="/mnt/d/FocusCode-native"

if [ ! -d "$SOURCE_DIR" ]; then
  echo "Error: bundle directory not found at $SOURCE_DIR" >&2
  exit 1
fi

# --- Locate or install Bun -------------------------------------------------
if command -v bun >/dev/null 2>&1; then
  BUN_BIN="$(command -v bun)"
elif [ -x "$HOME/.bun/bin/bun" ]; then
  BUN_BIN="$HOME/.bun/bin/bun"
else
  echo "Bun was not found. Installing Bun..."
  curl -fsSL https://bun.sh/install | bash
  BUN_BIN="$HOME/.bun/bin/bun"
fi

if [ ! -x "$BUN_BIN" ]; then
  echo "Error: Bun executable not found at $BUN_BIN" >&2
  exit 1
fi
echo "Using Bun: $BUN_BIN ($("$BUN_BIN" --version))"

# --- Copy files ------------------------------------------------------------
echo "Installing FocusCode to: $INSTALL_DIR"
mkdir -p "$INSTALL_DIR" "$BIN_DIR"
cp -a "$SOURCE_DIR/." "$INSTALL_DIR/"

# --- Rewrite baked absolute bundle path ------------------------------------
ESCAPED_INSTALL_DIR="$(printf '%s' "$INSTALL_DIR" | sed 's/[\\&|]/\\&/g')"
while IFS= read -r -d '' file; do
  sed -i "s|$BAKED_PATH|$ESCAPED_INSTALL_DIR|g" "$file"
done < <(find "$INSTALL_DIR" -type f \( -name '*.js' -o -name 'focuscode' \) -print0)

chmod 755 "$INSTALL_DIR/focuscode"
if [ -f "$INSTALL_DIR/assets/libfff_c.so" ]; then
  chmod 755 "$INSTALL_DIR/assets/libfff_c.so"
fi

# --- Create launcher -------------------------------------------------------
cat > "$BIN_DIR/focuscode" <<EOF
#!/bin/sh
# FocusCode native Linux launcher.
# App bundle: $INSTALL_DIR
# Runtime data is isolated from vanilla opencode; config is shared via ~/.config/opencode.
export XDG_DATA_HOME="\${XDG_DATA_HOME:-\$HOME/.local/share/focuscode}"
export XDG_STATE_HOME="\${XDG_STATE_HOME:-\$HOME/.local/state/focuscode}"
export XDG_CACHE_HOME="\${XDG_CACHE_HOME:-\$HOME/.cache/focuscode}"
exec "$BUN_BIN" "$INSTALL_DIR/focuscode" "\$@"
EOF
chmod 755 "$BIN_DIR/focuscode"

echo
echo "FocusCode installed successfully."
echo "  Bundle:   $INSTALL_DIR"
echo "  Launcher: $BIN_DIR/focuscode"
echo

if ! printf '%s' ":$PATH:" | grep -q ":$BIN_DIR:"; then
  echo "NOTE: $BIN_DIR is not currently in your PATH. Add it with:"
  echo "  echo 'export PATH=\"\$HOME/.local/bin:\$PATH\"' >> ~/.bashrc"
  echo "  source ~/.bashrc"
  echo
fi

echo "Verify with:  focuscode --version"
echo "Start with:   focuscode"
