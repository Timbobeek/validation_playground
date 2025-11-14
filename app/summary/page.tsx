import Link from "next/link";

const summary = () => {
   return(
      <div className="flex flex-col items-center justify-center">
         <Link href="/" className="text-red-500 text-lg">Go Back </Link>
         <h1 className="text-pink-400 text-2xl m-10">Wizard Validation Summary</h1>
         Zod is an excellent choice if you're looking for a TypeScript-first library that excels at type inference and provides a concise API. <br></br>
         TypeBox is beneficial if you need to work with JSON Schema and require TypeScript type generation from your schema definitions.<br></br>
         Valibot focuses on performance and offers a flexible API for data validation and transformation.<br></br>
         AJV is a solid option if you require a fast and widely used JSON Schema validator with good TypeScript support.<br></br>
         Yup is a popular choice for client-side validation, especially in React projects<br></br>
      </div>
   )
}

export default summary;