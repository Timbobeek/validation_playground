import { ModeToggle } from "@/components/ModeToggle";
import Link from 'next/link';
import Image from "next/image";
import klopp from "../app/klopp.jpg"

export default function Home() {
  return (
    <div className="m-10">
      <main className="flex flex-col gap-8 row-start-2 items-center">

        <div className="flex flex-col items-center">
          <p className=" text-5xl text-black bg-white text-center">Get your validation here</p>
          <Image src={klopp} width={500} height={500} alt="klopp"></Image>

        </div>

        <div className="flex flex-col gap-8 row-start-2 items-center">
        <Link href='firstwiz' className="text-yellow-300">W1: no validation/input</Link>

        <Link href='secondwiz' className="text-green-600">W2: zod validation (opt1)</Link>

        <Link href='thirdwiz' className="text-sky-500">W3: zod validation (opt2)</Link>

        <Link href='fourthwiz' className="text-red-500">W4: TypeBox validation </Link>

        <Link href='fifthwiz' className="text-lime-300">W5: Valibot validation </Link>

        <Link href='sixthwiz' className="text-fuchsia-500">W6: AJV validation </Link>

        <Link href='seventhwiz' className="text-amber-600">W7: Yup validation </Link>

        <Link href='summary' className="text-pink-400 text-2xl">Wizard Validation Summary </Link>
        </div>
      </main>

      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center bg-red-400">
        Footer Here
      </footer>
    </div>
  );
}
