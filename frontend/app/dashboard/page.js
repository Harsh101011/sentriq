'use client';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import api from '@/lib/api';
import { toast } from '@/components/Toaster';
import RitualModal from '@/components/RitualModal';
import styles from './dashboard.module.css';

const CATEGORY_ICONS = {
  mindfulness: '🧘', movement: '🏃', breathwork: '💨',
  journaling: '✍️', nature: '🌿', rest: '😴', creativity: '🎨', connection: '🤝',
};
const CATEGORY_COLORS = {
  mindfulness: 'badge-moss', movement: 'badge-mist', breathwork: 'badge-terra',
  journaling: 'badge-ink',  nature: 'badge-moss', rest: 'badge-mist',
  creativity: 'badge-terra', connection: 'badge-ink',
};

function RitualCard({ ritual, onEdit, onDelete, onToggle }) {
  const [deleting, setDeleting] = useState(false);
  const [toggling, setToggling] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Delete "${ritual.title}"?`)) return;
    setDeleting(true);
    await onDelete(ritual.id);
    setDeleting(false);
  };

  const handleToggle = async () => {
    setToggling(true);
    await onToggle(ritual.id, !ritual.completed);
    setToggling(false);
  };

  return (
    <div className={`${styles.ritualCard} ${ritual.completed ? styles.completed : ''}`}>
      <div className={styles.cardTop}>
        <button className={`${styles.checkbox} ${ritual.completed ? styles.checked : ''}`} onClick={handleToggle} disabled={toggling} title="Toggle complete">
          {ritual.completed && <span>✓</span>}
        </button>
        <div className={styles.cardMeta}>
          <span className={`badge ${CATEGORY_COLORS[ritual.category]}`}>
            {CATEGORY_ICONS[ritual.category]} {ritual.category}
          </span>
          <span className={styles.duration}>⏱ {ritual.duration} min</span>
        </div>
      </div>
      <h4 className={`${styles.ritualTitle} ${ritual.completed ? styles.strikethrough : ''}`}>
        {ritual.title}
      </h4>
      {ritual.description && <p className={styles.ritualDesc}>{ritual.description}</p>}
      <div className={styles.cardActions}>
        <button className="btn btn-ghost btn-sm" onClick={() => onEdit(ritual)}>Edit</button>
        <button className="btn btn-danger btn-sm" onClick={handleDelete} disabled={deleting}>
          {deleting ? '…' : 'Delete'}
        </button>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className={styles.ritualCard}>
      <div className="skeleton" style={{ height: '1rem', width: '60%', marginBottom: '.75rem' }} />
      <div className="skeleton" style={{ height: '1.4rem', width: '80%', marginBottom: '.5rem' }} />
      <div className="skeleton" style={{ height: '.9rem', width: '95%' }} />
    </div>
  );
}

export default function DashboardPage() {
  const { user, loading: authLoading, logout } = useAuth();
  const router = useRouter();

  const [rituals, setRituals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ category: '', completed: '' });
  const [modalOpen, setModalOpen] = useState(false);
  const [editRitual, setEditRitual] = useState(null);
  const [stats, setStats] = useState({ total: 0, done: 0 });

  // Auth guard
  useEffect(() => {
    if (!authLoading && !user) router.push('/auth/login');
  }, [user, authLoading, router]);

  const fetchRituals = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter.category) params.category = filter.category;
      if (filter.completed !== '') params.completed = filter.completed;
      const { data } = await api.get('/rituals', { params });
      const list = data.data.rituals;
      setRituals(list);
      setStats({ total: data.data.total, done: list.filter((r) => r.completed).length });
    } catch (err) {
      toast.error('Failed to load rituals.');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { if (user) fetchRituals(); }, [user, fetchRituals]);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/rituals/${id}`);
      toast.success('Ritual removed.');
      fetchRituals();
    } catch { toast.error('Could not delete ritual.'); }
  };

  const handleToggle = async (id, completed) => {
    try {
      await api.put(`/rituals/${id}`, { completed });
      setRituals((prev) => prev.map((r) => (r.id === id ? { ...r, completed } : r)));
      setStats((s) => ({ ...s, done: s.done + (completed ? 1 : -1) }));
    } catch { toast.error('Could not update ritual.'); }
  };

  const handleModalSave = async (data) => {
    try {
      if (editRitual) {
        await api.put(`/rituals/${editRitual.id}`, data);
        toast.success('Ritual updated.');
      } else {
        await api.post('/rituals', data);
        toast.success('Ritual created!');
      }
      setModalOpen(false);
      setEditRitual(null);
      fetchRituals();
    } catch (err) {
      const msg = err.response?.data?.message || 'Could not save ritual.';
      toast.error(msg);
      throw err;
    }
  };

  const openCreate = () => { setEditRitual(null); setModalOpen(true); };
  const openEdit = (r)  => { setEditRitual(r); setModalOpen(true); };

  const handleLogout = async () => {
    await logout();
    toast.info('You have been signed out.');
    router.push('/');
  };

  if (authLoading) return <div className={styles.loadingScreen}><div className={styles.loadingDot} /></div>;
  if (!user) return null;

  const completionPct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarTop}>
          <Link href="/" className={styles.sidebarLogo}>Sentriq</Link>
          <div className={styles.userCard}>
            <div className={styles.userAvatar}>{user.name?.[0]}</div>
            <div>
              <p className={styles.userName}>{user.name}</p>
              <span className={`badge ${user.role === 'ADMIN' ? 'badge-admin' : 'badge-moss'}`}>{user.role}</span>
            </div>
          </div>
        </div>

        <nav className={styles.sidebarNav}>
          <Link href="/dashboard" className={`${styles.navItem} ${styles.active}`}>
            <span>🌿</span> My Rituals
          </Link>
          {user.role === 'ADMIN' && (
            <Link href="/admin" className={styles.navItem}>
              <span>👥</span> Users
            </Link>
          )}
          <a href="http://localhost:3001/api/v1/docs" target="_blank" rel="noopener" className={styles.navItem}>
            <span>📖</span> API Docs
          </a>
        </nav>

        <button className={`${styles.navItem} ${styles.logoutBtn}`} onClick={handleLogout}>
          <span>↩</span> Sign out
        </button>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        <div className={styles.topbar}>
          <div>
            <h2 className={styles.pageTitle}>My Rituals</h2>
            <p className={styles.pageSub}>Track your mindful daily practice</p>
          </div>
          <button className="btn btn-moss" onClick={openCreate} id="create-ritual-btn">
            + New ritual
          </button>
        </div>

        {/* Stats */}
        <div className={styles.statsRow}>
          <div className={styles.statCard}>
            <p className={styles.statNum}>{stats.total}</p>
            <p className={styles.statLabel}>Total rituals</p>
          </div>
          <div className={styles.statCard}>
            <p className={styles.statNum} style={{ color: 'var(--moss)' }}>{stats.done}</p>
            <p className={styles.statLabel}>Completed today</p>
          </div>
          <div className={styles.statCard}>
            <p className={styles.statNum} style={{ color: 'var(--terra)' }}>{completionPct}%</p>
            <p className={styles.statLabel}>Completion rate</p>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: `${completionPct}%` }} />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className={styles.filters}>
          <select className="select" style={{ maxWidth: 200 }} value={filter.category}
            onChange={(e) => setFilter((f) => ({ ...f, category: e.target.value }))}>
            <option value="">All categories</option>
            {['mindfulness','movement','breathwork','journaling','nature','rest','creativity','connection']
              .map((c) => <option key={c} value={c}>{CATEGORY_ICONS[c]} {c}</option>)}
          </select>
          <select className="select" style={{ maxWidth: 180 }} value={filter.completed}
            onChange={(e) => setFilter((f) => ({ ...f, completed: e.target.value }))}>
            <option value="">All status</option>
            <option value="true">Completed ✓</option>
            <option value="false">Pending ○</option>
          </select>
        </div>

        {/* Rituals grid */}
        <div className={styles.ritualsGrid}>
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : rituals.length === 0
            ? (
              <div className={styles.emptyState}>
                <span className={styles.emptyIcon}>🌸</span>
                <h3>No rituals yet</h3>
                <p>Begin with one small, intentional practice.</p>
                <button className="btn btn-moss mt-2" onClick={openCreate}>Create your first ritual</button>
              </div>
            )
            : rituals.map((r) => (
              <RitualCard key={r.id} ritual={r} onEdit={openEdit} onDelete={handleDelete} onToggle={handleToggle} />
            ))
          }
        </div>
      </main>

      {modalOpen && (
        <RitualModal
          ritual={editRitual}
          onSave={handleModalSave}
          onClose={() => { setModalOpen(false); setEditRitual(null); }}
        />
      )}
    </div>
  );
}
