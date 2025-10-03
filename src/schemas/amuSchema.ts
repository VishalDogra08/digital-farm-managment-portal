// src/schemas/amuSchema.ts
import { z } from 'zod';

/**
 * Zod schema for AMU Entry Form validation.
 * Based on requirements from PRD Sections 8.2.2 and 13.2.
 */
export const amuSchema = z.object({
    animalId: z.string().min(1, { message: "Animal ID is required" }),
    dateOfAdministration: z.string().refine((val) => !isNaN(Date.parse(val)), {
        message: "Invalid date format",
    }),
    drugName: z.string().min(2, { message: "Drug name is required" }),
    dosage: z.string().min(1, { message: "Dosage is required" }),
    administrationRoute: z.enum(['Oral', 'Intramuscular', 'Subcutaneous', 'Intravenous']),
    withdrawalPeriod: z.number().min(0, { message: "Withdrawal period cannot be negative" }),
    prescribingVeterinarian: z.string().min(2, { message: "Veterinarian name is required" }),
});

// This export is a TypeScript type derived from the schema
export type AmuFormData = z.infer<typeof amuSchema>;