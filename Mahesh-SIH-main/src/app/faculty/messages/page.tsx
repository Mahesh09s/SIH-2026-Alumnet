import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";

export default function MessagesPage() {
  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold">Messages</h1>
        <p className="text-muted-foreground">
          View your conversations and connect with others.
        </p>
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Inbox</CardTitle>
          <CardDescription>
            This feature is under construction.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center text-center text-muted-foreground h-64">
          <MessageSquare className="w-16 h-16 mb-4" />
          <p className="text-lg font-medium">Coming Soon!</p>
          <p>The messaging feature is currently being developed.</p>
        </CardContent>
      </Card>
    </div>
  );
}
