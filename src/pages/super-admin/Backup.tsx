import { useRef, useState } from 'react';
import { Download, Upload, RotateCcw } from 'lucide-react';
import { AppLayout, PageCard, EmptyState } from '@/components/AppLayout';
import { useData } from '@/context/DataContext';
import { formatDateTime } from '@/lib/utils';

export default function Backup() {
  const { state, createBackup, importBackup, reset } = useData();
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'danger'>('success');
  const fileRef = useRef<HTMLInputElement>(null);

  const notify = (text: string, type: 'success' | 'danger' = 'success') => {
    setMessage(text);
    setMessageType(type);
  };

  const handleBackup = () => {
    const { filename, data } = createBackup();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    notify(`Backup created and saved: ${filename}`);
  };

  const handleRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importBackup(String(reader.result));
      notify(result.message, result.ok ? 'success' : 'danger');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (confirm('Reset all cooperative data to defaults? This cannot be undone.')) {
      reset();
      notify('System data reset to defaults.');
    }
  };

  return (
    <AppLayout role="super_admin" title="Backup & Restore">
      {message && (
        <div className={`mb-4 rounded-lg border-l-4 p-3 text-sm ${messageType === 'success' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-red-500 bg-red-50 text-red-700'}`}>
          {message}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <PageCard title="Create Backup">
          <p className="mb-4 text-slate-600">Export all cooperative data to localStorage and download JSON.</p>
          <button type="button" onClick={handleBackup} className="btn-primary">
            <Download className="h-4 w-4" /> Create Backup Now
          </button>
        </PageCard>
        <PageCard title="Restore Backup">
          <p className="mb-4 text-slate-600">Import a JSON backup file into localStorage.</p>
          <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleRestore} />
          <button type="button" onClick={() => fileRef.current?.click()} className="btn-outline">
            <Upload className="h-4 w-4" /> Restore from File
          </button>
        </PageCard>
        <PageCard title="Reset System">
          <p className="mb-4 text-slate-600">Reset all data to aligned demo seed (members, loans, transactions, budgets, etc.). Keeps you logged in.</p>
          <button type="button" onClick={handleReset} className="btn-danger">
            <RotateCcw className="h-4 w-4" /> Reset Data
          </button>
        </PageCard>
      </div>

      <PageCard title="Database Info">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <p><strong>Storage:</strong> localStorage ({state.users.length + state.members.length + state.transactions.length} records)</p>
          <p><strong>Users:</strong> {state.users.length}</p>
          <p><strong>Members:</strong> {state.members.length}</p>
          <p><strong>Transactions:</strong> {state.transactions.length}</p>
        </div>
      </PageCard>

      <PageCard title="Backup History (localStorage)">
        {state.backupHistory.length === 0 ? (
          <EmptyState message="No backups yet. Create your first backup above." />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>File</th><th>Size</th><th>Date</th></tr></thead>
              <tbody>
                {state.backupHistory.map((b) => (
                  <tr key={b.filename + b.date}>
                    <td>{b.filename}</td>
                    <td>{(b.size / 1024).toFixed(1)} KB</td>
                    <td>{formatDateTime(b.date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </PageCard>
    </AppLayout>
  );
}
