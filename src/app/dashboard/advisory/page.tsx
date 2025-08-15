import { AdvisoryForm } from './advisory-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KisanMitra | Crop Advisory',
  description: 'Get personalized crop advisory using AI.',
};

export default function AdvisoryPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">
          Personalized Crop Advisory
        </h1>
        <p className="text-muted-foreground">
          Based on your crop, location, and weather, our AI provides tailored
          recommendations.
        </p>
      </div>
      <AdvisoryForm />
    </div>
  );
}
