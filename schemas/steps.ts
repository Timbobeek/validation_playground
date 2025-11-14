// schemas/steps.ts
import { Type } from '@sinclair/typebox';

export const fullSchema = Type.Object({
   name: Type.String({ minLength: 1 }),
   email: Type.String({ format: "email" }),
 });
