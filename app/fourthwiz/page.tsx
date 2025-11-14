import { WizardForm } from "@/components/WizardForm";
import Link from "next/link";

export default function WizardPage() {
  return (
    <main className="flex flex-col items-center justify-center py-10">
      <Link href="/" className="text-red-500 text-lg">Go Back </Link>
      <p className="text-4xl m-10 text-red-500"> TypeBox validation Wizard </p>
      <h1 className="text-2xl font-bold mb-4">Wizard Form</h1>
      <WizardForm />
      <p className="text-2xl m-10 text-red-500"> Submit works now, but no email verification because TypeBox on itw own doesnt have email validation. So this might not be useful
         AJV is needed to make it work, but it requires writing a custom AJV resolver, which kinda kills the point of using TypeBox imo.
      </p>
      <p className="text-white text-4xl">Key Features</p>
      <p className="text-white m-10">
      JSON Schema compatibility: TypeBox allows you to create schemas compatible with JSON Schema, a standard way to describe data formats. <br></br>
      TypeScript type generation: It provides functions to generate TypeScript types from the JSON Schema definitions.<br></br>
      External validator needed: TypeBox focuses on schema definition, and you'll typically need to use an external validator like Ajv to perform the actual validation. <br></br>
      </p>
    </main>
  );
}
