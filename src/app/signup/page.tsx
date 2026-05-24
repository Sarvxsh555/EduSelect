import { SignUp } from "@clerk/nextjs";

export default function SignupPage() {
  return (
    <section className="grid min-h-[calc(100vh-4.5rem)] place-items-center bg-slate-50 px-4 py-12">
      <SignUp routing="path" path="/signup" signInUrl="/login" />
    </section>
  );
}
