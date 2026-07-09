import { notFound } from 'next/navigation';
import { getCartonSizeById } from '@/lib/settings';
import CartonForm from '../../CartonForm';

export default async function EditCartonPage({ params }) {
  const { id } = await params;
  const carton = await getCartonSizeById(Number(id));
  if (!carton) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">বক্স সম্পাদনা করুন</h1>
      <CartonForm mode="edit" carton={carton} />
    </div>
  );
}
