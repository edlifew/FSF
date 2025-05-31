
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HeartHandshake, Users, MessageSquareQuote } from "lucide-react";

const volunteerFormSchema = z.object({
  fullName: z.string().min(2, {
    message: "Full name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().optional(),
  availability: z.string().optional(),
  skills: z.string().optional(),
  motivation: z.string().min(20, {
    message: "Please tell us a bit more about your motivation (at least 20 characters).",
  }),
});

type VolunteerFormValues = z.infer<typeof volunteerFormSchema>;

export default function VolunteerPage() {
  const { toast } = useToast();
  const form = useForm<VolunteerFormValues>({
    resolver: zodResolver(volunteerFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      availability: "",
      skills: "",
      motivation: "",
    },
  });

  function onSubmit(data: VolunteerFormValues) {
    // Placeholder for submission logic (e.g., send to an API or email)
    console.log("Volunteer application data:", data);

    toast({
      title: "Application Submitted!",
      description: "Thank you for your interest in volunteering. We'll be in touch soon.",
      variant: "default",
    });
    form.reset();
  }

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-primary text-primary-foreground text-center">
        <div className="absolute inset-0">
          <Image
            src="https://placehold.co/1920x400.png"
            alt="Diverse group of volunteers working together"
            data-ai-hint="volunteers community diverse"
            fill
            priority
            className="object-cover object-center opacity-30"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl sm:text-5xl font-headline font-bold mb-4">
            Volunteer with Us
          </h1>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto text-primary-foreground/90">
            Your time and talent can make a real difference. Join our passionate team and help us create positive change.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Volunteer Form Section */}
          <div className="lg:col-span-3">
            <Card className="shadow-xl rounded-lg">
              <CardHeader className="bg-primary/10">
                <CardTitle className="text-2xl sm:text-3xl font-headline text-primary flex items-center">
                  <HeartHandshake size={28} className="mr-3 text-accent" />
                  Join Our Volunteer Team
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 sm:p-8">
                <p className="text-foreground/90 mb-6 text-md leading-relaxed">
                  Volunteers are the backbone of the Frédéric Saba Foundation. By dedicating your time and skills, you directly contribute to our mission of supporting children, the sick, families in need, and people with disabilities. We have a variety of roles available, both remote and in-person, depending on current projects and needs.
                </p>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold text-primary">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Full Name" {...field} className="text-base" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold text-primary">Email Address</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="your.email@example.com" {...field} className="text-base" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold text-primary">Phone Number (Optional)</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="Your Phone Number" {...field} className="text-base" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="availability"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold text-primary">Availability (Optional)</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="E.g., Weekends, weekday evenings, specific hours..."
                              className="resize-y min-h-[100px] text-base"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Let us know when you're generally available to volunteer.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="skills"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold text-primary">Skills & Interests (Optional)</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="E.g., Teaching, event planning, administrative support, graphic design, medical background..."
                              className="resize-y min-h-[100px] text-base"
                              {...field}
                            />
                          </FormControl>
                           <FormDescription>
                            Share any skills or areas you're particularly interested in.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="motivation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold text-primary">Why You Want to Volunteer</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us a bit about what motivates you to volunteer with FSF..."
                              className="resize-y min-h-[120px] text-base"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-md text-lg">
                      Apply to Volunteer
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          {/* Why Volunteer / Testimonial Section */}
          <aside className="lg:col-span-2 space-y-8">
            <Card className="bg-card shadow-lg rounded-lg">
              <CardHeader className="bg-accent/10">
                <CardTitle className="text-2xl font-headline text-primary flex items-center">
                  <Users size={28} className="mr-3 text-accent" />
                  Why Volunteer with FSF?
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4 text-foreground/90 text-md leading-relaxed">
                <p>
                  Be part of a compassionate community dedicated to making a tangible impact.
                </p>
                <p>
                  Gain valuable experience and develop new skills while supporting meaningful causes.
                </p>
                 <p>
                  Help us reach more children, sick individuals, families in need, and people with disabilities.
                </p>
                <p>
                  Flexible opportunities available to fit various schedules and interests.
                </p>
                 <p>
                  Every hour you contribute helps us build a more equitable and supportive world.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-secondary/30 shadow-md rounded-lg p-6">
               <CardHeader className="p-0 pb-4">
                <CardTitle className="text-xl font-headline text-primary flex items-center">
                  <MessageSquareQuote size={24} className="mr-3 text-accent" />
                  From Our Volunteers
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <Image
                    src="https://placehold.co/100x100.png"
                    alt="Portrait of a volunteer"
                    data-ai-hint="volunteer portrait smiling"
                    width={80}
                    height={80}
                    className="rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-primary">Sarah L.</h4>
                    <p className="text-sm text-foreground/80">Event Volunteer</p>
                  </div>
                </div>
                <blockquote className="text-foreground/80 italic border-l-4 border-accent pl-4">
                  "Volunteering with FSF has been an incredibly rewarding experience. Seeing the direct impact of our work on the community is truly inspiring. The team is wonderful and so dedicated!"
                </blockquote>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}

    