"use server";

import { revalidatePath } from 'next/cache';
import { generateTags } from '@/ai/flows/alumni-post-tagging';
import { posts as initialPosts, users } from '@/app/lib/data';
import { Post } from '@/app/lib/types';
import { formatISO } from 'date-fns';

let posts: Post[] = [...initialPosts];

export async function getPosts(): Promise<Post[]> {
  // In a real app, this would fetch from a database
  return Promise.resolve(posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
}

export async function createPost(formData: FormData) {
  const content = formData.get('content') as string;
  const authorId = formData.get('authorId') as string;

  if (!content || !authorId) {
    throw new Error('Missing content or authorId');
  }
  
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Call the GenAI flow to generate tags
  const result = await generateTags({ postContent: content });
  const tags = result.tags || [];

  const author = users.find(u => u.id === authorId);
  if (!author) {
    throw new Error('Author not found');
  }

  const newPost: Post = {
    id: `post-${Date.now()}`,
    author: {
      id: author.id,
      name: author.name,
      avatarUrl: author.avatarUrl,
    },
    content,
    tags,
    createdAt: formatISO(new Date()),
  };

  // In a real app, this would save to a database
  posts.unshift(newPost);

  revalidatePath('/alumni/dashboard');
}
