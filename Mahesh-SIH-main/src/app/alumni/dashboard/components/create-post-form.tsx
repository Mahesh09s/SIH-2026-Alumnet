"use client";

import { useForm, useFormState } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Loader2 } from "lucide-react";
import type { User } from "@/app/lib/types";
import { useRef } from "react";

const postSchema = z.object({
  content: z.string().min(10, "Post must be at least 10 characters long.").max(1000),
});

type PostFormValues = z.infer<typeof postSchema>;

interface CreatePostFormProps {
  user: User;
  createPostAction: (formData: FormData) => Promise<void>;
}

export default function CreatePostForm({ user, createPostAction }: CreatePostFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const form = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      content: "",
    },
  });

  const { isSubmitting } = useFormState({ control: form.control });

  const handleAction = async (formData: FormData) => {
    await createPostAction(formData);
    form.reset();
  };

  return (
    <Card>
      <CardHeader className="p-4">
        <div className="flex items-center gap-4">
          <Avatar>
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <p className="font-semibold">Create a new post</p>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <Form {...form}>
          <form
            ref={formRef}
            action={handleAction}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea
                      placeholder="Share an update, ask a question, or start a discussion..."
                      className="resize-none min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <input type="hidden" name="authorId" value={user.id} />
            <div className="flex justify-end">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isSubmitting ? "Posting..." : "Post"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
