# ABAC Todo Application (Intern Take-Home Test)

A full-stack Todo application built with the Next.js App Router, featuring a custom **Attribute-Based Access Control (ABAC)** system.

## 🌟 Features
- **Full CRUD:** Create, View, Update, and Delete todos.
- **ABAC Engine:** Permissions are calculated based on both **User Role** and **Resource Status**.
- **Secure Auth:** Implemented using Better Auth with server-side database hooks.
- **Responsive UI:** Built with shadcn/ui and Tailwind CSS.

## 🔐 Role-Based Permissions (ABAC)

| Role      | View Permissions | Create | Update | Delete Permissions |
|-----------|------------------|--------|--------|-------------------|
| **User** | Own Todos Only   | Yes    | Yes    | Only if status is `draft` |
| **Manager**| All Todos       | No     | No     | No                |
| **Admin** | All Todos       | No     | No     | Any Todo (Any status) |

### How ABAC is enforced:
1. **Server-Side Hooks:** In `lib/auth.ts`, roles are assigned during account creation based on email patterns.
2. **API Middleware:** Permissions are checked at the request level in `app/api/todos/[id]/route.ts`, ensuring a User cannot delete a `completed` todo even if they own it.

## 🛠️ Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Auth:** Better Auth
- **Database:** Prisma (PostgreSQL)
- **Styling:** shadcn/ui & Tailwind CSS
- **Querying:** TanStack Query (React Query)

## 🚀 Getting Started

1. **Clone & Install:**
   ```bash
   git clone <your-repo-url>
   cd todo-app
   npm install
