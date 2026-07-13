import Link from 'next/link';
import { getAllCartonSizes } from '@/lib/settings';
import { formatTaka } from '@/lib/format';
import DeleteCartonButton from './DeleteCartonButton';

export default async function AdminCartonsPage() {
  const cartons = await getAllCartonSizes();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Cartons</h1>
        <Link
          href="/admin/cartons/new"
          className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-full font-semibold text-sm"
        >
          + New Carton
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left text-gray-600">
            <tr>
              <th className="px-4 py-3">Capacity</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Active</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cartons.map((c) => (
              <tr key={c.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-800 font-medium">{c.capacityKg} kg</td>
                <td className="px-4 py-3 text-gray-800 font-semibold font-price">{formatTaka(c.priceCents)}</td>
                <td className="px-4 py-3">
                  {c.isActive ? (
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">Active</span>
                  ) : (
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-200 text-gray-700">Inactive</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Link href={`/admin/cartons/${c.id}/edit`} className="text-orange-600 hover:text-orange-800 text-sm font-semibold">
                      Edit
                    </Link>
                    <DeleteCartonButton cartonId={c.id} />
                  </div>
                </td>
              </tr>
            ))}
            {cartons.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-gray-500">No cartons yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
