import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { FileText, Globe, TrendingUp, Shield, Briefcase, Package, ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ConsultancyBookingForm from '@/components/ConsultancyBookingForm.jsx';

function ConsultancyPage() {
  const services = [
    {
      icon: FileText,
      title: 'Import export documentation',
      description: 'Complete assistance with commercial invoices, bills of lading, packing lists, certificates of origin, and all required trade documentation'
    },
    {
      icon: Globe,
      title: 'DGFT services',
      description: 'Help with IEC registration, DGFT licensing, export promotion schemes, and compliance with Director General of Foreign Trade regulations'
    },
    {
      icon: TrendingUp,
      title: 'Export-import advisory',
      description: 'Strategic consulting on market selection, product sourcing, pricing strategies, risk management, and international trade best practices'
    },
    {
      icon: Shield,
      title: 'Government schemes guidance',
      description: 'Expert support accessing export incentives, duty drawback, EPCG scheme, and other government benefits for exporters'
    },
    {
      icon: Briefcase,
      title: 'Business setup',
      description: 'End-to-end guidance on establishing your import-export business, including legal structure, registrations, and operational setup'
    },
    {
      icon: Package,
      title: 'End-to-end support',
      description: 'Complete import-export management from vendor selection to final delivery, including logistics, customs clearance, and compliance'
    }
  ];

  const processSteps = [
    { number: '1', title: 'Initial consultation', description: 'Discuss your business needs and goals' },
    { number: '2', title: 'Custom plan', description: 'We create a tailored solution for your requirements' },
    { number: '3', title: 'Implementation', description: 'Our experts handle the execution and paperwork' },
    { number: '4', title: 'Ongoing support', description: 'Continuous guidance as your business grows' }
  ];

  return (
    <>
      <Helmet>
        <title>Import Export Consultancy Services - DGFT, Documentation & Advisory | ADVN EXIMS</title>
        <meta name="description" content="Professional import-export consultancy services including documentation, DGFT work, business advisory, and end-to-end trade support. Expert guidance for global trade success." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="mb-6">Expert consultancy for your import-export business</h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  From documentation to end-to-end trade support, we provide comprehensive consultancy services to help your business succeed in global markets
                </p>
                <div className="flex items-center space-x-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-muted-foreground">15+ Years Experience</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-muted-foreground">128+ Businesses Supported</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <img 
                  src="https://images.unsplash.com/flagged/photo-1551135049-83f3419ef05c" 
                  alt="Import export consultancy and business advisory"
                  className="rounded-2xl shadow-2xl"
                />
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="mb-4">Our consultancy services</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive import-export support tailored to your business needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-border"
                >
                  <div className="p-3 bg-primary/10 rounded-xl inline-block mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <h2 className="mb-12 text-center">Our consultation process</h2>
              <div className="relative">
                <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                  {processSteps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="text-center"
                    >
                      <div className="bg-background rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-4 border-4 border-primary shadow-lg">
                        <span className="text-3xl font-bold text-primary">{step.number}</span>
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="order-2 lg:order-1"
                >
                  <h2 className="mb-6">Why businesses trust us</h2>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                        <ArrowRight className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Proven track record</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Successfully supported 128+ businesses in their import-export operations
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                        <ArrowRight className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Industry expertise</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          15+ years of hands-on experience in international trade and DGFT compliance
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                        <ArrowRight className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Personalized approach</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Customized solutions designed specifically for your business needs and goals
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                        <ArrowRight className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Ongoing support</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Continuous guidance and assistance as your business grows and evolves
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-card p-8 rounded-2xl shadow-lg border border-border order-1 lg:order-2"
                >
                  <h3 className="text-xl font-semibold mb-6">Book a consultation</h3>
                  <ConsultancyBookingForm />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default ConsultancyPage;