// netlify/functions/create-payment-intent.js
// Stripe serverless function — runs on Netlify Edge
// Requires environment variable: STRIPE_SECRET_KEY

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event) => {
    if (event.httpMethod === 'OPTIONS') {
        return { statusCode: 200, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' }, body: '' };
    }
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
    }
    let body;
    try { body = JSON.parse(event.body || '{}'); } catch { return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON' }) }; }
    const { amount, currency = 'usd', items = [] } = body;
    if (!amount || typeof amount !== 'number' || amount < 50) return { statusCode: 400, body: JSON.stringify({ error: 'Invalid amount' }) };
    try {
        const pi = await stripe.paymentIntents.create({ amount, currency, automatic_payment_methods: { enabled: true }, metadata: { items: JSON.stringify(items.map(i => ({ name: i.name, qty: i.qty||1 }))), source: 'pawmunity-web' } });
        return { statusCode: 200, headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }, body: JSON.stringify({ clientSecret: pi.client_secret }) };
    } catch (err) { return { statusCode: 500, body: JSON.stringify({ error: err.message }) }; }
};
