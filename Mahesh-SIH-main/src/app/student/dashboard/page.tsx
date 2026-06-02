import { events, announcements } from "@/app/lib/data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { format, parseISO } from "date-fns";
import { ArrowRight, Bell, Calendar } from "lucide-react";
import Link from "next/link";

export default function StudentDashboardPage() {
  const upcomingEvents = events.filter(e => e.status === 'upcoming').slice(0, 2);
  const recentAnnouncements = announcements.slice(0, 3);

  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold">Student Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, here's what's new at MITS.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Upcoming Events */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="font-headline text-2xl font-semibold flex items-center gap-2">
            <Calendar className="text-primary" />
            Upcoming Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingEvents.map(event => (
              <Card key={event.id} className="overflow-hidden">
                <Image 
                  src={event.imageUrl}
                  alt={event.title}
                  width={600}
                  height={400}
                  className="w-full h-40 object-cover"
                  data-ai-hint={event.imageHint}
                />
                <CardHeader>
                  <CardTitle>{event.title}</CardTitle>
                  <CardDescription>
                    {format(parseISO(event.date), "MMMM d, yyyy")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-primary/10 text-primary hover:bg-primary/20">
                    Join Event
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
           <Button variant="outline" asChild>
            <Link href="/student/events">
              View All Events <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Sidebar: Recent Announcements */}
        <div className="space-y-6">
          <h2 className="font-headline text-2xl font-semibold flex items-center gap-2">
            <Bell className="text-primary" />
            Recent Announcements
          </h2>
          <Card>
            <CardContent className="p-0">
              <ul className="divide-y">
                {recentAnnouncements.map((ann, index) => (
                  <li key={ann.id} className="p-4 hover:bg-secondary/50 transition-colors">
                    <h3 className="font-semibold">{ann.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{ann.content}</p>
                    <p className="text-xs text-muted-foreground mt-2">{format(parseISO(ann.date), "MMMM d")}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
             <CardFooter className="p-4 border-t">
              <Button variant="ghost" className="w-full text-primary" asChild>
                <Link href="/student/announcements">
                  View All Announcements
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
