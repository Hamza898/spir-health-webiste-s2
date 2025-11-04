# Stripe Payment Webhook Setup Guide

## Frontend Implementation (Complete)

The frontend is now set up to:
1. Create Stripe checkout sessions via API
2. Redirect users to Stripe Checkout
3. Handle success/cancel redirects

## Backend Implementation Required

### 1. Create Checkout Session Endpoint

**Endpoint:** `POST /api/web/payments/create-checkout-session`

**Request Body:**
```json
{
  "xpAmount": 1000,
  "userId": "user-id-here"
}
```

**Response:**
```json
{
  "sessionId": "cs_test_...",
  "url": "https://checkout.stripe.com/pay/..."
}
```

**Backend Implementation Example (Node.js/Express):**
```javascript
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

app.post('/api/web/payments/create-checkout-session', async (req, res) => {
  try {
    const { xpAmount, userId } = req.body;
    
    // Calculate price: 100 XP = $1.00
    const amountInCents = Math.round((xpAmount / 100) * 100); // Convert to cents
    
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${xpAmount} XP`,
              description: `Purchase ${xpAmount} Experience Points`,
            },
            unit_amount: amountInCents, // Amount in cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL}/dashboard?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/dashboard?canceled=true`,
      metadata: {
        userId: userId,
        xpAmount: xpAmount.toString(),
      },
      client_reference_id: userId,
    });

    res.json({
      sessionId: session.id,
      url: session.url,
    });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});
```

### 2. Stripe Webhook Endpoint

**Endpoint:** `POST /api/web/payments/webhook`

**Important:** This endpoint must:
- Accept raw request body (not parsed JSON)
- Verify Stripe signature
- Handle `checkout.session.completed` event
- Update user XP in database

**Backend Implementation Example (Node.js/Express):**
```javascript
const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const app = express();

// Stripe webhook endpoint - MUST use raw body
app.post(
  '/api/web/payments/webhook',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    const sig = req.headers['stripe-signature'];
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    let event;

    try {
      // Verify webhook signature
      event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    } catch (err) {
      console.error('Webhook signature verification failed:', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;

      // Get metadata from session
      const userId = session.metadata?.userId || session.client_reference_id;
      const xpAmount = parseInt(session.metadata?.xpAmount || '0');

      if (userId && xpAmount > 0) {
        try {
          // Update user XP in database
          await updateUserXP(userId, xpAmount);
          
          console.log(`✅ XP added: User ${userId} received ${xpAmount} XP`);
          
          // Optional: Send confirmation email
          // await sendXPConfirmationEmail(userId, xpAmount);
        } catch (error) {
          console.error('Error updating user XP:', error);
          // You might want to retry this or log for manual review
        }
      }
    }

    // Return a response to acknowledge receipt of the event
    res.json({ received: true });
  }
);
```

### 3. Environment Variables Required

**Backend (.env):**
```
STRIPE_SECRET_KEY=sk_test_...  # or sk_live_... for production
STRIPE_WEBHOOK_SECRET=whsec_...  # Get from Stripe Dashboard > Webhooks
FRONTEND_URL=http://localhost:8080  # or your production URL
```

### 4. Stripe Dashboard Configuration

1. **Get Webhook Secret:**
   - Go to Stripe Dashboard > Developers > Webhooks
   - Create endpoint: `https://your-backend.com/api/web/payments/webhook`
   - Select event: `checkout.session.completed`
   - Copy the "Signing secret" (starts with `whsec_`)

2. **Test Mode:**
   - Use test API keys: `sk_test_...` and `pk_test_...`
   - Use test card: `4242 4242 4242 4242`
   - Any future expiry date, any CVC

### 5. Security Considerations

- ✅ Always verify webhook signatures
- ✅ Use HTTPS in production
- ✅ Store Stripe keys securely (environment variables)
- ✅ Validate XP amount before updating database
- ✅ Implement idempotency (check if XP already added for this session)
- ✅ Log all webhook events for debugging

### 6. Database Update Function Example

```javascript
async function updateUserXP(userId, xpAmount) {
  // Example with SQL (adjust for your database)
  const result = await db.query(
    'UPDATE users SET xp = xp + $1 WHERE id = $2 RETURNING xp',
    [xpAmount, userId]
  );
  
  // Or with MongoDB
  // await User.findByIdAndUpdate(userId, { $inc: { xp: xpAmount } });
  
  return result;
}
```

### 7. Testing Webhook Locally

Use Stripe CLI:
```bash
stripe listen --forward-to localhost:3000/api/web/payments/webhook
```

This will give you a webhook secret starting with `whsec_` for local testing.

## Frontend URL Configuration

The success/cancel URLs are configured in the checkout session creation:
- Success: `/dashboard?success=true&session_id={CHECKOUT_SESSION_ID}`
- Cancel: `/dashboard?canceled=true`

Make sure your backend uses the correct `FRONTEND_URL` environment variable.

