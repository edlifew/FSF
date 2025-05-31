import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <section className="text-center py-12 bg-card rounded-lg shadow-lg">
        <h1 className="text-4xl sm:text-5xl font-headline font-bold mb-6 text-primary">
          Welcome to the Frédéric Saba Foundation
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Dedicated to supporting educational and humanitarian initiatives for children, the sick, families in need, and people with disabilities. Join us in making a difference.
        </p>
        <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-md">
          <Link href="/donate">Make a Donation</Link>
        </Button>
      </section>

      <section>
        <h2 className="text-3xl font-headline font-semibold mb-8 text-center text-primary/90">Our Mission</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <Image
              src="https://placehold.co/600x400.png"
              alt="Children learning with support"
              data-ai-hint="children education"
              width={600}
              height={400}
              className="rounded-lg shadow-md object-cover w-full"
            />
          </div>
          <div className="space-y-4 text-foreground/90">
            <p>
              The Frédéric Saba Foundation (FSF) is a nonprofit organization with a worldwide mission to support educational and humanitarian initiatives.
            </p>
            <p>
              We focus on providing aid and opportunities to children, the sick, families in need, and people with disabilities, empowering them to build better futures.
            </p>
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/10 rounded-md">
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-headline font-semibold mb-8 text-center text-primary/90">Key Initiatives</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Education for All", description: "Providing access to quality education for underprivileged children.", image: "https://placehold.co/400x300.png", hint: "children classroom" },
            { title: "Health & Wellbeing Support", description: "Offering medical assistance and support to the sick and their families.", image: "https://placehold.co/400x300.png", hint: "medical care" },
            { title: "Empowering Communities", description: "Supporting families in need and individuals with disabilities through various programs.", image: "https://placehold.co/400x300.png", hint: "community support" },
          ].map((project) => (
            <Card key={project.title} className="flex flex-col">
              <CardHeader>
                <Image
                  src={project.image}
                  alt={project.title}
                  data-ai-hint={project.hint}
                  width={400}
                  height={300}
                  className="rounded-t-lg object-cover w-full aspect-[4/3]"
                />
              </CardHeader>
              <CardContent className="flex-grow">
                <CardTitle className="text-xl font-headline text-primary">{project.title}</CardTitle>
                <CardDescription className="mt-2 text-foreground/80">{project.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild variant="link" className="text-accent p-0 h-auto hover:text-accent/80 rounded-md">
                  <Link href="/projects">View Initiative &rarr;</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="text-center py-12">
        <h2 className="text-3xl font-headline font-semibold mb-6 text-primary/90">Get Involved</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
          There are many ways you can contribute to our cause. Volunteer your time, make a donation, or help us spread the word about our initiatives!
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md">
            <Link href="/volunteer">Volunteer</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10 rounded-md">
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
