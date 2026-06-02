import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, User, GraduationCap, Briefcase, UserCog, University } from 'lucide-react';
import { ThemeToggle } from '@/app/components/theme-toggle';

const roles = [
  {
    name: 'Student',
    description: 'Access course materials, events, and connect with peers.',
    href: '/login-student',
    icon: User,
  },
  {
    name: 'Faculty',
    description: 'Manage courses, post research, and engage with students.',
    href: '/login-faculty',
    icon: GraduationCap,
  },
  {
    name: 'Alumni',
    description: 'Network with graduates, share opportunities, and stay connected.',
    href: '/login-alumni',
    icon: Briefcase,
  },
  {
    name: 'Admin',
    description: 'Manage users, events, and announcements across the platform.',
    href: '/login-admin',
    icon: UserCog,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4 sm:p-6 md:p-8">
       <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <header className="mb-8 text-center">
        <div className="flex justify-center items-center gap-4 mb-4">
          <University className="h-16 w-16 text-primary" />
        </div>
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold text-primary">
          Welcome to MITS Deemed to be University
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
          Your unified portal for everything at Madanapalle Institute of Technology & Science.
        </p>
      </header>

      <main className="w-full max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roles.map((role) => (
            <Card key={role.name} className="hover:shadow-lg hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-4 mb-2">
                  <role.icon className="h-8 w-8 text-primary" />
                  <CardTitle className="font-headline text-2xl">{role.name}</CardTitle>
                </div>
                <CardDescription className="text-base">{role.description}</CardDescription>
              </CardHeader>
              <div className="p-6 pt-0">
                <Button asChild className="w-full">
                  <Link href={role.href}>
                    Login as {role.name} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </main>

      <footer className="mt-12 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} MITS Deemed to be University. All rights reserved.</p>
      </footer>
    </div>
  );
}
