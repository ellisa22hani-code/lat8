'use client';

import { usePathname } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';

// Wraps every /admin/* route. The login page is exempt from the shell
// (it renders its own chrome); every other admin page gets the sidebar
// + auth gate from AdminShell.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith('/admin/login')) {
    return <>{children}</>;
  }
  return <AdminShell>{children}</AdminShell>;
}
