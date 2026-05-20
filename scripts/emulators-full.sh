set -euo pipefail

if [[ -z "${JAVA_HOME:-}" ]]; then
  if [[ -d /usr/lib/jvm/default ]]; then
    export JAVA_HOME=/usr/lib/jvm/default
  elif command -v java >/dev/null 2>&1; then
    java_bin="$(readlink -f "$(command -v java)")"
    export JAVA_HOME="$(dirname "$(dirname "$java_bin")")"
  else
    echo "Erro: Java não encontrado. Instale com: sudo pacman -S jre-openjdk"
    exit 1
  fi
fi

export PATH="$JAVA_HOME/bin:$PATH"

exec firebase emulators:start --only auth,firestore,functions,pubsub "$@"
