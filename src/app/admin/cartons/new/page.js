import CartonForm from '../CartonForm';

export default function NewCartonPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">New Carton</h1>
      <CartonForm mode="create" />
    </div>
  );
}
