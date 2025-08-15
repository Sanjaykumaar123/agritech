'use client';

import { useState } from 'react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { type CropAdvisoryOutput } from '@/ai/flows/personalized-crop-advisory';
import { getPersonalizedAdvisoryAction } from '@/lib/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, Bot, Loader2, BookOpen } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

export function AdvisoryForm() {
  const [result, setResult] = useState<
    CropAdvisoryOutput | { error: string } | null
  >(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const cropType = formData.get('cropType') as string;
    const location = formData.get('location') as string;
    const weather = formData.get('weather') as string;

    const res = await getPersonalizedAdvisoryAction({
      cropType,
      location,
      weather,
    });
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle className="font-headline">Get Crop Advisory</CardTitle>
            <CardDescription>
              Fill in the details below to receive personalized farming advice
              from our AI.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cropType">Crop Type</Label>
              <Input
                id="cropType"
                name="cropType"
                placeholder="e.g., Wheat, Rice, Cotton"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Your Location</Label>
              <Input
                id="location"
                name="location"
                placeholder="e.g., Punjab, India"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weather">Current Weather</Label>
              <Select name="weather" required>
                <SelectTrigger>
                  <SelectValue placeholder="Select weather conditions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Sunny">Sunny</SelectItem>
                  <SelectItem value="Cloudy">Cloudy</SelectItem>
                  <SelectItem value="Rainy">Rainy</SelectItem>
                  <SelectItem value="Windy">Windy</SelectItem>
                  <SelectItem value="Humid">Humid</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading ? 'Generating...' : 'Get Advice'}
            </Button>
          </CardFooter>
        </form>
      </Card>
      
      <div className="flex items-center justify-center">
        {loading && (
          <div className="flex flex-col items-center gap-4 text-muted-foreground">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p>Our AI is crafting your personalized advice...</p>
          </div>
        )}

        {result && 'error' in result && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Advisory Failed</AlertTitle>
            <AlertDescription>{result.error}</AlertDescription>
          </Alert>
        )}

        {result && !('error' in result) && (
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Bot /> AI Advisory
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                readOnly
                value={result.recommendations}
                className="h-64 resize-none bg-background"
              />
            </CardContent>
          </Card>
        )}

        {!result && !loading && (
          <div className="flex flex-col items-center gap-4 text-center text-muted-foreground">
            <BookOpen className="h-16 w-16" />
            <p>
              Fill out the form to receive personalized crop management recommendations here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
