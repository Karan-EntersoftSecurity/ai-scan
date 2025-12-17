"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Mail, Lock, LogIn, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Dummy login validation - Role-based access
    let userRole = "";
    let redirectPath = "";

    if (
      email === "superadmin@superadmin.com" &&
      password === "Superadmin@1234"
    ) {
      userRole = "superadmin";
      redirectPath = "/dashboard/superadmin";
    } else if (email === "client@client.com" && password === "Client@1234") {
      userRole = "client";
      redirectPath = "/dashboard/client";
    } else if (email === "tester@tester.com" && password === "Tester@1234") {
      userRole = "tester";
      redirectPath = "/dashboard/tester";
    } else if (
      email === "developer@developer.com" &&
      password === "Developer@1234"
    ) {
      userRole = "developer";
      redirectPath = "/dashboard/developer";
    } else {
      setError("Invalid email or password");
      setIsLoading(false);
      return;
    }

    // Show OTP input instead of redirecting immediately
    setIsLoading(false);
    setShowOTP(true);
    toast.info("testing otp", {
      description: "Your OTP code is: 112233",
    });
  };

  const handleOTPSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validate OTP - must be exactly "112233"
    const correctOTP = "112233";

    if (otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }

    if (otp !== correctOTP) {
      setError("Invalid OTP. Please enter the correct OTP code.");
      return;
    }

    // OTP is correct, proceed with login
    // Determine user role based on email
    let userRole = "";
    let redirectPath = "";

    if (
      email === "superadmin@superadmin.com" &&
      password === "Superadmin@1234"
    ) {
      userRole = "superadmin";
      redirectPath = "/dashboard/superadmin";
    } else if (email === "client@client.com" && password === "Client@1234") {
      userRole = "client";
      redirectPath = "/dashboard/client";
    } else if (email === "tester@tester.com" && password === "Tester@1234") {
      userRole = "tester";
      redirectPath = "/dashboard/tester";
    } else if (
      email === "developer@developer.com" &&
      password === "Developer@1234"
    ) {
      userRole = "developer";
      redirectPath = "/dashboard/developer";
    }

    // Store login state (in a real app, you'd use proper auth)
    localStorage.setItem("userRole", userRole);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("isAuthenticated", "true");
    // Store developer name for filtering vulnerabilities
    if (userRole === "developer") {
      localStorage.setItem("userName", "Developer");
    }
    // Dispatch event to update header and sidebar immediately
    window.dispatchEvent(new Event("userInfoChange"));
    router.push(redirectPath);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: "#f5f5f5" }}
    >
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-1 text-center pb-4">
          <div className="flex justify-center mb-2">
            <div className="h-12 w-12 rounded-full bg-foreground flex items-center justify-center">
              <LogIn className="h-6 w-6 text-background" />
            </div>
          </div>
          <CardTitle className="text-2xl sm:text-3xl font-bold">
            Welcome Back
          </CardTitle>
          <CardDescription className="text-sm sm:text-base">
            Sign in to your enprobe account to continue
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!showOTP ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="flex items-center gap-2 p-3 text-sm text-destructive bg-destructive/10 rounded-md border border-destructive/20">
                  <AlertCircle className="h-4 w-4" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                    disabled={showOTP}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required
                    disabled={showOTP}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="remember"
                    className="h-4 w-4 rounded border-input"
                    disabled={showOTP}
                  />
                  <Label
                    htmlFor="remember"
                    className="font-normal cursor-pointer"
                  >
                    Remember me
                  </Label>
                </div>
                <Link
                  href="#"
                  className="text-primary hover:underline font-medium"
                >
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                variant={"dark"}
                className="w-full cursor-pointer"
                disabled={isLoading}
              >
                {isLoading ? (
                  "Signing in..."
                ) : (
                  <>
                    <LogIn className="mr-2 h-4 w-4" />
                    Sign In
                  </>
                )}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleOTPSubmit} className="space-y-5">
              {error && (
                <div className="flex items-center gap-2 p-3 text-sm text-destructive bg-destructive/10 rounded-md border border-destructive/20">
                  <AlertCircle className="h-4 w-4" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="otp" className="text-center block">
                  Enter OTP Code
                </Label>
                <div className="flex justify-center">
                  <InputOTP
                    maxLength={6}
                    value={otp}
                    onChange={(value) => setOtp(value)}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
                <p className="text-xs text-center text-muted-foreground">
                  Please enter the 6-digit OTP code sent to your email
                </p>
              </div>

              <Button
                type="submit"
                variant={"dark"}
                className="w-full cursor-pointer"
                disabled={otp.length !== 6}
              >
                Verify OTP
              </Button>

              <Button
                type="button"
                variant={"outline"}
                className="w-full cursor-pointer"
                onClick={() => {
                  setShowOTP(false);
                  setOtp("");
                  setError("");
                }}
              >
                Back to Login
              </Button>
            </form>
          )}
        </CardContent>
        <Separator />
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-center text-sm w-full">
            <span className="text-muted-foreground">
              Don't have an account?{" "}
            </span>
            <Link
              href="/signup"
              className="text-primary font-medium hover:underline"
            >
              Sign up
            </Link>
          </div>
          <div className="w-full p-3 sm:p-4 bg-muted rounded-md">
            <p className="text-xs font-semibold mb-2">Demo Credentials:</p>
            <div className="text-xs space-y-2 overflow-x-auto">
              <div>
                <p className="font-semibold mb-1">Super Admin:</p>
                <p>
                  <span className="font-medium">Email:</span>{" "}
                  superadmin@superadmin.com
                </p>
                <p>
                  <span className="font-medium">Password:</span> Superadmin@1234
                </p>
              </div>
              <div className="pt-2 border-t border-border">
                <p className="font-semibold mb-1">Client:</p>
                <p>
                  <span className="font-medium">Email:</span> client@client.com
                </p>
                <p>
                  <span className="font-medium">Password:</span> Client@1234
                </p>
              </div>
              <div className="pt-2 border-t border-border">
                <p className="font-semibold mb-1">Tester:</p>
                <p>
                  <span className="font-medium">Email:</span> tester@tester.com
                </p>
                <p>
                  <span className="font-medium">Password:</span> Tester@1234
                </p>
              </div>
              <div className="pt-2 border-t border-border">
                <p className="font-semibold mb-1">Developer:</p>
                <p>
                  <span className="font-medium">Email:</span>{" "}
                  developer@developer.com
                </p>
                <p>
                  <span className="font-medium">Password:</span> Developer@1234
                </p>
              </div>
            </div>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
