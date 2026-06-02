import { users } from "@/app/lib/data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { format, parseISO } from "date-fns";
import { ThumbsUp, MessageSquare } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import CreatePostForm from "../dashboard/components/create-post-form";
import { getPosts, createPost } from '../dashboard/actions';

export default async function AlumniPostsPage() {
  const posts = await getPosts();
  const alumniUser = users.find(u => u.role === 'alumni')!;

  return (
    <div className="container mx-auto max-w-3xl">
      <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold">Alumni Posts</h1>
        <p className="text-muted-foreground">Share updates, ask questions, and connect with peers.</p>
      </div>

      <div className="space-y-6">
        <CreatePostForm user={alumniUser} createPostAction={createPost} />
        <div className="space-y-6">
          {posts.map(post => (
            <Card key={post.id}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
                    <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-base">{post.author.name}</CardTitle>
                    <CardDescription>{format(parseISO(post.createdAt), "MMMM d, yyyy 'at' h:mm a")}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap">{post.content}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map(tag => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </CardContent>
              <div className="border-t p-2 flex justify-around">
                  <Button variant="ghost" className="text-muted-foreground w-full">
                      <ThumbsUp className="mr-2 h-4 w-4" /> Like
                  </Button>
                  <Button variant="ghost" className="text-muted-foreground w-full">
                      <MessageSquare className="mr-2 h-4 w-4" /> Comment
                  </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
