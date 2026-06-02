"use client";

import React from 'react';
import { DashboardLayout } from '@/app/components/dashboard-layout';
import { users } from '@/app/lib/data';
import { NavItem, User } from '@/app/lib/types';
import { LayoutDashboard, Users, Calendar, Megaphone, UserCircle, MessageSquare } from 'lucide-react';

const studentNavItems: NavItem[] = [
  { href: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/student/profile', label: 'Profile', icon: UserCircle },
  { href: '/student/messages', label: 'Messages', icon: MessageSquare },
  { href: '/student/alumni-directory', label: 'Alumni Directory', icon: Users },
  { href: '/student/events', label: 'Events', icon: Calendar },
  { href: '/student/announcements', label: 'Announcements', icon: Megaphone },
];

export default function StudentDashboardLayout({ children }: { children: React.ReactNode }) {
  const user = users.find(u => u.role === 'student') as User;
  return (
    <DashboardLayout user={user} sidebarNavItems={studentNavItems}>
      {children}
    </DashboardLayout>
  );
}
