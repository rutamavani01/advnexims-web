import React, { useEffect, useState, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Users, Briefcase, Globe, FileCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import TestimonialCard from '@/components/TestimonialCard.jsx';
import WebinarRegistrationForm from '@/components/WebinarRegistrationForm.jsx';
import pb from '@/lib/pocketbaseClient';

function HomePage() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const records = await pb.collection('testimonials').getFullList({ 
          sort: '-created',
          $autoCancel: false 
        });
        setTestimonials(records);
      } catch (error) {
        console.error('Failed to fetch testimonials:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  const benefits = [
    {
      icon: FileCheck,
      title: 'Practical training with real documents',
      description: 'Learn with actual import-export documentation examples and case studies from real businesses'
    },
    {
      icon: Globe,
      title: 'End-to-end import export support',
      description: 'Complete guidance from documentation to shipping, customs clearance, and compliance'
    },
    {
      icon: CheckCircle2,
      title: 'DGFT & government compliance assistance',
      description: 'Expert help with Director General of Foreign Trade registrations and regulatory requirements'
    }
  ];

  const stats = [
    { value: '547', label: 'Students Trained' },
    { value: '128', label: 'Businesses Supported' },
    { value: '92%', label: 'Success Rate' },
    { value: '15+', label: 'Years Experience' }
  ];

// certificate section
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const SPEED = 50;

    const setDuration = () => {
      const totalWidth = track.scrollWidth / 2;
      const duration = totalWidth / SPEED;
      track.style.setProperty('--duration', `${duration}s`);
    };

    setDuration();
    window.addEventListener('resize', setDuration);

    return () => window.removeEventListener('resize', setDuration);
  }, []);

  return (
    <>
      <>
        <style>
          {`
.page {
  padding: 40px 0;
  background: linear-gradient(135deg, #FFFFF, #FFFFF, #FFFFF);
}

.marquee {
  overflow: hidden;
}

.track {
  display: flex;
  gap: 24px;
  width: max-content;
  animation: scroll var(--duration, 40s) linear infinite;
}

@keyframes scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.card {
  min-width: 280px;
  max-width: 320px;
  padding: 24px;
  border-radius: 20px;
  background: rgba(255,255,255,0.5);
  backdrop-filter: blur(10px);
}

.percent {
  font-size: 40px;
  font-weight: bold;
}

.track:hover {
  animation-play-state: paused;
}
`}
        </style>

        {/* your page JSX */}
      </>

      <Helmet>
        <title>ADVN EXIMS - Learn Import Export & Grow Your Global Business</title>
        <meta name="description" content="Professional import-export training and consultancy. From basic training to complete business support for global trade success." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-background via-primary/5 to-background overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1607615896122-6c919f897e55')] bg-cover bg-center opacity-5" />
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="mb-6">
                  Learn import export & grow your global business
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  From basic training to complete business support
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg">
                    <Link to="/courses">
                      Join EXIM Course
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/consultancy">
                      Get Expert Consultancy
                    </Link>
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="hidden lg:block"
              >
                <img 
                  src="https://images.unsplash.com/photo-1607615896122-6c919f897e55" 
                  alt="Global trade and import-export business"
                  className="rounded-2xl shadow-2xl"
                />
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="mb-4">Why choose ADVN EXIMS</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We provide comprehensive training and support to help you succeed in international trade
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-background rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-primary/10 rounded-xl flex-shrink-0">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="page">
          <div className="marquee">
            <div className="track" ref={trackRef}>

              {[...Array(2)].map((_, loopIndex) => (
                <React.Fragment key={loopIndex}>

                  <div className="card">
                    <div className="percent">98%</div>
                    <p>Students successfully completed EXIM training</p>
                  </div>

                  <div className="card">
                    <div className="percent">73%</div>
                    <p>Businesses increased exports within 6 months</p>
                  </div>

                  <div className="card">
                    <div className="percent">64%</div>
                    <p>Clients got DGFT compliance without issues</p>
                  </div>

                  <div className="card">
                    <div className="percent">120+</div>
                    <p>Exporters started global business with us</p>
                  </div>

                </React.Fragment>
              ))}

            </div>
          </div>
        </section>

        {testimonials.length > 0 && (
          <section className="py-20 bg-muted">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="mb-4">Success stories</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Hear from our students and clients who have achieved success in global trade
                </p>
              </div>

              <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <TestimonialCard testimonial={testimonial} />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="mb-4">Join our free webinar</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Learn the fundamentals of import-export business in our interactive webinar. Get insights from industry experts and ask your questions live.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Introduction to import-export opportunities</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Essential documentation overview</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Government schemes and benefits</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Live Q&A session</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-card p-8 rounded-2xl shadow-lg border border-border">
                  <h3 className="text-xl font-semibold mb-6">Register now</h3>
                  <WebinarRegistrationForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default HomePage;