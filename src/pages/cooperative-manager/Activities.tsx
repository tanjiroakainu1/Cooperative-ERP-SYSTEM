import { FormEvent, useState } from 'react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatDate } from '@/lib/utils';
import type { Activity, ActivityStatus } from '@/types';

const STATUS_OPTIONS: ActivityStatus[] = ['planned', 'ongoing', 'completed', 'cancelled'];

export default function Activities() {
  const { state, createActivity, updateActivity, deleteActivity, getUser } = useData();
  const user = useSessionUser();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<Activity | null>(null);

  const resetForm = () => {
    setEditing(null);
    setError('');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    setError('');
    const fd = new FormData(e.currentTarget);
    const payload = {
      title: String(fd.get('title')),
      description: String(fd.get('description')),
      activityDate: String(fd.get('activityDate')),
      status: String(fd.get('status')) as ActivityStatus,
    };

    if (editing) {
      const ok = updateActivity(editing.id, payload, user.id);
      if (ok) {
        setMessage(`Activity "${payload.title}" updated.`);
        resetForm();
        e.currentTarget.reset();
      } else {
        setError('Failed to update activity.');
      }
      return;
    }

    createActivity(payload.title, payload.description, payload.activityDate, user.id, payload.status);
    setMessage(`Activity "${payload.title}" created.`);
    e.currentTarget.reset();
  };

  const handleDelete = (activity: Activity) => {
    if (!user) return;
    if (!confirm(`Delete activity "${activity.title}"? This cannot be undone.`)) return;
    setError('');
    const ok = deleteActivity(activity.id, user.id);
    if (ok) {
      setMessage(`Activity "${activity.title}" deleted.`);
      if (editing?.id === activity.id) resetForm();
    } else {
      setError('Failed to delete activity.');
    }
  };

  const startEdit = (activity: Activity) => {
    setEditing(activity);
    setMessage('');
    setError('');
  };

  return (
    <AppLayout role="cooperative_manager" title="Cooperative Activities">
      {message && <div className="mb-4 rounded-lg border-l-4 border-emerald-500 bg-emerald-50 p-3 text-sm text-emerald-700">{message}</div>}
      {error && <div className="mb-4 rounded-lg border-l-4 border-red-500 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <PageCard
        title={editing ? `Edit Activity — ${editing.title}` : 'Schedule Activity'}
        action={
          editing ? (
            <button type="button" onClick={resetForm} className="btn-outline btn-sm">
              Cancel Edit
            </button>
          ) : undefined
        }
      >
        <form key={editing?.id ?? 'create'} onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="form-label">Title</label><input name="title" className="form-input" defaultValue={editing?.title ?? ''} required /></div>
            <div><label className="form-label">Date</label><input type="date" name="activityDate" className="form-input" defaultValue={editing?.activityDate ?? ''} required /></div>
          </div>
          <div><label className="form-label">Description</label><textarea name="description" className="form-input" rows={2} defaultValue={editing?.description ?? ''} /></div>
          <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
            <div>
              <label className="form-label">Status</label>
              <select name="status" className="form-input" defaultValue={editing?.status ?? 'planned'} required>
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>{status.replace('_', ' ')}</option>
                ))}
              </select>
            </div>
            <div>
              <button type="submit" className="btn-primary">{editing ? 'Save Changes' : 'Create Activity'}</button>
            </div>
          </div>
        </form>
      </PageCard>

      <PageCard title="All Activities">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Title</th><th>Date</th><th>Created By</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {state.activities.length === 0 ? (
                <tr><td colSpan={5} className="py-8 text-center text-slate-400">No activities scheduled yet.</td></tr>
              ) : (
                state.activities.map((a) => (
                  <tr key={a.id}>
                    <td><strong>{a.title}</strong><br /><small className="text-slate-500">{a.description}</small></td>
                    <td>{formatDate(a.activityDate)}</td>
                    <td>{a.createdBy ? getUser(a.createdBy)?.fullName : '—'}</td>
                    <td><StatusBadge status={a.status} /></td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        <button type="button" onClick={() => startEdit(a)} className="btn-outline btn-sm">
                          Edit
                        </button>
                        <button type="button" onClick={() => handleDelete(a)} className="btn-danger btn-sm">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </PageCard>
    </AppLayout>
  );
}
