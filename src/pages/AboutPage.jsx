import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { FileText, Globe, Award, TrendingUp, Users, Target } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function AboutPage() {
  const expertiseAreas = [
    {
      icon: FileText,
      title: 'Documentation',
      description: 'Complete import-export documentation services including invoices, bills of lading, certificates, and customs paperwork'
    },
    {
      icon: Globe,
      title: 'DGFT work',
      description: 'Director General of Foreign Trade registrations, IEC certificates, and compliance with trade regulations'
    },
    {
      icon: Award,
      title: 'Export-import advisory',
      description: 'Strategic guidance on market entry, product selection, pricing, and international trade best practices'
    },
    {
      icon: TrendingUp,
      title: 'Government schemes',
      description: 'Help accessing export promotion schemes, subsidies, and incentives for your business growth'
    }
  ];

  const whyChooseUs = [
    'Industry-experienced trainers with 15+ years in international trade',
    'Practical, hands-on learning with real documentation examples',
    'Ongoing support even after course completion',
    'Comprehensive consultancy services for businesses',
    'Strong network of import-export professionals',
    'Track record of 500+ successful students and clients'
  ];

  return (
    <>
      <Helmet>
        <title>About ADVN EXIMS - Your Import Export Training & Consultancy Partner</title>
        <meta name="description" content="Learn about ADVN EXIMS mission to educate and support individuals and businesses in global trade. Expert import-export training and consultancy in Surat." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <h1 className="mb-6">About ADVN EXIMS</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Your trusted partner in import-export education and business support
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="mb-6">Understanding import-export business</h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      Import-export is the backbone of global trade, connecting businesses across borders and enabling the exchange of goods and services worldwide. Whether you're looking to import raw materials or export finished products, understanding the complexities of international trade is crucial for success.
                    </p>
                    <p>
                      At ADVN EXIMS, we break down these complexities into practical, actionable knowledge that empowers you to navigate the world of global commerce with confidence.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-primary/5 rounded-2xl p-8"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <Target className="h-8 w-8 text-primary" />
                    <h3 className="text-2xl font-semibold">Our Mission</h3>
                  </div>
                  <p className="text-lg leading-relaxed">
                    To educate and support individuals and businesses in global trade, providing them with the knowledge, tools, and guidance needed to succeed in the international marketplace.
                  </p>
                </motion.div>
              </div>

              <div className="mb-16">
                <h2 className="mb-8 text-center">Our core expertise</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {expertiseAreas.map((area, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-all duration-300"
                    >
                      <div className="p-3 bg-primary/10 rounded-xl inline-block mb-4">
                        <area.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{area.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {area.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-muted rounded-2xl p-8"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <Users className="h-8 w-8 text-primary" />
                  <h2 className="text-2xl font-semibold">Why choose us</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {whyChooseUs.map((reason, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <p className="text-sm leading-relaxed">{reason}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default AboutPage;