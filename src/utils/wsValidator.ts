import { z } from 'zod';

export const MessageSchema = z.object({
    id: z.number(),
    timestamp: z.string().datetime(),
    type: z.literal('heartbeat'),
    data: z.string()
});

export type Message = z.infer<typeof MessageSchema>;

export interface ValidationResult {
    isValid: boolean;
    errors: string[];
}

export function validateMessage(data: unknown, schema: z.ZodSchema): ValidationResult {
    const result = schema.safeParse(data);

    if (result.success) {
        return {
            isValid: true,
            errors: []
        };
    } else {
        return {
            isValid: false,
            errors: result.error.issues.map((err) => `${err.path.join('.')}: ${err.message}`)
        };
    }
}
