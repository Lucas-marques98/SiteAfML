// Vercel Serverless Function: api/products/[id].js
// Handles GET (single), PATCH (partial edit), and DELETE for a specific product ID

module.exports = async (req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, X-API-Secret'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const { id } = req.query;
  if (!id) {
    res.status(400).json({ error: 'ID do produto é obrigatório' });
    return;
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;
  const apiSecret = process.env.API_SECRET;

  if (!supabaseUrl || !supabaseKey) {
    res.status(500).json({ error: 'Configuração do banco de dados (Supabase) ausente.' });
    return;
  }

  // --- GET METHOD ---
  if (req.method === 'GET') {
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/store_products?id=eq.${id}&select=*`, {
        headers: {
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Supabase error: ${errorText}`);
      }

      const data = await response.json();
      if (!data || data.length === 0) {
        res.status(404).json({ error: 'Produto não encontrado' });
        return;
      }

      res.status(200).json(data[0]);
    } catch (error) {
      console.error(`GET /api/products/${id} error:`, error);
      res.status(500).json({ error: error.message || 'Erro ao buscar detalhes do produto' });
    }
    return;
  }

  // --- PATCH METHOD (Partial Update) ---
  if (req.method === 'PATCH') {
    try {
      const secretHeader = req.headers['x-api-secret'];
      if (!apiSecret || secretHeader !== apiSecret) {
        res.status(401).json({ error: 'Chave secreta de API inválida ou ausente (header X-API-Secret)' });
        return;
      }

      const body = req.body;
      if (!body) {
        res.status(400).json({ error: 'Corpo da requisição vazio' });
        return;
      }

      // Sanitize fields based on expected columns
      const allowedFields = [
        'name', 'brand', 'price', 'original_price', 'discount', 'image', 'images',
        'description', 'features', 'affiliate_link', 'badge', 'sold_count', 'rating',
        'gender', 'ml_item_id', 'reviews', 'active', 'in_stock', 'free_shipping',
        'is_best_seller', 'is_new', 'origin', 'stock_status', 'frete', 'source_url',
        'updated_at'
      ];

      const productUpdates = {};
      for (const field of allowedFields) {
        if (body[field] !== undefined) {
          productUpdates[field] = body[field];
        }
      }

      // Convert lists and numbers properly
      if (productUpdates.price !== undefined) productUpdates.price = Number(productUpdates.price);
      if (productUpdates.original_price !== undefined && productUpdates.original_price !== null) {
        productUpdates.original_price = Number(productUpdates.original_price);
      }
      if (productUpdates.discount !== undefined && productUpdates.discount !== null) {
        productUpdates.discount = Number(productUpdates.discount);
      }
      if (productUpdates.rating !== undefined && productUpdates.rating !== null) {
        productUpdates.rating = Number(productUpdates.rating);
      }

      // Update updated_at timestamp
      productUpdates.updated_at = new Date().toISOString();

      const response = await fetch(`${supabaseUrl}/rest/v1/store_products?id=eq.${id}`, {
        method: 'PATCH',
        headers: {
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=representation'
        },
        body: JSON.stringify(productUpdates)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Supabase error on PATCH: ${errorText}`);
      }

      const data = await response.json();
      res.status(200).json({ message: 'Produto atualizado com sucesso', data: data[0] || data });
    } catch (error) {
      console.error(`PATCH /api/products/${id} error:`, error);
      res.status(500).json({ error: error.message || 'Erro ao atualizar produto' });
    }
    return;
  }

  // --- DELETE METHOD ---
  if (req.method === 'DELETE') {
    try {
      const secretHeader = req.headers['x-api-secret'];
      if (!apiSecret || secretHeader !== apiSecret) {
        res.status(401).json({ error: 'Chave secreta de API inválida ou ausente (header X-API-Secret)' });
        return;
      }

      const response = await fetch(`${supabaseUrl}/rest/v1/store_products?id=eq.${id}`, {
        method: 'DELETE',
        headers: {
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Supabase error on DELETE: ${errorText}`);
      }

      res.status(200).json({ message: 'Produto excluído com sucesso' });
    } catch (error) {
      console.error(`DELETE /api/products/${id} error:`, error);
      res.status(500).json({ error: error.message || 'Erro ao excluir produto' });
    }
    return;
  }

  // Fallback for unsupported methods
  res.setHeader('Allow', ['GET', 'PATCH', 'DELETE']);
  res.status(405).json({ error: `Método ${req.method} não suportado.` });
};
