import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

// This exports the GET and POST handlers that Better Auth needs
export const { POST, GET } = toNextJsHandler(auth);