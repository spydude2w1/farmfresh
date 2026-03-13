import { z } from 'zod/v4';
import { DELIVERY_AREAS } from './constants';

export const orderSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(80, "Name is too long"),
  phone: z.string().transform((val) => {
    let clean = val.replace(/\D/g, '');
    if (clean.length === 10) clean = '91' + clean;
    if (clean.startsWith('0')) clean = '91' + clean.slice(1);
    if (!clean.startsWith('+')) clean = '+' + clean;
    return clean;
  }).refine((val) => /^(\+91)[6-9]\d{9}$/.test(val), {
    message: "Must be a valid 10-digit Indian mobile number"
  }),
  area: z.enum(DELIVERY_AREAS),
  alphonso_kg: z.number().min(0).max(50).multipleOf(0.5),
  totapuri_kg: z.number().min(0).max(50).multipleOf(0.5),
  rumani_kg: z.number().min(0).max(30).multipleOf(0.5),
  box_type: z.enum(['alphonso_box', 'rumani_box', 'totapuri_box', 'custom'])
}).refine(data => {
  const total = data.alphonso_kg + data.totapuri_kg + data.rumani_kg;
  return total >= 3;
}, {
  message: "Minimum order is 3 kg",
  path: ["custom"]
});

export type OrderFormData = z.infer<typeof orderSchema>;
