# Simula o cron "every 1 minutes" no ambiente local (emulador não dispara sozinho).
set -euo pipefail

interval="${1:-60}"

echo "Processando mensagens agendadas a cada ${interval}s (Ctrl+C para parar)."
echo "Requer emuladores rodando (Firestore em 127.0.0.1:8080)."

while true; do
  npm run process-scheduled --silent 2>&1 || true
  sleep "$interval"
done
