"use client";

import React from 'react';
import { DashboardLayout } from '@/app/components/dashboard-layout';
import { users } from '@/app/lib/data';
import { NavItem, User } from '@/app/lib/types';
import { LayoutDashboard, Newspaper, Users, Calendar, Megaphone, UserCircle, MessageSquare } from 'lucide-react';

const alumniNavItems: NavItem[] = [
  { href: '/alumni/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/alumni/profile', label: 'Profile', icon: UserCircle },
  { href: '/alumni/posts', label: 'Posts', icon: Newspaper },
  { href: '/alumni/messages', label: 'Messages', icon: MessageSquare },
  { href: '/alumni/directory', label: 'Directory', icon: Users },
  { href: '/alumni/events', label: 'Events', icon: Calendar },
  { href: '/alumni/announcements', label: 'Announcements', icon: Megaphone },
];

export default function AlumniDashboardLayout({ children }: { children: React.ReactNode }) {
  const user = users.find(u => u.role === 'alumni') as User;
  return (
    <DashboardLayout user={user} sidebarNavItems={alumniNavItems}>
      {children}
    </DashboardLayout>
  );
}
