'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import api from '@/lib/api';
import { toast } from '@/components/Toaster';
import styles from './admin.module.css';

export default function AdminPage() {
  const { user, loading: authLoading, logout } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    if (!authLoading && !user) { router.push('/auth/login'); return; }
    if (!authLoading && user && user.role !== 'ADMIN') { toast.error('Admin access required.'); router.push('/dashboard'); }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      api.get('/users')
        .then(({ data }) => setUsers(data.data.users))
        .catch(() => toast.error('Failed to load users.'))
        .finally(() => setLoading(false));
    }
  }, [user]);

  const handleRoleChange = async (userId, newRole) => {
    setUpdatingId(userId);
    try {
      await api.patch(`/users/${userId}/role`, { role: newRole });
      setUsers((prev) => prev.map((u) => u.id === userId ? { ...u, role: newRole } : u));
      toast.success('Role updated.');
    } catch { toast.error('Could not update role.'); }
    finally { setUpdatingId(null); }
  };

  const handleLogout = async () => { await logout(); router.push('/'); };

  if (authLoading) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--cream)' }}><div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--terra-light)', animation: 'breathe 2s ease-in-out infinite' }} /></div>;
  if (!user || user.role !== 'ADMIN') return null;

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.sidebarLogo}>Sentriq</Link>
        <div className={styles.userCard}>
          <div className={styles.userAvatar}>{user.name?.[0]}</div>
          <div>
            <p className={styles.userName}>{user.name}</p>
            <span className="badge badge-admin">{user.role}</span>
          </div>
        </div>
        <nav className={styles.sidebarNav}>
          <Link href="/dashboard" className={styles.navItem}><span>🌿</span> My Rituals</Link>
          <Link href="/admin" className={`${styles.navItem} ${styles.active}`}><span>👥</span> Users</Link>
          <a href="http://localhost:3001/api/v1/docs" target="_blank" rel="noopener" className={styles.navItem}><span>📖</span> API Docs</a>
        </nav>
        <button className={`${styles.navItem} ${styles.logoutBtn}`} onClick={handleLogout}><span>↩</span> Sign out</button>
      </aside>

      <main className={styles.main}>
        <div className={styles.topbar}>
          <div>
            <h2 className={styles.pageTitle}>User Management</h2>
            <p className={styles.pageSub}>Admin panel — manage roles and view activity</p>
          </div>
          <div className="badge badge-admin" style={{ padding: '.4rem 1rem' }}>Admin View</div>
        </div>

        <div className={styles.summaryRow}>
          <div className={styles.summaryCard}>
            <p className={styles.summaryNum}>{users.length}</p>
            <p className={styles.summaryLabel}>Total users</p>
          </div>
          <div className={styles.summaryCard}>
            <p className={styles.summaryNum} style={{ color: 'var(--terra)' }}>{users.filter(u => u.role === 'ADMIN').length}</p>
            <p className={styles.summaryLabel}>Admins</p>
          </div>
          <div className={styles.summaryCard}>
            <p className={styles.summaryNum} style={{ color: 'var(--moss)' }}>{users.reduce((s, u) => s + (u._count?.rituals || 0), 0)}</p>
            <p className={styles.summaryLabel}>Total rituals</p>
          </div>
        </div>

        {loading ? (
          <div className={styles.tableWrap}>
            {[1,2,3,4].map(i => (
              <div key={i} className="skeleton" style={{ height: 56, borderRadius: 8, marginBottom: 8 }} />
            ))}
          </div>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Rituals</th>
                  <th>Joined</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className={u.id === user.id ? styles.selfRow : ''}>
                    <td>
                      <div className={styles.userCell}>
                        <div className={styles.tableAvatar}>{u.name?.[0]}</div>
                        <span className={styles.tableName}>{u.name}</span>
                        {u.id === user.id && <span className="badge badge-ink" style={{ fontSize: '.68rem' }}>you</span>}
                      </div>
                    </td>
                    <td className={styles.emailCell}>{u.email}</td>
                    <td>
                      <span className="badge badge-moss">{u._count?.rituals || 0} rituals</span>
                    </td>
                    <td className={styles.dateCell}>{new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                    <td>
                      <select
                        className={`select ${styles.roleSelect}`}
                        value={u.role}
                        disabled={updatingId === u.id || u.id === user.id}
                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      >
                        <option value="USER">USER</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
