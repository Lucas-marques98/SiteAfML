// Vercel Serverless Function: api/products.js
// Handles GET (list active products / admin all products) and POST (upsert)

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

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;
  const apiSecret = process.env.API_SECRET;

  if (!supabaseUrl || !supabaseKey) {
    res.status(500).json({ error: 'Configuração do banco de dados (Supabase) ausente nas variáveis de ambiente.' });
    return;
  }

  // --- GET METHOD ---
  if (req.method === 'GET') {
    try {
      const secretHeader = req.headers['x-api-secret'];
      const isAdmin = secretHeader && secretHeader === apiSecret;

      // If admin, show all products (including active = false). Else, only active = true.
      let queryParams = '?order=created_at.desc';
      if (!isAdmin) {
        queryParams += '&active=eq.true';
      }

      const response = await fetch(`${supabaseUrl}/rest/v1/store_products${queryParams}`, {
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
      res.status(200).json(data);
    } catch (error) {
      console.error('GET /api/products error:', error);
      res.status(500).json({ error: error.message || 'Erro ao buscar produtos' });
    }
    return;
  }

  // --- POST METHOD (Upsert) ---
  if (req.method === 'POST') {
    try {
      const secretHeader = req.headers['x-api-secret'];
      
      if (!apiSecret || secretHeader !== apiSecret) {
        res.status(401).json({ error: 'Chave secreta de API inválida ou ausente (header X-API-Secret)' });
        return;
      }

      const body = req.body;
      if (!body || !body.id || !body.name || !body.price) {
        res.status(400).json({ error: 'Os campos obrigatórios (id, name, price) estão ausentes.' });
        return;
      }

      // Sanitize fields based on expected columns
      const allowedFields = [
        'id', 'name', 'brand', 'price', 'original_price', 'discount', 'image', 'images',
        'description', 'features', 'affiliate_link', 'badge', 'sold_count', 'rating',
        'gender', 'ml_item_id', 'reviews', 'active', 'in_stock', 'free_shipping',
        'is_best_seller', 'is_new', 'origin', 'stock_status', 'frete', 'source_url',
        'updated_at'
      ];

      const productToSave = {};
      for (const field of allowedFields) {
        if (body[field] !== undefined) {
          productToSave[field] = body[field];
        }
      }

      // Convert lists and numbers properly
      productToSave.price = Number(productToSave.price);
      if (productToSave.original_price !== undefined && productToSave.original_price !== null) {
        productToSave.original_price = Number(productToSave.original_price);
      }
      if (productToSave.discount !== undefined && productToSave.discount !== null) {
        productToSave.discount = Number(productToSave.discount);
      }
      if (productToSave.rating !== undefined && productToSave.rating !== null) {
        productToSave.rating = Number(productToSave.rating);
      }

      // Update updated_at timestamp
      productToSave.updated_at = new Date().toISOString();

      // Call Supabase Upsert
      const response = await fetch(`${supabaseUrl}/rest/v1/store_products?on_conflict=id`, {
        method: 'POST',
        headers: {
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates,return=representation'
        },
        body: JSON.stringify(productToSave)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Supabase error on upsert: ${errorText}`);
      }

      const data = await response.json();
      res.status(200).json({ message: 'Produto salvo com sucesso', data: data[0] || data });
    } catch (error) {
      console.error('POST /api/products error:', error);
      res.status(500).json({ error: error.message || 'Erro ao cadastrar/atualizar produto' });
    }
    return;
  }

  // Fallback for unsupported methods
  res.setHeader('Allow', ['GET', 'POST']);
  res.status(405).json({ error: `Método ${req.method} não suportado.` });
};
