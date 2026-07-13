import Link from 'next/link';
import { getAllProducts } from '@/lib/products';
import { formatTaka } from '@/lib/format';
import DeleteProductButton from './DeleteProductButton';

const CATEGORY_LABELS = { mango: 'Mango', pickle: 'Pickle', organic: 'Organic' };
const QUALITY_LABELS = { premium: 'Premium', standard: 'Standard', economy: 'Economy' };

export default async function AdminProductsPage() {
  const products = await getAllProducts();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Products</h1>
        <Link
          href="/admin/products/new"
          className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-full font-semibold text-sm"
        >
          + New Product
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-left text-gray-600">
              <tr>
                <th className="px-4 py-3">Image</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Quality</th>
                <th className="px-4 py-3">Active</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.imageUrl} alt={p.nameBn} className="w-12 h-12 rounded-lg object-cover" />
                  </td>
                  <td className="px-4 py-3 text-gray-800 font-medium">{p.nameBn}</td>
                  <td className="px-4 py-3 text-gray-800">{CATEGORY_LABELS[p.category] || p.category}</td>
                  <td className="px-4 py-3 text-gray-800 font-semibold font-price">{formatTaka(p.priceCents)}</td>
                  <td className="px-4 py-3 text-gray-800">{p.stockQty}</td>
                  <td className="px-4 py-3 text-gray-800">{QUALITY_LABELS[p.quality] || p.quality}</td>
                  <td className="px-4 py-3">
                    {p.isActive ? (
                      <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">Active</span>
                    ) : (
                      <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-200 text-gray-700">Inactive</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Link href={`/admin/products/${p.id}/edit`} className="text-orange-600 hover:text-orange-800 text-sm font-semibold">
                        Edit
                      </Link>
                      <DeleteProductButton productId={p.id} />
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-gray-500">No products yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
