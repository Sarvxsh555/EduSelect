"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { CheckCircle2, XCircle } from "lucide-react";
import { useLocalStorage } from "@/hooks/use-local-storage";

type AppState = {
  savedCollegeIds: string[];
  compareCollegeIds: string[];
  savingCollegeIds: string[];
  savedLoading: boolean;
  toggleSavedCollege: (collegeId: string) => void;
  toggleCompareCollege: (collegeId: string) => void;
  clearCompare: () => void;
};

type ToastState = {
  message: string;
  tone: "success" | "error";
} | null;

const AppStateContext = createContext<AppState | null>(null);

export function AppProviders({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { isLoaded, isSignedIn } = useAuth();
  const [savedCollegeIds, setSavedCollegeIds] = useState<string[]>([]);
  const [savingCollegeIds, setSavingCollegeIds] = useState<string[]>([]);
  const [savedLoading, setSavedLoading] = useState(false);
  const [compareCollegeIds, setCompareCollegeIds] = useLocalStorage("eduselect:compare", []);
  const [toast, setToast] = useState<ToastState>(null);

  useEffect(() => {
    if (!isLoaded) return;

    if (!isSignedIn) {
      setSavedCollegeIds([]);
      return;
    }

    let ignore = false;

    async function loadSavedColleges() {
      setSavedLoading(true);

      try {
        const response = await fetch("/api/saved");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message ?? "Could not load saved colleges.");
        }

        if (!ignore) {
          setSavedCollegeIds(data.savedCollegeIds ?? []);
        }
      } catch (error) {
        if (!ignore) {
          showToast(error instanceof Error ? error.message : "Could not load saved colleges.", "error");
        }
      } finally {
        if (!ignore) setSavedLoading(false);
      }
    }

    loadSavedColleges();

    return () => {
      ignore = true;
    };
  }, [isLoaded, isSignedIn]);

  async function toggleSavedCollege(collegeId: string) {
    if (!isSignedIn) {
      router.push("/login");
      return;
    }

    const wasSaved = savedCollegeIds.includes(collegeId);
    const nextSavedIds = wasSaved
      ? savedCollegeIds.filter((id) => id !== collegeId)
      : [...savedCollegeIds, collegeId];

    setSavedCollegeIds(nextSavedIds);
    setSavingCollegeIds((current) => [...current, collegeId]);

    try {
      const response = await fetch(wasSaved ? `/api/saved/${collegeId}` : "/api/saved", {
        method: wasSaved ? "DELETE" : "POST",
        headers: { "Content-Type": "application/json" },
        body: wasSaved ? undefined : JSON.stringify({ collegeId }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message ?? "Could not update saved college.");
      }

      setSavedCollegeIds(data.savedCollegeIds ?? nextSavedIds);
      showToast(wasSaved ? "Removed from your shortlist." : "Saved to your shortlist.", "success");
      router.refresh();
    } catch (error) {
      setSavedCollegeIds(savedCollegeIds);
      showToast(error instanceof Error ? error.message : "Could not update saved college.", "error");
    } finally {
      setSavingCollegeIds((current) => current.filter((id) => id !== collegeId));
    }
  }

  function toggleCompareCollege(collegeId: string) {
    setCompareCollegeIds((current) => {
      if (current.includes(collegeId)) {
        return current.filter((id) => id !== collegeId);
      }

      if (current.length >= 3) {
        showToast("You can compare up to 3 colleges at once.", "error");
        return current;
      }

      return [...current, collegeId];
    });
  }

  function showToast(message: string, tone: "success" | "error") {
    setToast({ message, tone });
    window.setTimeout(() => setToast(null), 2600);
  }

  return (
    <AppStateContext.Provider
      value={{
        savedCollegeIds,
        compareCollegeIds,
        savingCollegeIds,
        savedLoading,
        toggleSavedCollege,
        toggleCompareCollege,
        clearCompare: () => setCompareCollegeIds([]),
      }}
    >
      {children}
      {toast ? <AppToast toast={toast} /> : null}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error("useAppState must be used inside AppProviders");
  }

  return context;
}

function AppToast({ toast }: { toast: ToastState }) {
  if (!toast) return null;
  const Icon = toast.tone === "success" ? CheckCircle2 : XCircle;

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 shadow-lg">
      <Icon className={toast.tone === "success" ? "h-4 w-4 text-emerald-600" : "h-4 w-4 text-rose-600"} />
      {toast.message}
    </div>
  );
}
