// import { z } from 'zod';

// /**
//  * ID のバリデーションスキーマ
//  */
// export const idSchema = z.object({
//     id: z.string()
//         .regex(/^\d+$/, "ID must be a number")
//         .transform(Number)
// });

// /**
//  * ID のバリデーション
//  */
// export const requestSchema = z.object({
//     id: z.string().regex(/^\d+$/, "ID must be a number").transform(Number),
//     name: z.string().min(1, "Name is required").optional(),
//     createdAt: z.preprocess(
//         (arg) => (typeof arg === "string" ? new Date(arg) : arg),
//         z.date().optional()
//     ),
// });