export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if(req.method === 'OPTIONS') return res.status(200).end();
  const { paymentId, action, txid } = req.body;
  const PI_API_KEY = process.env.PI_API_KEY;
  try {
    if(action === 'approve'){
      const r = await fetch(`https://api.minepi.com/v2/payments/${paymentId}/approve`, {
        method:'POST',
        headers:{'Authorization':`Key ${PI_API_KEY}`}
      });
      return res.status(200).json(await r.json());
    }
    if(action === 'complete'){
      const r = await fetch(`https://api.minepi.com/v2/payments/${paymentId}/complete`, {
        method:'POST',
        headers:{'Authorization':`Key ${PI_API_KEY}`,'Content-Type':'application/json'},
        body: JSON.stringify({txid})
      });
      return res.status(200).json(await r.json());
    }
    return res.status(400).json({error:'bad action'});
  } catch(e){ return res.status(500).json({error:e.message}); }
}
  
