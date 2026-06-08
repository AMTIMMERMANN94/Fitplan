#!/bin/bash
# ── FitPlan Launcher ──────────────────────────────────────────
# Dobbeltklik på denne fil for at starte FitPlan i browseren.
# Luk terminalvinduet for at stoppe serveren.
# ─────────────────────────────────────────────────────────────

PORT=3456
DIR="$(cd "$(dirname "$0")" && pwd)"

# Stop eventuel eksisterende server på porten
lsof -ti:$PORT | xargs kill -9 2>/dev/null

# Skift til app-mappen
cd "$DIR"

# Start server i baggrunden
python3 -m http.server $PORT &
SERVER_PID=$!

# Vent på at serveren er klar
sleep 0.8

# Åbn i standard-browser
open "http://localhost:$PORT"

echo ""
echo "╔══════════════════════════════════════╗"
echo "║       🏋️  FitPlan kører!              ║"
echo "║                                      ║"
echo "║  Browser: http://localhost:$PORT       ║"
echo "║                                      ║"
echo "║  Luk DETTE vindue for at stoppe.     ║"
echo "╚══════════════════════════════════════╝"
echo ""

# Hold serveren kørende
wait $SERVER_PID
