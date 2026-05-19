'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { toast } from '@/components/Toaster';
import styles from '../auth.module.css';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    if (!form.email) { setErrors({ email: 'Email is required' }); return; }
    if (!form.password) { setErrors({ password: 'Password is required' }); return; }

    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}!`);
      router.push('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please try again.';
      toast.error(msg);
      if (msg.toLowerCase().includes('password')) setErrors({ password: msg });
      else setErrors({ email: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <Link href="/" className={styles.backLink}>← Sentriq</Link>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <span className={styles.cardKanji}>静</span>
          <h1 className={styles.cardTitle}>Welcome back</h1>
          <p className={styles.cardSub}>Continue your mindful practice</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className="field">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              className={`input ${errors.email ? 'error' : ''}`}
              placeholder="you@example.com"
              value={form.email}
              onChange={set('email')}
              autoComplete="email"
              autoFocus
            />
            {errors.email && <p className="error-msg">{errors.email}</p>}
          </div>

          <div className="field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              className={`input ${errors.password ? 'error' : ''}`}
              placeholder="Your password"
              value={form.password}
              onChange={set('password')}
              autoComplete="current-password"
            />
            {errors.password && <p className="error-msg">{errors.password}</p>}
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={loading} style={{ marginTop: '.5rem' }}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div className={styles.demoBox}>
          <p className={styles.demoTitle}>Demo accounts</p>
          <div className={styles.demoAccounts}>
            <button className={styles.demoBtn} onClick={() => setForm({ email: 'demo@sentriq.app', password: 'demo1234!' })}>
              <span className="badge badge-moss">User</span> demo@sentriq.app
            </button>
            <button className={styles.demoBtn} onClick={() => setForm({ email: 'admin@sentriq.app', password: 'admin1234!' })}>
              <span className="badge badge-terra">Admin</span> admin@sentriq.app
            </button>
          </div>
        </div>

        <hr className="divider" />
        <p className={styles.switchText}>
          New to Sentriq? <Link href="/auth/register" className={styles.switchLink}>Create an account</Link>
        </p>
      </div>
    </div>
  );
}
