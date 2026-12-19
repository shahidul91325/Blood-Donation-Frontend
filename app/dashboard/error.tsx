"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Dashboard error:", error);
  }, [error]);

  return (
    <div className="flex items-center justify-center py-24">
      <div className="text-center">
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-destructive/10">
          <AlertTriangle className="size-8 text-destructive" />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">Something went wrong</h2>
        <p className="mt-2 text-muted-foreground">
          An error occurred while loading this page.
        </p>
        <Button className="mt-6" onClick={reset}>
          Try Again
        </Button>
      </div>
    </div>
  );
}
