import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start gap-4 py-32">
      <p className="font-mono text-sm text-muted-foreground">404</p>
      <h1 className="text-3xl font-bold tracking-tight">This page doesn&apos;t exist.</h1>
      <Link href="/" className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground">
        Back home
      </Link>
    </Container>
  );
}
