import { getDeliverySettings, getPaymentAccounts } from '@/lib/settings';
import SettingsForm from './SettingsForm';

export default async function AdminSettingsPage() {
  const [delivery, accounts] = await Promise.all([getDeliverySettings(), getPaymentAccounts()]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Settings</h1>
      <SettingsForm delivery={delivery} accounts={accounts} />
    </div>
  );
}
