export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  
  const { paymentId, action, txid } = req.body;
  const API_KEY = process.env.PI_API_KEY; // Ilagay mo sa Vercel Env Variables
  
  try {
    const url = action === 'complete' 
      ? `https://api.testnet.minepi.com/v2/payments/${paymentId}/complete`
      : `https://api.testnet.minepi.com/v2/payments/${paymentId}/approve`;
    
    const piRes = await fetch(url, {
      method: 'POST',
      headers: { 'Authorization': `Key ${API_KEY}`, 'Content-Type': 'application/json' },
      body: action === 'complete' ? JSON.stringify({ txid }) : undefined
    });
    const data = await piRes.json();
    return res.status(piRes.status).json(data);
  } catch (e) {
    return res.status(500).json({error: e.message});
  }
      }
