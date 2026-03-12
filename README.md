# BGBackend - Express + Supabase (TypeScript)

Conexion basica desde Node.js con Express hacia Supabase.

## 1) Requisitos
- Node.js 18+
- Proyecto y base de datos ya creados en Supabase

## 2) Variables de entorno
Copia `.env.example` como base y completa tus datos reales:

```env
PORT=3000
SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
SUPABASE_TEST_TABLE=profiles
```

Notas:
- `SUPABASE_ANON_KEY` es la clave publica anon.
- `SUPABASE_TEST_TABLE` es opcional (default: `profiles`).

## 3) Comandos
```bash
npm install
npm run dev
```

Build y ejecucion en produccion:
```bash
npm run build
npm start
```

## 4) Endpoints de prueba
- `GET /health`: valida que Express esta arriba.
- `GET /test-db`: ejecuta un `select` a la tabla configurada en `SUPABASE_TEST_TABLE`.

Ejemplos:
```bash
curl http://localhost:3000/health
curl http://localhost:3000/test-db
```

## 5) Si falla /test-db
- Verifica que la tabla exista.
- Revisa politicas RLS para permitir lectura con `anon`.
- Confirma `SUPABASE_URL` y `SUPABASE_ANON_KEY`.
