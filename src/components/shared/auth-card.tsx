"use client";

import Link from "next/link";
import { ArrowRight, Chrome, Github, Lock, Mail, User } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function AuthCard({ mode }: { mode: "login" | "signup" }) {
  const [submitted, setSubmitted] = useState(false);
  const isSignup = mode === "signup";

  return (
    <Card className="w-full max-w-md p-6 sm:p-8">
      <h1 className="text-2xl font-semibold text-slate-950">{isSignup ? "Create your account" : "Welcome back"}</h1>
      <p className="mt-2 text-sm text-slate-600">
        {isSignup ? "Start building a college shortlist in minutes." : "Continue your college discovery workflow."}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <Button variant="secondary"><Chrome className="h-4 w-4" /> Google</Button>
        <Button variant="secondary"><Github className="h-4 w-4" /> GitHub</Button>
      </div>

      <div className="my-6 flex items-center gap-3 text-xs text-slate-500">
        <div className="h-px flex-1 bg-slate-200" />
        or continue with email
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        {isSignup ? <Field icon={User} placeholder="Full name" /> : null}
        <Field icon={Mail} placeholder="you@example.com" type="email" />
        <Field icon={Lock} placeholder="Password" type="password" />

        {submitted ? (
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-3 text-sm text-blue-800">
            Demo submitted. Connect NextAuth or a custom auth provider for production sign-ins.
          </div>
        ) : null}

        <Button type="submit" className="w-full">
          {isSignup ? "Create account" : "Login"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        {isSignup ? "Already have an account?" : "No account yet?"}{" "}
        <Link className="font-semibold text-blue-700 hover:text-slate-950" href={isSignup ? "/login" : "/signup"}>
          {isSignup ? "Login" : "Sign up"}
        </Link>
      </p>
    </Card>
  );
}

function Field({
  icon: Icon,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  icon: typeof Mail;
}) {
  return (
    <div className="relative">
      <Icon className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <Input className="pl-11" required {...props} />
    </div>
  );
}
