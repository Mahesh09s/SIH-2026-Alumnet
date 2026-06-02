"use client";

import React from 'react';
import { DashboardLayout } from '@/app/components/dashboard-layout';
import { users } from '@/app/lib/data';
import { NavItem, User } from '@/app/lib/types';
import { LayoutDashboard, Users, Calendar, Megaphone, BarChart } from 'lucide-react';

const adminNavItems: NavItem[] = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/manage-users', label: 'Manage Users', icon: Users },
  { href: '/admin/manage-events', label: 'Manage Events', icon: Calendar },
  { href: '/admin/manage-announcements', label: 'Announcements', icon: Megaphone },
  { href: '/admin/reports', label: 'Reports', icon: BarChart },
];

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const user = users.find(u => u.role === 'admin') as User;
  return (
    <DashboardLayout user={user} sidebarNavItems={adminNavItems}>
      {children}
    </DashboardLayout>
  );
}
