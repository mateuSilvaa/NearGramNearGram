# NearGram - Scaffold Repository

Este repositório contém um scaffold inicial para o app **NearGram** (MVP).
Inclui:
- Backend Node.js (Express) minimal stub: autenticação, presign upload, sockets.
- Frontend mobile (React Native) stub App.
- PWA web stub (React).
- OpenAPI core (openapi.yaml).
- SQL schema (schema.sql).
- Arquivos Docker e instruções básicas.

Como usar (local):
1. Backend:
   - `cd backend`
   - `npm install`
   - Configure variáveis de ambiente (see .env.example)
   - `npm run dev`

2. Mobile:
   - `cd mobile`
   - `npm install`
   - Abrir no Expo / React Native

Observação: este scaffold é um ponto de partida — é necessário configurar infra (Postgres, Redis, S3, KMS) e completar implementações.

