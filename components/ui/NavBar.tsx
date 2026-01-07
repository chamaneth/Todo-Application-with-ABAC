"use client";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Navbar() {
  const { data: session } = authClient.useSession();
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
  };

  return (
    <nav className="border-b bg-white p-4 flex justify-between items-center px-8">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold tracking-tight">TodoABAC</h1>
        {session && (
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            {(session.user as any).role}
          </Badge>
        )}
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-zinc-600">{session?.user.email}</span>
        <Button variant="ghost" size="sm" onClick={handleLogout}>Logout</Button>
      </div>
    </nav>
  );
}