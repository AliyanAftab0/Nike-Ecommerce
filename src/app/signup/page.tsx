"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Container } from "@/components/ui/Container";
import { toast } from "react-hot-toast";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await signUp.email({
        email,
        password,
        name,
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Failed to create account");
      } else {
        toast.success("Account created successfully!");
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
              BECOME A NIKE MEMBER
            </h1>
            <p className="text-sm text-gray-500">
              Create your Nike Member profile and get first access to the very
              best of Nike products, inspiration and community.
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="text"
                placeholder="First and Last Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="h-12"
              />
            </div>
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
              <p className="text-[10px] text-gray-400 mt-1">
                Minimum 8 characters, including at least one uppercase letter
                and one number.
              </p>
            </div>

            <p className="text-xs text-gray-500 leading-normal">
              By creating an account, I agree to Nike's{" "}
              <span className="underline">Privacy Policy</span> and{" "}
              <span className="underline">Terms of Use</span>.
            </p>

            <Button
              type="submit"
              variant="ghost"
              className="w-full h-12 bg-black text-white"
              disabled={isLoading}
            >
              {isLoading ? "Joining..." : "Join Us"}
            </Button>
          </form>

          <div className="text-center">
            <p className="text-sm text-gray-500">
              Already a member?{" "}
              <Link
                href="/login"
                className="text-black font-bold underline underline-offset-4"
              >
                Sign In.
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
