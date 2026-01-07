// User Roles and Statuses
export type UserRole = "Admin" | "Manager" | "User";
export type TodoStatus = "draft" | "in_progress" | "completed";

// Update these interfaces to use the specific types above
interface User {
  id: string; // Better Auth uses strings for IDs
  role: string; 
}

interface Todo {
  userId: string;
  status: string; 
}

export const permissions = {
  canView: (user: User, todo: Todo) => {
    if (user.role === "Admin" || user.role === "Manager") return true;
    return todo.userId === user.id;
  },
  canDelete: (user: User, todo: Todo) => {
    if (user.role === "Admin") return true;
    if (user.role === "User") {
      return todo.userId === user.id && todo.status === "draft";
    }
    return false;
  },
  canUpdate: (user: User, todo: Todo) => {
    return user.role === "User" && todo.userId === user.id;
  },
  canCreate: (user: User) => {
    return user.role === "User";
  }
};