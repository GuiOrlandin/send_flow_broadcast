# Send Flow Broadcast

SaaS de broadcast com **React**, **TypeScript** e **Firebase** (Auth, Firestore e Functions): login/cadastro, CRUD de conexões, contatos e mensagens, com envio imediato (fake) e agendamento. Mensagens agendadas passam para **enviada** no horário via Cloud Function `processScheduledMessages` (`functions/src/scheduled/processScheduledMessages.ts`).

O projeto está no plano **Blaze** do Firebase, com a function publicada na nuvem.

---

## Teste rápido (recomendado para avaliar)

### Pré-requisitos

- Node.js 20+
- `web/.env` preenchido a partir de `web/.env.example` (credenciais do Console Firebase)

```bash
cd web && npm install
cd ../functions && npm install
cp web/.env.example web/.env
# Preencher VITE_FIREBASE_* no Console Firebase
```

### Rodar o app

Na raiz do projeto:

```bash
npm run dev
```

O Vite sobe o frontend apontando para o Firebase na **nuvem** (Auth + Firestore do projeto configurado em `.firebaserc`).

Com a function `processScheduledMessages` em deploy, mensagens **agendadas** viram **enviadas** automaticamente (Cloud Scheduler, a cada minuto). Login, conexões, contatos, envio imediato e agendamento funcionam sem emulador.

---

## Deploy (produção)

Regras, índices e a function agendada:

```bash
firebase deploy --only firestore:rules,firestore:indexes
firebase deploy --only functions:processScheduledMessages
```

Depois do deploy da function, não é necessário script local para processar agendamentos — o Scheduler da nuvem cuida disso.

---

## Scripts na raiz (referência)

| Script | O que faz |
|--------|-----------|
| `npm run dev` | Frontend na nuvem (fluxo principal de avaliação). |
| `npm run emulators` | Auth + Firestore locais. |
| `npm run emulators:full` | Auth, Firestore, Functions, Pub/Sub — **requer Java**. |
| `npm run dev:web:emulator` | Frontend nos emuladores. |
| `npm run process-scheduled` | Uma execução da lógica de mensagens vencidas (local). |
| `npm run process-scheduled:watch` | Repete a cada 60s (substituto do cron no emulador). |

---

## Teste local com emuladores (opcional)

Use este fluxo se quiser desenvolver **sem depender do Blaze** ou **sem gravar dados na nuvem** — foi o modo que usei antes de subir para produção. Só é preciso ativar o plano Blaze na hora de fazer deploy das Cloud Functions; até lá dá para validar tudo localmente.

### Por que existem scripts extras

| O que foi adicionado | Motivo |
|---------------------|--------|
| `web/.env.emulator` + `npm run dev:web:emulator` | Separar app na nuvem de app no emulador. |
| `web/src/shared/firebase/config.ts` | Conectar Auth e Firestore aos emuladores quando `VITE_USE_FIREBASE_EMULATORS=true`. |
| `functions/src/scripts/processScheduledOnce.ts` | Mesma query/update que `processScheduledMessages` (`scheduled` → `sent`). |
| `npm run process-scheduled` e `process-scheduled:watch` | No emulador, `onSchedule` **não dispara sozinho**; o `watch` simula o cron de 1 em 1 minuto. |
| `scripts/emulators-full.sh` | Sobe Functions e Pub/Sub com `JAVA_HOME` (Pub/Sub do Firebase é em Java). |
| Bloco `emulators` no `firebase.json` | Portas fixas para testes reproduzíveis. |

### Fluxo local em 3 terminais

**1. Emuladores** (na raiz):

```bash
npm run emulators
```

Sobe Authentication e Firestore (portas 9099 e 8080). UI: http://127.0.0.1:4000

**2. Frontend no emulador:**

```bash
npm run dev:web:emulator
```

Dados ficam só na máquina; não aparecem no Console Firebase da nuvem.

**3. Processar mensagens agendadas:**

```bash
# uma vez
npm run process-scheduled

# ou simular o cron (recomendado nos testes)
npm run process-scheduled:watch
```

Com `scheduledAt` no passado, o status muda para **Enviada** (lista atualiza via `onSnapshot` do Firestore).

### Opção: `emulators:full` (Functions + Pub/Sub)

Para ver Functions e Pub/Sub como “On” na UI do emulador:

```bash
npm run emulators:full
```

Requer Java (ex.: Arch Linux: `sudo pacman -S jre-openjdk`). Mesmo com Pub/Sub ligado, **ainda é preciso** `process-scheduled:watch` para o status mudar no horário — o Cloud Scheduler da nuvem não existe no emulador. O `emulators:full` serve para inspecionar a function na UI; o fluxo prático de teste costuma ser `emulators` + `process-scheduled:watch`.

### Se algo falhar no modo emulador

1. Usar `npm run dev:web:emulator` (não só `npm run dev`).
2. Subir emuladores **antes** de criar dados.
3. Horário da mensagem agendada **já passou**.
4. Terminal com `npm run process-scheduled:watch` aberto.
5. Conferir dados em http://127.0.0.1:4000/firestore, não no Console da nuvem.

---
