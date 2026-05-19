import './globals.css';
import { AuthProvider } from '@/lib/auth';
import { Toaster } from '@/components/Toaster';

export const metadata = {
  title: 'Sentriq — Mindful Productivity Platform',
  description: 'A digital wellness platform that helps you create calmer, more intentional daily rituals. Sentriq brings clarity, balance, and purpose to your everyday life.',
  keywords: 'mindfulness, productivity, wellness, rituals, daily habits, intentional living',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
