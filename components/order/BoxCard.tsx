"use client";

import { BorderBeam } from "@/components/ui/border-beam";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface BoxCardProps {
  title: string;
  description: string;
  price: number;
  weight: number;
  isFeatured?: boolean;
  isSelected?: boolean;
  onSelect: () => void;
}

export function BoxCard({
  title,
  description,
  price,
  weight,
  isFeatured = false,
  isSelected = false,
  onSelect,
}: BoxCardProps) {
  return (
    <div
      onClick={onSelect}
      className={cn(
        "relative cursor-pointer overflow-hidden rounded-xl border bg-white/5 p-5 backdrop-blur-[10px] transition-all hover:bg-white/10 md:p-6",
        isSelected
          ? "border-[1.5px] border-amber-light"
          : "border-[0.5px] border-white/10",
      )}
    >
      {isFeatured && !isSelected && (
        <BorderBeam size={200} duration={12} className="opacity-70" />
      )}

      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-[18px] font-medium leading-tight text-white">
              {title}
            </h3>
            {isFeatured && (
              <Badge
                variant="secondary"
                className="bg-green-pale text-[11px] font-semibold tracking-[0.04em] text-green-deep hover:bg-green-pale/90 min-h-0 py-0.5 px-2.5"
              >
                Most popular
              </Badge>
            )}
          </div>
          <p className="mt-1.5 max-w-[240px] text-[13px] font-normal leading-[1.5] text-text-soft md:text-[14px]">
            {description}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
        <div className="text-[14px] font-medium text-white/80">{weight} kg total</div>
        <div className="text-[18px] font-semibold text-amber-light">₹{price}</div>
      </div>
    </div>
  );
}
