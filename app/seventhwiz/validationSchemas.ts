// lib/validationSchemas.ts
import { object, string, number, AnyObjectSchema } from 'yup';

export const stepSchemas: AnyObjectSchema[] = [
   object({
     name: string().required('Name is required'),
   }) as AnyObjectSchema,
 
   object({
     email: string().email('Invalid email').required('Email is required'),
   }) as AnyObjectSchema,
 
   object({
     age: number().min(18, 'Must be at least 18').required('Age is required'),
   }) as AnyObjectSchema,
 ];


