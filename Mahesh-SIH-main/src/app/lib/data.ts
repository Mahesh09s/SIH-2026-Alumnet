import { User, Event, Announcement, Post, ResearchOpportunity } from "./types";
import { subDays, addDays, formatISO } from "date-fns";

const today = new Date();

export const users: User[] = [
  {
    id: "std-1",
    name: "Rajesh Kumar",
    email: "rajesh.k@mits.ac.in",
    avatarUrl: "https://picsum.photos/seed/user1/200/200",
    role: "student",
    graduationYear: 2025,
    department: "Computer Science",
    status: "approved",
  },
  {
    id: "fac-1",
    name: "Dr. Priya Sharma",
    email: "priya.s@mits.ac.in",
    avatarUrl: "https://picsum.photos/seed/user4/200/200",
    role: "faculty",
    department: "Electronics",
    status: "approved",
  },
  {
    id: "alu-1",
    name: "Sunita Williams",
    email: "sunita.w@example.com",
    avatarUrl: "https://picsum.photos/seed/user6/200/200",
    role: "alumni",
    graduationYear: 2015,
    department: "Mechanical",
    company: "Google",
    status: "approved",
  },
  {
    id: "adm-1",
    name: "Admin User",
    email: "admin@mits.ac.in",
    avatarUrl: "https://picsum.photos/seed/admin/200/200",
    role: "admin",
    status: "approved",
  },
  {
    id: "std-pending",
    name: "Awaiting Approval",
    email: "pending.student@mits.ac.in",
    avatarUrl: "https://picsum.photos/seed/pending/200/200",
    role: "student",
    status: "pending",
  },
];

export const events: Event[] = [
  {
    id: "evt-1",
    title: "Annual Tech Fest 'Momentum 2024'",
    date: formatISO(addDays(today, 30)),
    description: "Join us for the biggest tech fest of the year with coding competitions, robotics challenges, and more.",
    status: "upcoming",
    imageUrl: "https://picsum.photos/seed/event1/600/400",
    imageHint: "tech conference",
  },
  {
    id: "evt-2",
    title: "Alumni Homecoming 2024",
    date: formatISO(addDays(today, 60)),
    description: "Reconnect with old friends and faculty at the annual alumni meet.",
    status: "upcoming",
    imageUrl: "https://picsum.photos/seed/event2/600/400",
    imageHint: "university campus",
  },
  {
    id: "evt-3",
    title: "Guest Lecture on AI",
    date: formatISO(subDays(today, 15)),
    description: "An insightful session by an industry expert on the future of Artificial Intelligence.",
    status: "recent",
    imageUrl: "https://picsum.photos/seed/event3/600/400",
    imageHint: "lecture hall",
  },
  {
    id: "evt-4",
    title: "MITS Foundation Day",
    date: formatISO(subDays(today, 45)),
    description: "Celebrating years of excellence in education and innovation.",
    status: "recent",
    imageUrl: "https://picsum.photos/seed/event4/600/400",
    imageHint: "celebration fireworks",
  },
];

export const announcements: Announcement[] = [
  {
    id: "ann-1",
    title: "Library Timings Extended",
    content: "The central library will now be open until 10 PM during examination periods.",
    date: formatISO(subDays(today, 2)),
  },
  {
    id: "ann-2",
    title: "Scholarship Application Deadline",
    content: "The deadline for applying for merit-based scholarships has been extended to the 15th of next month.",
    date: formatISO(subDays(today, 5)),
  },
  {
    id: "ann-3",
    title: "Internship Fair Announcement",
    content: "Get ready for the annual internship fair. Top companies will be recruiting on campus. Check the portal for details.",
    date: formatISO(subDays(today, 10)),
  },
];

export const posts: Post[] = [
    {
        id: "post-1",
        author: { id: "alu-1", name: "Sunita Williams", avatarUrl: "https://picsum.photos/seed/user6/200/200" },
        content: "Excited to share that my team at Google launched a new AI-powered search feature today! It's been an incredible journey from my final year project at MITS to this. #MITSAlumni #Google #AI",
        tags: ["Career", "Technology", "AI"],
        createdAt: formatISO(subDays(today, 1)),
    },
    {
        id: "post-2",
        author: { id: "user-5", name: "Ravi Sharma", avatarUrl: "https://picsum.photos/seed/user5/200/200" },
        content: "Looking to hire a junior software engineer for my startup in Bangalore. MITS graduates are preferred. Feel free to DM me for details. #Hiring #Startup #Jobs",
        tags: ["Jobs", "Hiring", "Opportunity"],
        createdAt: formatISO(subDays(today, 3)),
    }
];

export const researchOpportunities: ResearchOpportunity[] = [
    {
        id: "res-1",
        title: "Research Assistant for IoT Project",
        faculty: { id: "fac-1", name: "Dr. Priya Sharma" },
        description: "Seeking a motivated student to assist in a research project on low-power IoT devices. Must have basic knowledge of embedded systems.",
        postedAt: formatISO(subDays(today, 7)),
    }
];
