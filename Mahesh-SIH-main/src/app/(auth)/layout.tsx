import Link from "next/link";
import { University } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="mb-6 flex flex-col items-center">
        <Link href="/" aria-label="Back to homepage">
          <University className="h-12 w-12 text-primary" />
        </Link>
      </div>
      {children}
    </div>
  );
}
