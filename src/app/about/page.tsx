
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Target, Eye, Landmark, Heart, HandHeart } from 'lucide-react';
import Link from 'next/link';

const teamMembers = [
  {
    name: 'Frédéric Saba',
    role: 'Founder & President',
    image: 'https://placehold.co/300x300.png',
    hint: 'portrait professional',
    bio: 'Dedicated to making a tangible difference in the lives of those in need through compassion and strategic action.',
  },
  {
    name: 'Jane Doe',
    role: 'Director of Operations',
    image: 'https://placehold.co/300x300.png',
    hint: 'portrait professional woman',
    bio: 'Oversees the foundation\'s programs and ensures efficient delivery of aid and support.',
  },
  {
    name: 'John Smith',
    role: 'Head of Community Outreach',
    image: 'https://placehold.co/300x300.png',
    hint: 'portrait professional man',
    bio: 'Connects with communities to understand their needs and foster collaborative solutions.',
  },
];

const values = [
  { title: 'Faith', description: 'Guided by our faith, we serve with hope and dedication to uplift humanity.', icon: HandHeart },
  { title: 'Compassion', description: 'We approach every individual and community with empathy and understanding.', icon: Heart },
  { title: 'Integrity', description: 'We operate with transparency and accountability in all our endeavors.', icon: Landmark }, // Using Landmark as a proxy for integrity/strong foundation
  { title: 'Empowerment', description: 'We strive to empower individuals and communities to build self-sufficient futures.', icon: Users },
  { title: 'Collaboration', description: 'We believe in the power of partnership to achieve greater impact.', icon: Users }, // Re-using Users, could be replaced if a better icon is found
  { title: 'Inclusivity', description: 'We are committed to supporting all individuals without discrimination.', icon: Users }, // Re-using Users
];

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section for About Page */}
      <section className="relative py-20 sm:py-32 bg-primary text-primary-foreground text-center">
        <div className="absolute inset-0">
          <Image
            src="https://placehold.co/1920x600.png"
            alt="Diverse group of people benefiting from foundation's work"
            data-ai-hint="diverse people community"
            fill
            priority
            className="object-cover object-center opacity-30"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl sm:text-5xl font-headline font-bold mb-4">
            About the Frédéric Saba Foundation
          </h1>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto text-primary-foreground/90">
            Discover our mission, vision, and the dedicated team driving our efforts to create a better world through education and humanitarian support.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-24">
        {/* Introduction Section */}
        <section className="max-w-3xl mx-auto text-center sm:text-left">
          <h2 className="text-3xl sm:text-4xl font-headline font-semibold mb-6 text-primary">
            Our Purpose
          </h2>
          <p className="text-md sm:text-lg text-foreground/90 leading-relaxed">
            The Frédéric Saba Foundation (FSF) is a globally-focused nonprofit organization committed to fostering positive change through robust educational and humanitarian initiatives. We dedicate our resources and efforts to supporting vulnerable populations, including children, the sick, families facing hardship, and individuals with disabilities. Our core belief is that everyone deserves the opportunity to lead a dignified and fulfilling life, and we work tirelessly to make this a reality.
          </p>
        </section>

        {/* Mission & Vision Section */}
        <section className="grid md:grid-cols-2 gap-8 sm:gap-12 items-start">
          <Card className="bg-card shadow-lg rounded-lg overflow-hidden">
            <CardHeader className="bg-primary/10 p-6">
              <div className="flex items-center text-primary">
                <Target size={32} className="mr-3" />
                <CardTitle className="text-2xl sm:text-3xl font-headline">Our Mission</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-md sm:text-lg text-foreground/80 leading-relaxed">
                To provide comprehensive support and create lasting opportunities for children, the sick, families in need, and people with disabilities through targeted educational programs and compassionate humanitarian aid. We aim to address immediate needs while fostering long-term empowerment and resilience within the communities we serve.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card shadow-lg rounded-lg overflow-hidden">
            <CardHeader className="bg-accent/10 p-6">
              <div className="flex items-center text-accent">
                <Eye size={32} className="mr-3" />
                <CardTitle className="text-2xl sm:text-3xl font-headline">Our Vision</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-md sm:text-lg text-foreground/80 leading-relaxed">
                We envision a world where every individual, regardless of their circumstances, has access to quality education, healthcare, and the resources needed to thrive. A world where compassion and collective action overcome adversity, creating inclusive communities where everyone is valued and empowered to reach their full potential.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* History Section */}
        <section className="max-w-3xl mx-auto text-center sm:text-left">
          <h2 className="text-3xl sm:text-4xl font-headline font-semibold mb-6 text-primary">
            Our Journey
          </h2>
          <div className="space-y-4 text-md sm:text-lg text-foreground/90 leading-relaxed">
            <p>
              Founded by Frédéric Saba, the Foundation was born from a deep-seated desire to address systemic inequalities and provide critical support where it's most needed. Witnessing firsthand the challenges faced by underprivileged children, individuals battling illness, families struggling with poverty, and people with disabilities, Mr. Saba was inspired to create an organization that could offer not just temporary relief, but also pathways to sustainable improvement and empowerment.
            </p>
            <p>
              Since our inception, we have remained steadfast in our commitment to these core groups, continuously adapting our strategies to meet evolving needs and expand our reach, driven by the belief that collective effort can bring about profound and positive global change.
            </p>
          </div>
        </section>

        {/* Our Team Section */}
        <section>
          <h2 className="text-3xl sm:text-4xl font-headline font-semibold mb-10 text-center text-primary">
            Meet Our Team
          </h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.name} className="flex flex-col text-center bg-card shadow-md rounded-lg overflow-hidden items-center p-6 transition-all hover:shadow-xl">
                <Image
                  src={member.image}
                  alt={`Portrait of ${member.name}`}
                  data-ai-hint={member.hint}
                  width={150}
                  height={150}
                  className="rounded-full mb-4 object-cover"
                />
                <CardTitle className="text-xl font-headline text-primary mb-1">{member.name}</CardTitle>
                <p className="text-sm font-medium text-accent mb-2">{member.role}</p>
                <CardContent className="text-sm text-foreground/80 leading-relaxed px-0 pb-0">
                  <p>{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
           <p className="text-center text-md text-foreground/70 mt-8">
            And many more dedicated volunteers and staff members who make our work possible.
          </p>
        </section>

        {/* Our Values Section */}
        <section>
          <h2 className="text-3xl sm:text-4xl font-headline font-semibold mb-10 text-center text-primary">
            Our Guiding Principles
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="bg-card shadow-lg rounded-lg p-6 flex flex-col items-center text-center transition-all hover:shadow-xl">
                <div className="p-3 bg-primary text-primary-foreground rounded-full mb-4 inline-block">
                  <value.icon size={32} />
                </div>
                <CardTitle className="text-xl font-headline text-primary mb-2">{value.title}</CardTitle>
                <CardContent className="text-sm text-foreground/80 leading-relaxed px-0 pb-0">
                  <p>{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        
        {/* Call to Action to Donate/Volunteer */}
        <section className="text-center bg-secondary/30 p-8 sm:p-12 rounded-lg shadow-md">
            <h2 className="text-3xl sm:text-4xl font-headline font-semibold mb-6 text-primary">
                Join Us in Making a Difference
            </h2>
            <p className="text-lg text-foreground/90 mb-8 max-w-2xl mx-auto">
                Your support can help us expand our reach and deepen our impact. Consider donating or volunteering your time.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-md px-8 py-3 text-lg">
                    <Link href="/donate">Donate Now</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10 hover:text-primary rounded-md px-8 py-3 text-lg">
                    <Link href="/volunteer">Volunteer With Us</Link>
                </Button>
            </div>
        </section>

      </div>
    </div>
  );
}

    
