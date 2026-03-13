import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function AnimatedGradientText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative flex max-w-fit flex-row items-center justify-center rounded-2xl bg-white/50 px-4 py-1.5 text-sm font-medium shadow-[inset_0_-8px_10px_#8fd14f1f] backdrop-blur-sm transition-shadow duration-500 ease-out [--amber-light:#f5c842] [--cream:#faf7f0] hover:shadow-[inset_0_-5px_10px_#8fd14f3f] dark:bg-black/50 dark:shadow-[inset_0_-8px_10px_#ffffff1f] dark:hover:shadow-[inset_0_-5px_10px_#ffffff3f]",
        className,
      )}
    >
      <div
        className={cn(
          "absolute inset-0 block h-full w-full animate-gradient bg-gradient-to-r from-transparent via-[var(--amber-light)] to-transparent bg-[length:200%_100%] [background-clip:text] [-webkit-text-fill-color:transparent] [text-fill-color:transparent]",
        )}
      />
      {children}
    </div>
  );
}
