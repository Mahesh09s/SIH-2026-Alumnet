import { events } from "@/app/lib/data";
import { users } from "@/app/lib/data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { format, parseISO } from "date-fns";
import { Calendar, ArrowRight, Rss } from "lucide-react";
import Link from "next/link";
import { getPosts } from './actions';

export default async function AlumniDashboardPage() {
  const upcomingEvents = events.filter(e => e.status === 'upcoming').slice(0, 3);
  const posts = await getPosts();
  const alumniUser = users.find(u => u.role === 'alumni')!;

  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold">Alumni Dashboard</h1>
        <p className="text-muted-foreground">Connect with peers and stay updated.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Rss className="text-primary" />
                        Recent Posts
                    </CardTitle>
                    <CardDescription>
                        See the latest updates from your fellow alumni.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {posts.slice(0, 3).map(post => (
                            <li key={post.id} className="flex items-start gap-4">
                                <div className="text-sm">
                                    <p className="font-medium">{post.author.name}</p>
                                    <p className="text-muted-foreground truncate">{post.content}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </CardContent>
                <CardFooter>
                    <Button asChild variant="outline">
                        <Link href="/alumni/posts">
                            View All Posts <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>

        <div className="space-y-6">
          <h2 className="font-headline text-2xl font-semibold flex items-center gap-2">
            <Calendar className="text-primary" />
            Upcoming Events
          </h2>
          <div className="space-y-4">
            {upcomingEvents.map(event => (
              <Card key={event.id} className="overflow-hidden group">
                 <Image 
                  src={event.imageUrl}
                  alt={event.title}
                  width={600}
                  height={400}
                  className="w-full h-32 object-cover"
                  data-ai-hint={event.imageHint}
                />
                <CardHeader>
                    <CardTitle className="text-base group-hover:text-primary transition-colors">{event.title}</CardTitle>
                    <CardDescription>{format(parseISO(event.date), "MMMM d, yyyy")}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                     <Button variant="outline" size="sm" className="w-full">
                        RSVP
                    </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
