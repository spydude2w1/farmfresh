import { cn } from "@/lib/utils";

interface BorderBeamProps {
  className?: string;
  size?: number;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
}

export const BorderBeam = ({
  className,
  size = 200,
  duration = 15,
  colorFrom = "#f5c842",
  colorTo = "#d4820a",
}: BorderBeamProps) => {
  return (
    <div
      style={
        {
          "--size": size,
          "--duration": duration,
          "--color-from": colorFrom,
          "--color-to": colorTo,
        } as React.CSSProperties
      }
      className={cn(
        "pointer-events-none absolute inset-0 z-10 block rounded-[inherit] transform-gpu border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]",
        className,
      )}
    >
      <div className="absolute inset-[0] rounded-[inherit] border border-transparent [background:linear-gradient(var(--color-from),_var(--color-to))_border-box] [mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] [mask-composite:exclude_!important] pointer-events-none animate-border-beam" />
    </div>
  );
};
