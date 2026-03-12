import { Router } from 'express';
import { supabase } from './supabase';

export const router = Router();

const testTable = process.env.SUPABASE_TEST_TABLE || 'CL_cliente';

router.get('/statusServidor', (_req, res) => {
  return res.status(200).json({ status: 'primera prueba de API get' });
});

router.get('/getCliente', async (_req, res) => {
  const { data, error } = await supabase
    .from(testTable)
    .select('*')
    .limit(5);

  if (error) {
    return res.status(500).json({
      status: 'error',
      message: 'No hay conexion en la base de datosSupabase.',
      details: error.message,
      hint: `Verify table '${testTable}' exists and RLS policies allow anon read access.`,
    });
  }

  return res.status(200).json({
    status: 'ok',
    message: 'Supabase connection working.',
    table: testTable,
    data,
  });
});
