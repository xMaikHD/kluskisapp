# KluskisApp FINAL

Aplicación móvil de listas compartidas en tiempo real.

## Características

- Login/Register
- Listas privadas
- Compartir listas
- Comentarios por lista
- Tiempo real
- PWA Ready
- Diseño oscuro minimalista
- Mobile First
- Checks sincronizados
- Invitaciones
- Preparada para producción

## Stack

- Next.js 15
- Supabase
- TypeScript
- Vercel

---

# Instalación

```bash
npm install
npm run dev
```

---

# Variables de entorno

Crear `.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=TU_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=TU_KEY
```

---

# SQL

Ejecutar en Supabase SQL Editor:

```sql
create extension if not exists "pgcrypto";

create table profiles (
  id uuid primary key,
  username text,
  created_at timestamp default now()
);

create table lists (
  id uuid default gen_random_uuid() primary key,
  title text,
  owner_id uuid,
  created_at timestamp default now()
);

create table list_members (
  id uuid default gen_random_uuid() primary key,
  list_id uuid references lists(id) on delete cascade,
  user_id uuid
);

create table items (
  id uuid default gen_random_uuid() primary key,
  list_id uuid references lists(id) on delete cascade,
  text text,
  checked boolean default false,
  created_at timestamp default now()
);

create table comments (
  id uuid default gen_random_uuid() primary key,
  list_id uuid references lists(id) on delete cascade,
  username text,
  message text,
  created_at timestamp default now()
);
```

---

# Deploy

## 1

Subir a GitHub

## 2

Conectar en Vercel

https://vercel.com

## 3

Añadir variables entorno

## 4

Deploy automático