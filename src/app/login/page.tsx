"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Container } from "@/components/ui/Container";
import { toast } from "react-hot-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await signIn.email({
        email,
        password,
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Invalid credentials");
      } else {
        toast.success("Welcome back!");
        router.refresh();
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="py-20 min-h-[calc(100vh-80px)] flex flex-col items-center justify-center">
      <Container className="max-w-md">
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-black uppercase italic tracking-tighter mb-2">
              Enter your email to join us or sign in.
            </h1>
            <p className="text-sm text-gray-500">
              United States{" "}
              <span className="underline underline-offset-4 cursor-pointer">
                Change
              </span>
            </p>
          </div>

          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12"
              />
            </div>

            <p className="text-xs text-gray-500 leading-normal">
              By continuing, I agree to Nike's{" "}
              <span className="underline">Privacy Policy</span> and{" "}
              <span className="underline">Terms of Use</span>.
            </p>

            <Button
              type="submit"
              variant="nike"
              className="w-full h-12"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Continue"}
            </Button>
          </form>

          <div className="text-center">
            <p className="text-sm text-gray-500">
              Not a member?{" "}
              <Link
                href="/signup"
                className="bg-black text-white font-bold underline underline-offset-4"
              >
                Join Us.
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
