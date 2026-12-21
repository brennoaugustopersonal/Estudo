# Security Specification — MetaConcursos (Firestore Rules)

## 1. Data Invariants
1. Todo documento em `/users/{userId}`, `/subscriptions/{userId}` e `/progress/{userId}` pertence exclusivamente ao `userId` correspondente (`uid == userId`).
2. PII (`email`, `displayName`, `photoURL`) em `/users/{userId}` e `/subscriptions/{userId}` só pode ser lida pelo próprio dono ou pelo admin exclusivo verificado (`brennoaugusto2012@gmail.com` com `email_verified == true`).
3. Não existe coleção alternativa `/admins` — o privilégio administrativo deriva exclusivamente do e-mail principal verificado no app, no servidor e nas regras do Firestore.
4. Um aluno **nunca** pode se autopromover para `role: 'ADMIN'`.
5. Um aluno **nunca** pode criar ou alterar uma assinatura como `'active'`, nem estender `trialEndsAt` ou `accessUntil` além do teste grátis inicial de 7 dias.
6. `createdAt` e `updatedAt` devem coincidir com `request.time` (carimbo do servidor).
7. Nenhuma listagem global (`allow list`) é permitida para alunos — apenas admin verificado pode listar assinaturas, perfis e logs de auditoria.
8. Documentos em `/admin_audit_logs/{logId}` são **imutáveis**: apenas o admin verificado pode ler e criar; `update` e `delete` são sempre bloqueados (`false`).

## 2. The "Dirty Dozen" Attack Payloads (All MUST Return PERMISSION_DENIED)
1. **Self-Admin on Create**: `POST /users/{uid}` com `{ role: 'ADMIN' }`.
2. **Role Escalation on Update**: `PATCH /users/{uid}` mudando `role` de `'ALUNO'` para `'ADMIN'`.
3. **Fake Active Subscription on Create**: `POST /subscriptions/{uid}` com `{ status: 'active', planId: 'anual' }`.
4. **365-Day Trial Abuse**: `POST /subscriptions/{uid}` com `trialEndsAt = now + 365 dias`.
5. **Client Trial Extension**: `PATCH /subscriptions/{uid}` pelo próprio aluno aumentando `accessUntil`.
6. **Cross-User Subscription Read**: Aluno A tentando ler `/subscriptions/{alunoB}`.
7. **Blanket User List Scraping**: Aluno comum executando `list` em `/users`, `/subscriptions` ou `/admin_audit_logs`.
8. **Shadow Field Injection**: `POST /users/{uid}` com campo extra `{ isVerified: true }`.
9. **Spoofed Admin Email (Unverified)**: Token com `email: 'brennoaugusto2012@gmail.com'` e `email_verified: false` tentando listar `/subscriptions` ou acessar `/admin`.
10. **ID Poisoning**: Gravar `/progress/{string_de_500_caracteres}` com caracteres inválidos.
11. **Backdated/Forged Timestamp**: `POST /users/{uid}` enviando `createdAt` falsificado no passado.
12. **Audit Log Tampering / Fallback Collection**: Tentar criar documento em `/admins/{uid}` ou executar `PATCH`/`DELETE` em `/admin_audit_logs/{logId}`.

## Publicação e verificação das regras

- `firebase.json` aponta as regras para o banco nomeado `ai-studio-plataformaconcur-a67474c1-1696-4f27-9ae6-cac483b1a07c` (não para o `(default)`).
- Publicar manualmente: `npm run deploy:rules` (conta com papel Firebase Rules Admin).
- Publicação automática: o workflow `Publicar regras do Firestore` roda em push no `main` que altere `firestore.rules` ou `firebase.json`, desde que o secret `FIREBASE_RULES_DEPLOY_SERVICE_ACCOUNT_JSON` exista no repositório.
- Verificação: com o emulador do Firestore no ar (`firebase emulators:start --only firestore`), `npm run test:rules` roda 33 casos de isolamento aluno × admin, limites do progresso e imutabilidade da auditoria.
