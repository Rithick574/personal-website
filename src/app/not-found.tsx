import { PrimaryButton } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex flex-col items-start gap-6 py-24">
      <p className="font-mono text-sm text-muted">
        <span className="text-accent">$</span> cd ./this-page
      </p>
      <h1 className="font-mono text-[32px] font-medium tracking-[-0.02em] sm:text-[44px]">
        404: no such file or directory
      </h1>
      <PrimaryButton href="/">cd ~</PrimaryButton>
    </section>
  );
}
