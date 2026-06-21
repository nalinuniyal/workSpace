import Link from "next/link";
import { Home, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24">
        <div className="absolute inset-0 bg-gradient-mesh" aria-hidden="true" />
        <div className="jaali-pattern absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="glass-strong relative max-w-md rounded-3xl p-10 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <SearchX className="h-8 w-8" />
          </div>
          <h1 className="mt-6 font-display text-2xl font-bold">Page not found</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist or may have moved.
          </p>
          <Button asChild className="btn-glow mt-6">
            <Link href="/"><Home className="h-4 w-4" /> Back to Home</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
