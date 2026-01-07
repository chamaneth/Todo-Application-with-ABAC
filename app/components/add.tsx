"use client";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AddTodo() {
  const [title, setTitle] = useState("");
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (newTodo: { title: string }) => {
      const res = await fetch("/api/todos", {
        method: "POST",
        body: JSON.stringify(newTodo),
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      setTitle(""); 
    },
  });

  return (
    <div className="flex gap-2 mb-6">
      <Input 
        placeholder="What's your task?" 
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Button onClick={() => mutation.mutate({ title })}>
        Add Task
      </Button>
    </div>
  );
}