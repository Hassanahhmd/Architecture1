import { cn } from "@/lib/cn";
import "./skeleton.css";

function Block({ className }: { className?: string }) {
  return <div className={cn("skeleton relative overflow-hidden rounded-sm bg-sand", className)} />;
}

/** The outline of a page: a heading, two lines and a row of cards. It starts under the header and stays below
 *  it (z-40), so the menu still opens while a page is on its way. */
export function PageSkeleton() {
  return (
    <div aria-hidden className="page-skeleton fixed inset-x-0 top-16 bottom-0 z-30 overflow-hidden bg-alabaster px-5 pt-10 md:px-10 md:pt-16">
      <div className="mx-auto max-w-6xl">
        <Block className="h-5 w-24" />
        <Block className="mt-4 h-9 w-3/4 max-w-lg" />
        <Block className="mt-4 h-4 w-full max-w-2xl" />
        <Block className="mt-2 h-4 w-2/3 max-w-xl" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Block className="aspect-4/3 rounded-md" />
          <Block className="aspect-4/3 rounded-md" />
          <Block className="aspect-4/3 rounded-md max-lg:hidden" />
        </div>
      </div>
    </div>
  );
}

/** Stands in for the project window while its code downloads. */
export function ModalSkeleton() {
  return (
    <div aria-hidden className="page-skeleton fixed inset-0 z-50 grid place-items-center bg-ink/60 p-3 md:p-8">
      <div className="w-full max-w-4xl rounded-md bg-alabaster p-5 md:p-8">
        <Block className="h-7 w-2/3" />
        <Block className="mt-5 aspect-16/10 w-full rounded-md" />
        <Block className="mt-5 h-4 w-full" />
        <Block className="mt-2 h-4 w-3/4" />
      </div>
    </div>
  );
}
