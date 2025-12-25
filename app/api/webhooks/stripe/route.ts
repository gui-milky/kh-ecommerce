import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { supabase } from '../../../../supabaseClient'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-11-17.clover',
})

export async function POST(req: Request) {
  const sig = req.headers.get('stripe-signature')!
  const body = await req.text()

  try {
    const event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    )

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as any

      const userId = session.metadata.userId
      const items = JSON.parse(session.metadata.items)
      const total = session.amount_total / 100

      await supabase.from('orders').insert([
        { user_id: userId, items, total }
      ])
    }

    return NextResponse.json({ received: true })
  } catch (err: any) {
    console.error('Webhook error:', err.message)
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 })
  }
}
