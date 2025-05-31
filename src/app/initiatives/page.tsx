
"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { initiativesData, initiativeCategories, type Initiative } from '@/lib/initiatives-data';
import { Separator } from '@/components/ui/separator';
import { ListFilter } from 'lucide-react';

export default function InitiativesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredInitiatives = selectedCategory
    ? initiativesData.filter((initiative) => initiative.category === selectedCategory)
    : initiativesData;

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section for Initiatives Page */}
      <section className="relative py-20 sm:py-32 bg-primary text-primary-foreground text-center">
        <div className="absolute inset-0">
          <Image
            src="https://placehold.co/1920x400.png"
            alt="Collage of foundation's diverse initiatives"
            data-ai-hint="collage community education"
            fill
            priority
            className="object-cover object-center opacity-30"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl sm:text-5xl font-headline font-bold mb-4">
            Our Initiatives
          </h1>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto text-primary-foreground/90">
            Explore the diverse range of projects and programs we undertake to make a meaningful impact on the lives of those we serve.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Filter Bar */}
        <section className="mb-10 sm:mb-12">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-3">
             <h2 className="text-xl font-semibold text-primary mr-0 sm:mr-4 flex items-center">
               <ListFilter size={24} className="mr-2 text-accent" />
               Filter by Category:
             </h2>
            <Button
              variant={selectedCategory === null ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(null)}
              className="rounded-md"
            >
              All Initiatives
            </Button>
            {initiativeCategories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                className="rounded-md"
              >
                {category}
              </Button>
            ))}
          </div>
        </section>
        
        <Separator className="mb-10 sm:mb-12" />

        {/* Initiatives Grid */}
        {filteredInitiatives.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredInitiatives.map((initiative) => (
              <Card key={initiative.slug} className="flex flex-col bg-card shadow-lg rounded-lg overflow-hidden transition-all hover:shadow-xl">
                <CardHeader className="p-0">
                  <Image
                    src={initiative.image}
                    alt={initiative.title}
                    data-ai-hint={initiative.imageHint}
                    width={600}
                    height={400}
                    className="object-cover w-full aspect-video"
                  />
                </CardHeader>
                <CardContent className="flex-grow p-6">
                  <CardTitle className="text-2xl font-headline text-primary mb-2">{initiative.title}</CardTitle>
                  <p className="text-xs text-accent font-semibold mb-2 uppercase tracking-wider">{initiative.category}</p>
                  <CardDescription className="text-foreground/80 leading-relaxed">
                    {initiative.shortSummary}
                  </CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md w-full sm:w-auto">
                    <Link href={`/initiatives/${initiative.slug}`}>Learn More</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-xl text-foreground/70">No initiatives found for the selected category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
