import { SignIn } from "@clerk/nextjs";

export default function LoginPage() {
  return (
    <section className="grid min-h-[calc(100vh-4.5rem)] place-items-center bg-slate-50 px-4 py-12">
      <SignIn routing="path" path="/login" signUpUrl="/signup" />
    </section>
  );
}
