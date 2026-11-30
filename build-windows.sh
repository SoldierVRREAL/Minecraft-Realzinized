#!/usr/bin/env bash
# Builds the Windows app into desktop/dist/:
#   Minecraft-realzanized-Setup-<version>.exe   an installer (needs NSIS's makensis: on Windows install NSIS from nsis.sourceforge.io,
#                                                on Linux "apt install nsis", on macOS "brew install makensis")
#   Minecraft-realzanized-<version>-win-x64.zip a portable copy: unzip anywhere and run "Minecraft realzanized.exe"
# Runs on Windows (Git Bash), macOS or Linux with Node.js 18 or newer and Python 3. No Wine needed.
set -e
cd "$(dirname "$0")"
python3 build.py >/dev/null 2>&1 || python build.py >/dev/null
VER=$(grep -oE "GAME_VER='[0-9.]+'" src/15q_news.js | grep -oE "[0-9.]+")
V3=$(echo "$VER" | awk -F. '{printf "%d.%d.%d", $1, $2, $3}')
rm -rf desktop/game desktop/dist && mkdir -p desktop/game
cp index.html pack.zip sounds.zip logo.png logo_battle.png battle_art.jpg desktop/game/
cd desktop
node -e "const f='package.json',j=require('./'+f);j.version='$V3';require('fs').writeFileSync(f,JSON.stringify(j,null,2)+'\n')"
[ -d node_modules ] || npm install
npx electron-builder --win --x64
if command -v makensis >/dev/null 2>&1; then
  (cd build && makensis -V2 -DVERSION="$V3" installer.nsi)
else
  echo "makensis not found: made the portable zip only (install NSIS to make the installer too)"
fi
rm -f dist/builder-debug.yml dist/builder-effective-config.yaml
echo "Done:"; ls -la dist | grep -E "\.exe|\.zip"
