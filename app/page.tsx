"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client"; // Import your client

export default function Home() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending) {
      if (session) {
        // User is logged in, skip the login page!
        router.push("/dashboard");
      } else {
        // No session found, send to login
        router.push("/login");
      }
    }
  }, [session, isPending, router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        {/* Your nice Spinner */}
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-zinc-200 border-t-black"></div>
        
        <h1 className="text-xl font-medium text-zinc-600">
          Initializing Intern Todo App...
        </h1>
        <p className="text-sm text-zinc-400">Verifying session and ABAC permissions</p>
      </div>
    </div>
  );
}