'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Bot,
  Image as ImageIcon,
  Loader2,
  AlertTriangle,
  FlaskConical,
  Store,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { diagnoseCropDiseaseAction } from '@/lib/actions';
import { type DiagnoseCropDiseaseOutput } from '@/ai/flows/diagnose-crop-disease';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function DiagnoseForm() {
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<
    DiagnoseCropDiseaseOutput | { error: string } | null
  >(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    const formData = new FormData(e.currentTarget);
    const res = await diagnoseCropDiseaseAction(formData);
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle className="font-headline">Upload Crop Image</CardTitle>
            <CardDescription>
              Select a clear photo of the affected crop (leaf, stem, or fruit)
              for diagnosis.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="image">Crop Photo</Label>
              <Input
                id="image"
                name="image"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                required
                className="file:text-primary-foreground"
              />
            </div>
            {preview && (
              <div className="relative mt-4 h-64 w-full overflow-hidden rounded-md border">
                <Image
                  src={preview}
                  alt="Crop preview"
                  fill
                  className="object-contain"
                />
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={loading || !preview}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading ? 'Diagnosing...' : 'Diagnose Disease'}
            </Button>
          </CardFooter>
        </form>
      </Card>

      <div className="flex items-center justify-center">
        {loading && (
          <div className="flex flex-col items-center gap-4 text-muted-foreground">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p>Our AI is analyzing your crop... Please wait.</p>
          </div>
        )}

        {result && 'error' in result && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Diagnosis Failed</AlertTitle>
            <AlertDescription>{result.error}</AlertDescription>
          </Alert>
        )}

        {result && !('error' in result) && (
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Bot /> AI Diagnosis Result
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold">Disease Identification</h3>
                <div className="flex items-center gap-2">
                  {result.diseaseIdentification.diseaseDetected ? (
                    <>
                      <Badge variant="destructive">
                        {result.diseaseIdentification.diseaseName}
                      </Badge>
                      <Badge variant="secondary">
                        Severity: {result.diseaseIdentification.severity}
                      </Badge>
                    </>
                  ) : (
                    <Badge variant="default">No Disease Detected</Badge>
                  )}
                </div>
              </div>
              {result.diseaseIdentification.diseaseDetected && (
                <>
                  <div>
                    <h3 className="mb-2 font-semibold flex items-center gap-2">
                      <FlaskConical className="h-4 w-4" /> Suggested Remedies
                    </h3>
                    <ul className="list-disc space-y-1 pl-5">
                      {result.suggestedRemedies.map((remedy, i) => (
                        <li key={i}>{remedy}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold flex items-center gap-2">
                      <Store className="h-4 w-4" /> Nearby Suppliers
                    </h3>
                    <ul className="list-disc space-y-1 pl-5">
                      {result.nearestInputSuppliers.map((supplier, i) => (
                        <li key={i}>{supplier}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        )}

        {!result && !loading && (
          <div className="flex flex-col items-center gap-4 text-center text-muted-foreground">
            <ImageIcon className="h-16 w-16" />
            <p>
              Upload an image and click 'Diagnose' to see the AI-powered
              analysis here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
