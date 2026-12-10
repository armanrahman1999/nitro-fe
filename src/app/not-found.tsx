import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-nitro flex min-h-svh flex-col items-center justify-center gap-8 text-center">
      <h1 className="text-h1">Page not found</h1>
      <Button asChild>
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  );
}
