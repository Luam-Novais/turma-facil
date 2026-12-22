import * as z from 'zod';
import { id } from 'zod/locales';

export const studentSchema = z.object({
  id: z.number().optional(), 
  name: z.string(),
  contact_number: z.string(),
  date_birth: z.coerce.date(),
  name_responsible: z.string().optional(),
});

export const updateStudentSchema = studentSchema.partial().strict();
