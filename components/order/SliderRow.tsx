"use client";

import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { VARIETY_COLORS } from "@/lib/constants";
import { useEffect, useState } from "react";
import { capitalize } from "@/lib/utils";

interface SliderRowProps {
  variety: "alphonso" | "totapuri" | "rumani";
  maxKg: number;
  value: number;
  onChange: (value: number) => void;
}

export function SliderRow({ variety, maxKg, value, onChange }: SliderRowProps) {
  const [inputValue, setInputValue] = useState(value.toString());

  useEffect(() => {
    setInputValue(value.toString());
  }, [value]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    const val = parseFloat(e.target.value);
    if (!isNaN(val) && val >= 0 && val <= maxKg) {
      onChange(val);
    } else if (e.target.value === "") {
      onChange(0);
    }
  };

  const handleInputBlur = () => {
    const val = parseFloat(inputValue);
    if (isNaN(val) || val < 0) {
      setInputValue("0");
      onChange(0);
    } else if (val > maxKg) {
      setInputValue(maxKg.toString());
      onChange(maxKg);
    } else {
      setInputValue(val.toString());
    }
  };

  const color = VARIETY_COLORS[variety];
  const name = capitalize(variety);
  const step = value >= 10 ? 1 : 0.5;

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="h-[10px] w-[10px] flex-shrink-0 rounded-full"
            style={{ backgroundColor: color }}
          />
          <h3 className="text-[16px] font-medium leading-tight text-white">
            {name}
          </h3>
        </div>
        <div className="flex items-center gap-1">
          <Input
            type="number"
            min={0}
            max={maxKg > 0 ? maxKg : 0}
            step={0.5}
            disabled={maxKg === 0}
            value={inputValue}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            className="h-7 w-16 rounded-md border-white/20 bg-white/10 px-1 py-1 text-center text-[15px] font-medium text-amber-light placeholder:text-amber-light/30 focus-visible:ring-1 focus-visible:ring-amber-light/50 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <span className="text-[15px] font-medium text-amber-light/80">kg</span>
        </div>
      </div>

      <div className="flex w-full flex-col gap-2">
        <Slider
          value={[value]}
          max={maxKg > 0 ? maxKg : 0}
          step={step}
          disabled={maxKg === 0}
          onValueChange={(val) => {
            const numVal = Array.isArray(val) ? val[0] : val;
            if (numVal !== undefined) {
              onChange(numVal as number);
            }
          }}
          className="cursor-pointer py-1"
        />
        <div className="flex items-center justify-between px-0.5 text-[12px] font-normal leading-none text-white/50">
          <span>0 kg</span>
          <span>{maxKg} max</span>
        </div>
      </div>
    </div>
  );
}
