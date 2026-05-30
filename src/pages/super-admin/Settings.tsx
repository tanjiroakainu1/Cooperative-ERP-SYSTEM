import { FormEvent, useState } from 'react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { useData } from '@/context/DataContext';

export default function Settings() {
  const { getSetting, updateSettings } = useData();
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    updateSettings({
      cooperative_name: String(fd.get('cooperative_name')),
      currency: String(fd.get('currency')),
      interest_rate_default: String(fd.get('interest_rate_default')),
      min_share_capital: String(fd.get('min_share_capital')),
      min_savings: String(fd.get('min_savings')),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout role="super_admin" title="Cooperative Settings">
      {saved && <div className="mb-4 rounded-lg border-l-4 border-emerald-500 bg-emerald-50 p-3 text-sm text-emerald-700">Settings saved to localStorage.</div>}
      <PageCard title="Configure Cooperative">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="form-label">Cooperative Name</label>
              <input name="cooperative_name" className="form-input" defaultValue={getSetting('cooperative_name')} />
            </div>
            <div>
              <label className="form-label">Currency</label>
              <input name="currency" className="form-input" defaultValue={getSetting('currency', 'PHP')} />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="form-label">Default Interest Rate (%)</label>
              <input type="number" step="0.01" name="interest_rate_default" className="form-input" defaultValue={getSetting('interest_rate_default', '5')} />
            </div>
            <div>
              <label className="form-label">Minimum Share Capital</label>
              <input type="number" step="0.01" name="min_share_capital" className="form-input" defaultValue={getSetting('min_share_capital', '1000')} />
            </div>
          </div>
          <div>
            <label className="form-label">Minimum Savings</label>
            <input type="number" step="0.01" name="min_savings" className="form-input" defaultValue={getSetting('min_savings', '500')} />
          </div>
          <button type="submit" className="btn-primary">Save Settings</button>
        </form>
      </PageCard>
    </AppLayout>
  );
}
