import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-4 py-24">
        <div className="text-center">
          <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-muted">
            <FileQuestion className="size-8 text-muted-foreground" />
          </div>
          <h1 className="text-4xl font-semibold tracking-tight">404</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            The page you are looking for does not exist.
          </p>
          <Button className="mt-6" render={<Link href="/" />}>
            Go Home
          </Button>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
