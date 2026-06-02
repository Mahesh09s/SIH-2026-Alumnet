import { events, researchOpportunities } from "@/app/lib/data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { format, parseISO } from "date-fns";
import { ArrowRight, Beaker, Calendar, PlusCircle } from "lucide-react";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function FacultyDashboardPage() {
  const upcomingEvents = events.filter(e => e.status === 'upcoming').slice(0, 4);

  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold">Faculty Dashboard</h1>
        <p className="text-muted-foreground">Manage your activities and stay updated.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <h2 className="font-headline text-2xl font-semibold flex items-center gap-2">
            <Calendar className="text-primary" />
            Upcoming Events
          </h2>
          <div className="space-y-4">
            {upcomingEvents.map(event => (
              <Card key={event.id}>
                <div className="flex items-center justify-between p-4">
                    <div className="space-y-1">
                        <CardTitle className="text-lg">{event.title}</CardTitle>
                        <CardDescription>{format(parseISO(event.date), "EEEE, MMMM d, yyyy 'at' h:mm a")}</CardDescription>
                    </div>
                    <Button variant="ghost" size="sm" asChild>
                        <Link href="#">Details</Link>
                    </Button>
                </div>
              </Card>
            ))}
          </div>
          <Button variant="outline" asChild>
            <Link href="/faculty/events">
              View All Events <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <h2 className="font-headline text-2xl font-semibold flex items-center gap-2">
            <Beaker className="text-primary" />
            Research Opportunities
          </h2>
          <Card>
            <CardHeader>
              <CardTitle>Post a New Opportunity</CardTitle>
              <CardDescription>Share your research projects with students.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Click the button below to open a form where you can add details about a new research opportunity for students to apply.</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full">
                <PlusCircle className="mr-2 h-4 w-4" />
                Post Research
              </Button>
            </CardFooter>
          </Card>

          <Separator />
          
          <h3 className="font-headline text-xl font-semibold">Your Current Postings</h3>
          <div className="space-y-3">
            {researchOpportunities.map(opp => (
                <Card key={opp.id}>
                    <CardHeader>
                        <CardTitle className="text-base">{opp.title}</CardTitle>
                        <CardDescription>Posted on {format(parseISO(opp.postedAt), "MMMM d, yyyy")}</CardDescription>
                    </CardHeader>
                </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
