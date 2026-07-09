import { Resend } from 'resend';
import { formatTaka } from './format.js';

export async function sendNewOrderEmail(order, orderItems) {
  const { RESEND_API_KEY, NOTIFY_EMAIL_TO } = process.env;

  if (!RESEND_API_KEY || !NOTIFY_EMAIL_TO) {
    console.warn(
      `[notifications] Skipping order email for ${order.orderNumber} — RESEND_API_KEY/NOTIFY_EMAIL_TO not set.`
    );
    return;
  }

  try {
    const resend = new Resend(RESEND_API_KEY);
    const itemLines = orderItems
      .map((i) => `- ${i.productNameSnapshot} x${i.quantity} = ${formatTaka(i.lineTotalCents)}`)
      .join('\n');

    await resend.emails.send({
      from: 'MangoPark Orders <orders@mangoparkbd.com>',
      to: NOTIFY_EMAIL_TO,
      subject: `নতুন অর্ডার: ${order.orderNumber}`,
      text:
        `নতুন অর্ডার এসেছে!\n\n` +
        `অর্ডার নম্বর: ${order.orderNumber}\n` +
        `নাম: ${order.customerName}\n` +
        `ফোন: ${order.customerPhone}\n` +
        `ঠিকানা: ${order.customerAddress}${order.district ? ', ' + order.district : ''}\n` +
        `পেমেন্ট: ${order.paymentMethod}${order.transactionId ? ' (Txn: ' + order.transactionId + ')' : ''}\n\n` +
        `পণ্য:\n${itemLines}\n\n` +
        `মোট: ${formatTaka(order.totalCents)}`,
    });
  } catch (err) {
    console.error(`[notifications] Failed to send order email for ${order.orderNumber}:`, err);
  }
}
