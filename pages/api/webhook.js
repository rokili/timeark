export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end('Method Not Allowed');
  }

  try {
    // 验证 webhook 签名（在实际应用中需要实现）
    // const signature = req.headers['stripe-signature'];
    // const event = stripe.webhooks.constructEvent(req.body, signature, process.env.STRIPE_WEBHOOK_SECRET);

    // 处理不同类型的事件
    switch (req.body.type) {
      case 'payment_intent.succeeded':
        // 处理支付成功事件
        await handlePaymentSuccess(req.body.data.object);
        break;
      case 'payment_intent.payment_failed':
        // 处理支付失败事件
        await handlePaymentFailed(req.body.data.object);
        break;
      default:
        console.log(`Unhandled event type: ${req.body.type}`);
    }

    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(400).send(`Webhook Error: ${error.message}`);
  }
}

/**
 * 处理支付成功事件
 * @param {Object} paymentIntent - 支付意图对象
 */
async function handlePaymentSuccess(paymentIntent) {
  console.log('Payment succeeded:', paymentIntent);
  // 在实际应用中，这里需要更新数据库中的相册状态
  // 例如：将相册状态从 'pending_payment' 更新为 'paid'
}

/**
 * 处理支付失败事件
 * @param {Object} paymentIntent - 支付意图对象
 */
async function handlePaymentFailed(paymentIntent) {
  console.log('Payment failed:', paymentIntent);
  // 在实际应用中，这里可以记录失败的支付或通知用户
}