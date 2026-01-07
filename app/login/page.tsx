"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client"; 
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    
    const router = useRouter();

    const isFormInvalid = !email || !password;

    const handleSignIn = async () => {
        setLoading(true);
        setErrorMsg(""); 
        
        const { data, error } = await authClient.signIn.email({
            email,
            password,
            callbackURL: "/dashboard",
        });

        if (error) {
            setErrorMsg(error.message || "Invalid email or password");
        } else {
            router.push("/dashboard");
        }
        setLoading(false);
    };

    return (
        <div className="flex justify-center items-center min-h-screen">
            <Card className="w-[400px]">
                <CardHeader>
                    <CardTitle>Sign In</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Email</label>
                        <Input 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            placeholder="email@example.com" 
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Password</label>
                        <Input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            placeholder="••••••••" 
                        />
                    </div>
                    {errorMsg && <p className="text-sm text-red-500">{errorMsg}</p>}
                </CardContent>
                <CardFooter className="flex flex-col gap-2">
                    <Button 
                        className="w-full" 
                        onClick={handleSignIn} 
                        disabled={isFormInvalid || loading}
                    >
                        {loading ? "Signing in..." : "Login"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}