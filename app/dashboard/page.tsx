"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authClient } from "@/lib/auth-client";
import { permissions } from "@/lib/permission";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  const queryClient = useQueryClient();
  const { data: session, isPending } = authClient.useSession();
  
  const { data: todos, isLoading } = useQuery({
    queryKey: ["todos"],
    queryFn: async () => {
      const res = await fetch("/api/todos");
      return res.json();
    },
    enabled: !!session,
  });

  if (isPending || isLoading) return <div className="p-10 text-center">Loading...</div>;
  if (!session) return <div className="p-10 text-center">Access Denied. Please Login.</div>;

const user = session.user as any;
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Todo Dashboard</h1>
          <p className="text-muted-foreground">Logged in as {user.name} ({user.role})</p>
        </div>
        {permissions.canCreate(user) && (
          <Button size="lg">Add New Task</Button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {todos?.map((todo: any) => (
          <Card key={todo.id} className="relative">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <Badge variant={todo.status === "completed" ? "default" : "secondary"}>
                  {todo.status}
                </Badge>
              </div>
              <CardTitle className="text-xl mt-2">{todo.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-500 mb-4">{todo.description}</p>
              
              <div className="flex gap-2 justify-end border-t pt-4">
                {permissions.canUpdate(user, todo) && (
                  <Button variant="outline" size="sm">Edit</Button>
                )}
                {permissions.canDelete(user, todo) && (
                  <Button variant="destructive" size="sm">Delete</Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}