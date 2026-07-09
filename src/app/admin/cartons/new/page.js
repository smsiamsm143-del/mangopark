import CartonForm from '../CartonForm';

export default function NewCartonPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">নতুন বক্স</h1>
      <CartonForm mode="create" />
    </div>
  );
}
