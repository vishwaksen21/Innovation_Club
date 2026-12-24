import { Button } from "@/components/ui";
import { Emblem } from "@/components/logo";

export default function NotFound() {
  return (
    <section className="on-dark shell flex min-h-svh max-w-none bg-bg flex-col items-center justify-center gap-5 pt-[86px] text-center">
      <Emblem className="h-20 opacity-60" />
      <p className="heading text-8xl">404</p>
      <h1 className="text-2xl font-semibold text-white">This idea fizzled.</h1>
      <p className="max-w-md text-ink-2">The page you&apos;re looking for doesn&apos;t exist, or it moved.</p>
      <Button href="/" size="md">Back Home</Button>
    </section>
  );
}
