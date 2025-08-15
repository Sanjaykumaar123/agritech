import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { schemesData } from '@/lib/mocks';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KisanMitra | Government Schemes',
  description: 'Learn about government schemes for farmers.',
};

export default function SchemesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">Government Schemes</h1>
        <p className="text-muted-foreground">
          Stay informed about beneficial government schemes for farmers.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Available Schemes</CardTitle>
          <CardDescription>
            Click on a scheme to view its details, eligibility, and application
            process.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {schemesData.map((scheme) => (
              <AccordionItem value={scheme.id} key={scheme.id}>
                <AccordionTrigger className="font-headline text-lg">
                  {scheme.title}
                </AccordionTrigger>
                <AccordionContent className="space-y-4">
                  <p>{scheme.description}</p>
                  <div>
                    <h4 className="font-semibold">Eligibility</h4>
                    <p className="text-muted-foreground">
                      {scheme.eligibility}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Application Process</h4>
                    <p className="text-muted-foreground">
                      {scheme.application}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
