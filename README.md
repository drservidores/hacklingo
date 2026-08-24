# HackLingo — Inglês para Pentesters · Rumo à certificação CEH

Plataforma completa de aprendizado de **inglês técnico para cibersegurança**, focada em
passar na certificação **CEH (312-50) da EC-Council** — com cobertura de **CPENT**,
**CompTIA Security+ (SY0-701)** e **Network+ (N10-009)**.

## Recursos

- **Tela de login** com registro/login (hash scrypt + sessão httpOnly).
- **Dashboard com acompanhamento evolutivo**: XP, níveis, streak diário, palavras
  aprendidas, precisão, gráficos de evolução (30 dias) e progresso por trilha.
- **Tutor IA ("Lumen")** especialista em Pentest/Cybersegurança:
  - Funciona **offline** com engine didática inteligente (tópicos, quiz, flashcards,
    correção de inglês, plano de estudos personalizado pelo seu progresso real).
  - Integra **qualquer LLM real** via `.env` (OpenAI, Anthropic, Groq, OpenRouter, Ollama local) — veja `.env.example`.
- **Trilhas & lições**: CEH (8 lições), CPENT (3), Security+ (2), Network+ (2) — vocabulário
  em contexto + quiz bilíngue por lição.
- **Flashcards com SRS** (repetição espaçada estilo Anki).
- **Simulado CEH cronometrado** com correção bilíngue e histórico de tentativas.

## Rodando na sua máquina

```bash
# 1. dependências
npm install

# 2. banco (PostgreSQL local) — crie o .env com:
#    DATABASE_URL=postgresql://postgres:postgres@localhost:5432/app_db
cp .env.example .env

# 3. crie as tabelas
npx drizzle-kit push

# 4. suba o app
npm run dev        # http://localhost:3000
```

O **seed é automático**: todo o conteúdo (trilhas, lições, flashcards e questões de
simulado) é inserido no banco no primeiro acesso — nenhum passo extra necessário.

## IA opcional (turbo)

Sem chave nenhuma, o tutor já responde tudo via engine interna. Para usar um modelo real
(deixando o sistema prompt de especialista CEH), adicione ao `.env`:

```bash
AI_API_KEY=sk-...                    # OpenAI / Groq / OpenRouter / Ollama
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
# ou
ANTHROPIC_API_KEY=sk-ant-...
```

## Deploy (Git + Vercel)

```bash
# 1. versionar
git init && git add -A && git commit -m "feat: HackLingo inicial"
git remote add origin https://github.com/SEU-USUARIO/hacklingo.git
git push -u origin main

# 2. banco em produção (Neon, Supabase ou Vercel Postgres) → copie a URL

# 3. criar tabelas no banco remoto (da sua máquina, uma única vez)
DATABASE_URL="postgres://..." npx drizzle-kit push

# 4. Vercel: Import Project → selecione o repo → configure as env vars:
#    DATABASE_URL, e opcionalmente AI_API_KEY/AI_BASE_URL/AI_MODEL ou ANTHROPIC_API_KEY
# 5. Deploy. O conteúdo (trilhas, lições, flashcards, questões) e o usuário
#    admin são semeados automaticamente no primeiro acesso.
```

Cookies de sessão funcionam em HTTP local e HTTPS (Vercel) automaticamente.
SSL do Postgres remoto também é automático (ajuste fino via `DATABASE_SSL`).

### HTTPS

- **Produção (Vercel/proxy):** todo tráfego `http` é redirecionado (308) para `https`
  automaticamente pelo middleware, com header HSTS nas respostas.
- **Local:** `http://localhost` segue funcionando. Para testar em HTTPS local:
  ```bash
  COOKIE_SECURE=true npx next dev --experimental-https
  ```
  (aceite o certificado autoassinado do navegador; os certs locais estão no `.gitignore`)

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS 4 · Drizzle ORM · PostgreSQL ·
Framer Motion · Recharts · Lucide
