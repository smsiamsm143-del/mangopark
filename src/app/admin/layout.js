import AdminNav from './AdminNav';
import { getOrderStatusCounts } from '@/lib/orders';

export const metadata = {
  title: 'Admin - Mango Park',
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }) {
  const statusCounts = await getOrderStatusCounts().catch(() => ({}));
  const pendingCount = statusCounts.pending || 0;

  return (
    <div className="min-h-screen bg-gray-50 print:bg-white">
      <AdminNav pendingOrderCount={pendingCount} />
      <main className="max-w-5xl mx-auto px-4 py-8 print:max-w-none print:p-0">{children}</main>
    </div>
  );
}
