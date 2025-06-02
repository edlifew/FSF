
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, BookOpen, Users, ShieldCheck, DollarSign, Gift } from "lucide-react";

const donationSchema = z.object({
  amount: z.preprocess(
    (val) => (val === "" || val === undefined || val === null || isNaN(Number(String(val).replace(/[^0-9.]/g, ""))) ? undefined : Number(String(val).replace(/[^0-9.]/g, ""))),
    z.number({ 
      required_error: "Donation amount is required.",
      invalid_type_error: "Please enter a valid numeric amount." 
    }).min(1, { message: "Donation amount must be at least $1." })
  ),
  frequency: z.enum(["one-time", "monthly"], {
    required_error: "Please select a donation frequency.",
  }),
  fullName: z.string().min(2, {
    message: "Full name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  message: z.string().optional(),
});

type DonationFormValues = z.infer<typeof donationSchema>;

const presetAmounts = [10, 25, 50, 100];

export default function DonatePage() {
  const { toast } = useToast();
  const form = useForm<DonationFormValues>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      amount: undefined,
      frequency: "one-time",
      fullName: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(data: DonationFormValues) {
    // Placeholder for payment processing logic (e.g., Stripe, PayPal)
    console.log("Donation data:", data);

    toast({
      title: "Thank You!",
      description: "Your generous donation has been received. We appreciate your support.",
      variant: "default", 
    });
    form.reset(); 
  }

  const impactItems = [
    {
      icon: BookOpen,
      title: "Education",
      description: "Support learning resources and school programs for children.",
    },
    {
      icon: Heart,
      title: "Healthcare",
      description: "Provide medical aid and health services to the sick.",
    },
    {
      icon: Users,
      title: "Family Assistance",
      description: "Help families in need with essential supplies and support.",
    },
    {
      icon: ShieldCheck, 
      title: "Disability Support",
      description: "Empower individuals with disabilities through targeted programs.",
    },
  ];

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-primary text-primary-foreground text-center">
        <div className="absolute inset-0">
          <Image
            src="https://placehold.co/1920x400.png"
            alt="Hands holding a heart, symbolizing donation and care"
            data-ai-hint="donation charity hands"
            fill
            priority
            className="object-cover object-center opacity-30"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl sm:text-5xl font-headline font-bold mb-4">
            Make a Donation
          </h1>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto text-primary-foreground/90">
            Your generosity empowers us to continue our vital work. Every contribution, big or small, makes a difference.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Donation Form Section */}
          <div className="lg:col-span-3">
            <Card className="shadow-xl rounded-lg">
              <CardHeader className="bg-primary/10">
                <CardTitle className="text-2xl sm:text-3xl font-headline text-primary flex items-center">
                  <Gift size={28} className="mr-3 text-accent" />
                  Support Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 sm:p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                      control={form.control}
                      name="amount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold text-primary">Donation Amount</FormLabel>
                          <div className="flex flex-wrap gap-2 mb-2">
                            {presetAmounts.map((amount) => (
                              <Button
                                key={amount}
                                type="button"
                                variant="default" 
                                className="rounded-md" 
                                onClick={() => {
                                  form.setValue("amount", amount, { shouldValidate: true });
                                }}
                              >
                                ${amount}
                              </Button>
                            ))}
                          </div>
                          <FormControl>
                            <div className="relative">
                               <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                               <Input 
                                 type="number" 
                                 placeholder="Enter custom amount" 
                                 // Explicitly manage value and onChange for controlled input behavior
                                 value={field.value === undefined || field.value === null || isNaN(Number(field.value)) ? '' : String(field.value)}
                                 onChange={e => {
                                   const val = e.target.value;
                                   if (val === '') {
                                     field.onChange(undefined); // Pass undefined to RHF and Zod
                                   } else {
                                     const num = parseFloat(val);
                                     field.onChange(isNaN(num) ? undefined : num); // Pass number or undefined
                                   }
                                 }}
                                 onBlur={field.onBlur}
                                 name={field.name}
                                 ref={field.ref}
                                 className="pl-10 text-base"
                               />
                            </div>
                          </FormControl>
                          <FormDescription>
                            Enter your desired donation amount.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="frequency"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel className="text-lg font-semibold text-primary">Donation Frequency</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4"
                            >
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="one-time" className="text-primary focus:ring-primary" />
                                </FormControl>
                                <FormLabel className="font-normal text-md">
                                  One-Time
                                </FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="monthly" className="text-primary focus:ring-primary" />
                                </FormControl>
                                <FormLabel className="font-normal text-md">
                                  Monthly
                                </FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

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
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold text-primary">Message (Optional)</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Leave a message for the foundation..."
                              className="resize-y min-h-[100px] text-base"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="text-xs text-muted-foreground">
                      Secure payment processing will be handled by our trusted partners. (Integration coming soon)
                    </div>

                    <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-md text-lg">
                      Donate Now
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          {/* How Donations Help Section */}
          <aside className="lg:col-span-2 space-y-8">
            <Card className="bg-card shadow-lg rounded-lg">
              <CardHeader className="bg-accent/10">
                <CardTitle className="text-2xl font-headline text-primary flex items-center">
                  <Heart size={28} className="mr-3 text-accent" />
                  Your Impact
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <p className="text-foreground/90 text-md leading-relaxed">
                  Your generous contributions directly fuel our mission, enabling us to:
                </p>
                <ul className="space-y-4">
                  {impactItems.map((item) => (
                    <li key={item.title} className="flex items-start">
                      <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-4">
                        <item.icon size={18} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary">{item.title}</h4>
                        <p className="text-sm text-foreground/80">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                 <p className="text-foreground/90 text-md leading-relaxed pt-4">
                  Every donation, no matter the size, helps us create a brighter future for those we serve. Thank you for your partnership.
                </p>
              </CardContent>
            </Card>
             <Card className="bg-secondary/30 p-6 rounded-lg shadow-md text-center">
                <h3 className="text-xl font-headline font-semibold text-primary mb-3">Questions about donating?</h3>
                <p className="text-foreground/80 mb-4">
                    We&apos;re here to help. Feel free to reach out to our support team.
                </p>
                <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/10 hover:text-primary rounded-md">
                    <a href="/contact">Contact Us</a>
                </Button>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}

