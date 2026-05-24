import Link from "next/link";
import { BookOpen, Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-800">
              <BookOpen className="h-5 w-5" />
            </span>
            <span className="font-display text-2xl font-bold text-slate-950">EduSelect</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">
            A calm college discovery workspace for students and families comparing outcomes,
            affordability, and fit.
          </p>
          <div className="mt-5 flex gap-3 text-slate-500">
            {[Twitter, Github, Linkedin].map((Icon, index) => (
              <a key={index} href="#" className="rounded-xl border border-slate-200 p-2 transition hover:bg-slate-50 hover:text-slate-950">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-950">Product</h3>
          <div className="mt-4 grid gap-2 text-sm text-slate-600">
            <Link href="/colleges" className="hover:text-slate-950">Explore colleges</Link>
            <Link href="/compare" className="hover:text-slate-950">Compare</Link>
            <Link href="/dashboard" className="hover:text-slate-950">Dashboard</Link>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-950">Company</h3>
          <div className="mt-4 grid gap-2 text-sm text-slate-600">
            <a href="#" className="hover:text-slate-950">About</a>
            <a href="#" className="hover:text-slate-950">Contact</a>
            <a href="#" className="hover:text-slate-950">Privacy</a>
          </div>
        </div>
      </div>
      <div className="container-page border-t border-slate-200 py-5 text-sm text-slate-500">
        Copyright {new Date().getFullYear()} EduSelect. All rights reserved.
      </div>
    </footer>
  );
}
