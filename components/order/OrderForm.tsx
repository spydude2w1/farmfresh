"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { orderSchema, OrderFormData } from "@/lib/validation";
import { DELIVERY_AREAS } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { toast } from "sonner";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { BoxType, OrderQuantities } from "@/types";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface OrderFormProps {
  quantities: OrderQuantities;
  boxType: BoxType;
  isValidOrder: boolean;
}

export function OrderForm({ quantities, boxType, isValidOrder }: OrderFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      name: "",
      phone: "",
      area: undefined,
      alphonso_kg: quantities.alphonso_kg,
      totapuri_kg: quantities.totapuri_kg,
      rumani_kg: quantities.rumani_kg,
      box_type: boxType,
    },
  });

  // Keep form data synced with upstream quantities & box
  // This approach is manual but avoids complex context
  // A better way is doing setting values onSubmit.
  
  const onSubmit = async (data: Omit<OrderFormData, "alphonso_kg" | "totapuri_kg" | "rumani_kg" | "box_type">) => {
    if (!isValidOrder) {
      toast.error("Please select at least 3 kg of mangoes.");
      return;
    }

    setSubmitting(true);
    try {
      const payload: OrderFormData = {
        ...data,
        ...quantities,
        box_type: boxType,
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Failed to submit order");
      }

      router.push(`/confirm?id=${json.orderId}`);
    } catch (err: any) {
      toast.error(err.message || "An error occurred");
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit as any)} className="flex w-full flex-col gap-5">
      <h3 className="text-[14px] font-medium tracking-[0.04em] text-white/50 uppercase">
        Contact & Delivery
      </h3>
      
      <div className="flex flex-col gap-4">
        <div>
          <label className="mb-2 block text-[13px] font-medium text-white/80">Full Name</label>
          <Input 
            {...register("name")} 
            placeholder="John Doe"
            className={cn(
              "h-11 rounded-[10px] border border-white/10 bg-white/5 text-[14px] text-white placeholder:text-white/30 focus-visible:ring-1 focus-visible:ring-green-soft",
              errors.name && "border-[#e24b4a] focus-visible:ring-[#e24b4a]"
            )}
          />
          {errors.name && <p className="mt-1.5 text-[12px] text-[#e24b4a]">{errors.name.message as string}</p>}
        </div>

        <div>
           <label className="mb-2 block text-[13px] font-medium text-white/80">WhatsApp Number</label>
           <Input 
            {...register("phone")} 
            type="tel"
            placeholder="+91 98765 43210"
            className={cn(
              "h-11 rounded-[10px] border border-white/10 bg-white/5 text-[14px] text-white placeholder:text-white/30 focus-visible:ring-1 focus-visible:ring-green-soft",
              errors.phone && "border-[#e24b4a] focus-visible:ring-[#e24b4a]"
            )}
          />
          {errors.phone && <p className="mt-1.5 text-[12px] text-[#e24b4a]">{errors.phone.message as string}</p>}
        </div>

        <div>
           <label className="mb-2 block text-[13px] font-medium text-white/80">Delivery Area</label>
           <Select onValueChange={(val) => { setValue("area", val as any); }}>
            <SelectTrigger className={cn(
                "h-11 rounded-[10px] border border-white/10 bg-white/5 text-[14px] text-white focus:ring-1 focus:ring-green-soft",
                errors.area && "border-[#e24b4a] focus:ring-[#e24b4a]"
              )}>
              <SelectValue placeholder="Select Bangalore location" />
            </SelectTrigger>
            <SelectContent className="border-white/10 bg-[#1a3a0a] text-white/90 shadow-xl backdrop-blur-md">
              {DELIVERY_AREAS.map((area) => (
                <SelectItem key={area} value={area} className="focus:bg-white/10 focus:text-white">
                  {area}
                </SelectItem>
              ))}
            </SelectContent>
           </Select>
           {errors.area && <p className="mt-1.5 text-[12px] text-[#e24b4a]">{errors.area.message as string}</p>}
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-4 border-t border-white/10 pt-8">
        <GlowingEffect active={isValidOrder && !submitting} className="w-full">
          <button
            type="submit"
            disabled={!isValidOrder || submitting}
            className={cn(
              "flex h-[52px] w-full items-center justify-center rounded-pill bg-amber-light text-[15px] font-semibold text-green-deep transition-all hover:bg-amber-light/90",
              (!isValidOrder || submitting) && "opacity-40 hover:bg-amber-light cursor-not-allowed"
            )}
          >
            {submitting ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : null}
            {submitting ? "Reserving..." : "Reserve pre-order — no payment now"}
          </button>
        </GlowingEffect>
        <p className="text-[13px] font-normal leading-snug text-white/50 w-full text-center">
          We'll contact you on WhatsApp when harvest begins.
        </p>
      </div>
    </form>
  );
}
