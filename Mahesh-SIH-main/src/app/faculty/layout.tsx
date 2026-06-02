"use client";

import React from 'react';
import { DashboardLayout } from '@/app/components/dashboard-layout';
import { users } from '@/app/lib/data';
import { NavItem, User } from '@/app/lib/types';
import { LayoutDashboard, Beaker, Users, Calendar, UserCircle, MessageSquare } from 'lucide-react';

const facultyNavItems: NavItem[] = [
  { href: '/faculty/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/faculty/profile', label: 'Profile', icon: UserCircle },
  { href: '/faculty/messages', label: 'Messages', icon: MessageSquare },
  { href: '/faculty/research', label: 'Research', icon: Beaker },
  { href: '/faculty/students', label: 'Students', icon: Users },
  { href: '/faculty/events', label: 'Events', icon: Calendar },
];

export default function FacultyDashboardLayout({ children }: { children: React.ReactNode }) {
  const user = users.find(u => u.role === 'faculty') as User;
  return (
    <DashboardLayout user={user} sidebarNavItems={facultyNavItems}>
      {children}
    </DashboardLayout>
  );
}
