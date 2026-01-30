import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { Toaster } from 'react-hot-toast';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--tw-bg-opacity, 1)',
            color: 'var(--tw-text-opacity, 1)',
          },
          success: { iconTheme: { primary: '#4f46e5' } },
          error: { iconTheme: { primary: '#dc2626' } },
        }}
      />
    </div>
  );
}
