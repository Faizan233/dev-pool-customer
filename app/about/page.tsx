import { Users, Target, Award, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import { Footer } from '@/components/Footer';
import { Navigation } from '@/components/Navigation';

export default function AboutPage() {
  const stats = [
    { icon: Users, value: '10,000+', label: 'Happy Customers' },
    { icon: Award, value: '500+', label: 'Verified Providers' },
    { icon: Target, value: '50+', label: 'Cities Covered' },
    { icon: TrendingUp, value: '98%', label: 'Satisfaction Rate' }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2'
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a'
    },
    {
      name: 'David Williams',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1600585152220-90363fe7e115"
          alt="Pool"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-pool-blue/90 to-pool-cyan/90" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl font-bold mb-4">About PoolMatch</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Connecting pool owners with trusted professionals since 2020
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-4xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">Our Story</h2>
        <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
          <p>
            PoolMatch was founded with a simple mission: to make pool maintenance and construction easier for everyone. We saw how difficult it was for pool owners to find reliable, verified professionals, and we set out to change that.
          </p>
          <p>
            Today, we&apos;re proud to serve thousands of customers across the country, connecting them with the best pool service providers in their area. Our AI-powered platform makes it easy to get accurate estimates, book services, and maintain your pool year-round.
          </p>
          <p>
            We&apos;re committed to quality, transparency, and exceptional customer service. Every provider on our platform is thoroughly vetted, licensed, and insured, so you can book with confidence.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full text-white mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="text-4xl font-bold text-slate-900 mb-2">{stat.value}</div>
                  <div className="text-slate-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Meet Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="text-center">
              <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
              <p className="text-slate-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
