import { DiagnoseForm } from './diagnose-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KisanMitra | Disease Diagnosis',
  description: 'Diagnose crop diseases using AI.',
};

export default function DiagnosePage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">
          AI Crop Disease Diagnosis
        </h1>
        <p className="text-muted-foreground">
          Upload an image of your crop to get an instant diagnosis and remedy
          suggestions from our AI.
        </p>
      </div>
      <DiagnoseForm />
    </div>
  );
}
