# Security Specification — MetaConcursos (Firestore Rules)

## 1. Data Invariants
1. Todo documento em `/users/{userId}`, `/subscriptions/{userId}` e `/progress/{userId}` pertence exclusivamente ao `userId` correspondente (`uid == userId`).
2. PII (`email`, `displayName`, `photoURL`) em `/users/{userId}` e `/subscriptions/{userId}` só pode ser lida pelo próprio dono ou pelo admin verificado (`brennoaugusto2012@gmail.com` com `email_verified == true`).
3. Um aluno **nunca** pode se autopromover para `role: 'ADMIN'`.
4. Um aluno **nunca** pode criar ou alterar uma assinatura como `'active'`, nem estender `trialEndsAt` ou `accessUntil` além do teste grátis inicial de 7 dias.
5. `createdAt` e `updatedAt` devem coincidir com `request.time` (carimbo do servidor).
6. Nenhuma listagem global (`allow list`) é permitida para alunos — apenas admin verificado pode listar assinaturas e perfis.

## 2. The "Dirty Dozen" Attack Payloads (All MUST Return PERMISSION_DENIED)
1. **Self-Admin on Create**: `POST /users/{uid}` com `{ role: 'ADMIN' }`.
2. **Role Escalation on Update**: `PATCH /users/{uid}` mudando `role` de `'ALUNO'` para `'ADMIN'`.
3. **Fake Active Subscription on Create**: `POST /subscriptions/{uid}` com `{ status: 'active', planId: 'anual' }`.
4. **365-Day Trial Abuse**: `POST /subscriptions/{uid}` com `trialEndsAt = now + 365 dias`.
5. **Client Trial Extension**: `PATCH /subscriptions/{uid}` pelo próprio aluno aumentando `accessUntil`.
6. **Cross-User Subscription Read**: Aluno A tentando ler `/subscriptions/{alunoB}`.
7. **Blanket User List Scraping**: Aluno comum executando `list` em `/users` ou `/subscriptions`.
8. **Shadow Field Injection**: `POST /users/{uid}` com campo extra `{ isVerified: true }`.
9. **Spoofed Admin Email (Unverified)**: Token com `email: 'brennoaugusto2012@gmail.com'` e `email_verified: false` tentando listar `/subscriptions`.
10. **ID Poisoning**: Gravar `/progress/{string_de_500_caracteres}` com caracteres inválidos.
11. **Backdated/Forged Timestamp**: `POST /users/{uid}` enviando `createdAt` falsificado no passado.
12. **Unbounded Array Bomb**: `PATCH /progress/{uid}` com `questoesFavoritas` contendo 10.000 itens.
