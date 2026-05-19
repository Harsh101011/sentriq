'use client';
import { useState } from 'react';
import styles from './RitualModal.module.css';

const CATEGORIES = ['mindfulness','movement','breathwork','journaling','nature','rest','creativity','connection'];

export default function RitualModal({ ritual, onSave, onClose }) {
  const [form, setForm] = useState({
    title:       ritual?.title       || '',
    description: ritual?.description || '',
    duration:    ritual?.duration    || 10,
    category:    ritual?.category    || 'mindfulness',
    completed:   ritual?.completed   || false,
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors]   = useState({});

  const set = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked
              : e.target.type === 'number'   ? Number(e.target.value)
              : e.target.value;
    setForm((f) => ({ ...f, [k]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required.';
    if (form.duration < 1 || form.duration > 480) errs.duration = 'Duration must be 1–480 minutes.';
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      await onSave(form);
    } catch {
      // Error handled upstream
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className={styles.modalHeader}>
          <h3 id="modal-title" className={styles.modalTitle}>
            {ritual ? 'Edit Ritual' : 'New Ritual'}
          </h3>
          <button className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close modal">✕</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className="field">
            <label htmlFor="ritual-title">Title *</label>
            <input id="ritual-title" className={`input ${errors.title ? 'error' : ''}`}
              placeholder="e.g. Morning breathwork" value={form.title} onChange={set('title')} autoFocus />
            {errors.title && <p className="error-msg">{errors.title}</p>}
          </div>

          <div className="field">
            <label htmlFor="ritual-desc">Description</label>
            <textarea id="ritual-desc" className="input" rows={3}
              placeholder="Optional notes about this ritual…" value={form.description} onChange={set('description')}
              style={{ resize: 'vertical', minHeight: '80px' }} />
          </div>

          <div className={styles.row}>
            <div className="field" style={{ flex: 1 }}>
              <label htmlFor="ritual-duration">Duration (minutes)</label>
              <input id="ritual-duration" type="number" className={`input ${errors.duration ? 'error' : ''}`}
                min={1} max={480} value={form.duration} onChange={set('duration')} />
              {errors.duration && <p className="error-msg">{errors.duration}</p>}
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label htmlFor="ritual-category">Category</label>
              <select id="ritual-category" className="select" value={form.category} onChange={set('category')}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <label className={styles.checkLabel}>
            <input type="checkbox" checked={form.completed} onChange={set('completed')} />
            <span>Mark as completed</span>
          </label>

          <div className={styles.actions}>
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>Cancel</button>
            <button type="submit" className="btn btn-moss" disabled={loading} id="save-ritual-btn">
              {loading ? 'Saving…' : ritual ? 'Save changes' : 'Create ritual'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
