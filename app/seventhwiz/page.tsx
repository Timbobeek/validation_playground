'use client';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { stepSchemas } from '../seventhwiz/validationSchemas';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default function WizardPage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<any>({});

  const currentSchema = stepSchemas[step];

  const form = useForm({
    resolver: yupResolver(currentSchema),
    defaultValues: data,
    mode: 'onTouched',
  });

  const onSubmit = (values: any) => {
    const newData = { ...data, ...values };
    setData(newData);
    if (step < stepSchemas.length - 1) {
      setStep(step + 1);
    } else {
      console.log('Final submit:', newData);
      alert('Form submitted!');
    }
  };

  const onBack = () => {
    setStep(step - 1);
  };

  return (
   <div className="flex flex-col items-center justify-center py-10">
     <Link href="/" className="text-red-500 text-lg">Go Back </Link>
     <p className="text-4xl m-10 text-amber-600">Yup validation Wizard </p>
    <Card className="max-w-md mx-auto mt-10">
      <CardContent className="p-6 space-y-4">
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {step === 0 && (
            <div>
              <label>Name</label>
              <Input {...form.register('name')} />
              <p className="text-red-500 text-sm">
                  {form.formState.errors.name?.message?.toString()}
               </p>
            </div>
          )}

          {step === 1 && (
            <div>
              <label>Email</label>
              <Input {...form.register('email')} />
              <p className="text-red-500 text-sm">{form.formState.errors.email?.message?.toString()}</p>
            </div>
          )}

          {step === 2 && (
            <div>
              <label>Age</label>
              <Input type="number" {...form.register('age')} />
              <p className="text-red-500 text-sm">{form.formState.errors.age?.message?.toString()}</p>
            </div>
          )}

          <div className="flex justify-between mt-6">
            {step > 0 && (
              <Button type="button" variant="outline" onClick={onBack}>
                Back
              </Button>
            )}
            <Button type="submit">{step < stepSchemas.length - 1 ? 'Next' : 'Submit'}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
    <p className="text-2xl m-10 text-amber-600"> Submit works, both browser alert message and console.log
      </p>
      <p className="text-white text-4xl">Key Features</p>
      <p className="text-white m-10">
      Client-side validation: Yup is popular for client-side validation, commonly used with form management libraries like Formik. <br></br>
      Schema definition: It allows you to create schemas for data validation. <br></br>
      </p>
   </div>
  );
}
