import { notFound } from 'next/navigation';
import { getProductById } from '@/lib/products';
import ProductForm from '../../ProductForm';

export default async function EditProductPage({ params }) {
  const { id } = await params;
  const product = await getProductById(Number(id));
  if (!product) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">পণ্য সম্পাদনা করুন</h1>
      <ProductForm mode="edit" product={product} />
    </div>
  );
}
