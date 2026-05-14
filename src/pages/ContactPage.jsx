import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ContactInquiryForm from '@/components/ContactInquiryForm.jsx';

function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit us',
      details: '203, Rajhans Stadium Plaza, Nr. L.P. Savani School, Palanpur, Surat-395009'
    },
    {
      icon: Phone,
      title: 'Call us',
      details: '+91 8780429850'
    },
    {
      icon: Mail,
      title: 'Email us',
      details: 'info@advnexims.com'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Contact ADVN EXIMS - Get in Touch for Import Export Services</title>
        <meta name="description" content="Contact ADVN EXIMS for import-export training and consultancy services in Surat. Reach us via phone, email, or visit our office at Rajhans Stadium Plaza." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <h1 className="mb-6">Get in touch</h1>
              <p className="text-xl text-muted-foreground">
                Have questions about our courses or consultancy services? We are here to help you succeed in global trade
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 border border-border"
                >
                  <div className="p-3 bg-primary/10 rounded-xl inline-block mb-4">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{info.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {info.details}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="bg-card p-8 rounded-2xl shadow-lg border border-border mb-8">
                    <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>
                    <ContactInquiryForm />
                  </div>

                  <div className="bg-primary/5 rounded-2xl p-6 flex items-center space-x-4">
                    <div className="p-3 bg-primary/10 rounded-xl">
                      <MessageCircle className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Prefer WhatsApp?</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        Chat with us instantly on WhatsApp
                      </p>
                      <Button 
                        asChild
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                      >
                       <a 
  href="https://wa.me/918780429850" 
  target="_blank" 
  rel="noopener noreferrer"
>
  Chat on WhatsApp
</a>
                      </Button>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="h-full"
                >
                  <div className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border h-full min-h-[500px]">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.5!2d72.8!3d21.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDEyJzAwLjAiTiA3MsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="ADVN EXIMS Office Location"
                    />
                  </div>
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

export default ContactPage;