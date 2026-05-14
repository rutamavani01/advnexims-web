import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Video, Award, CheckCircle2, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import CourseEnrollmentForm from '@/components/CourseEnrollmentForm.jsx';
{/* import VideoLearningSection from '@/components/VideoLearningSection.jsx'; */}
function CoursesPage() {
  const curriculum = [
    { title: 'Basics of EXIM', description: 'Fundamentals of import-export business and global trade terminology' },
    { title: 'HS Code classification', description: 'Understanding Harmonized System codes for product classification' },
    { title: 'IEC Registration', description: 'Step-by-step process for obtaining Importer Exporter Code' },
    { title: 'Documentation types', description: 'Commercial invoices, packing lists, bills of lading, and certificates' },
    { title: 'Incoterms & Payment Terms', description: 'International shipping terms and payment methods in global trade' },
    { title: 'Complete Export-Import Process', description: 'End-to-end workflow from order to delivery and customs clearance' },
    { title: 'Government Schemes', description: 'Export promotion schemes, subsidies, and incentives available' }
  ];

  const learningFormats = [
    { icon: Video, title: 'Video-based learning', description: 'High-quality recorded sessions you can watch anytime' },
    { icon: BookOpen, title: 'Practical examples', description: 'Real documentation and case studies from actual businesses' },
    { icon: Award, title: 'Certification', description: 'Receive a professional certificate upon course completion' }
  ];

  const benefits = [
    'Learn at your own pace with lifetime access to course materials',
    'Practical training with real import-export documentation',
    'Expert instructors with 15+ years of industry experience',
    'Post-course support and guidance for your first transactions',
    'Networking opportunities with fellow students and professionals',
    'Updated content reflecting current trade regulations and practices'
  ];

  const faqs = [
    {
      question: 'Who is this course suitable for?',
      answer: 'This course is designed for entrepreneurs, business owners, professionals looking to start an import-export business, and anyone interested in global trade. No prior experience is required.'
    },
    {
      question: 'How long does the course take to complete?',
      answer: 'The course is self-paced and typically takes 6-8 weeks to complete if you dedicate 2-3 hours per week. However, you have lifetime access and can learn at your own speed.'
    },
    {
      question: 'Will I receive a certificate?',
      answer: 'Yes, you will receive a professional Certificate of Completion from ADVN EXIMS after finishing all course modules and assessments.'
    },
    {
      question: 'Do you provide job placement assistance?',
      answer: 'While we do not guarantee job placement, we provide guidance on career opportunities in the import-export sector and connect students with our network of businesses.'
    },
    {
      question: 'Is there ongoing support after the course?',
      answer: 'Absolutely! We provide post-course support to help you apply what you have learned. You can reach out with questions as you start your import-export journey.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Import Export Course - Beginner to Advanced EXIM Training | ADVN EXIMS</title>
        <meta name="description" content="Complete import-export training course covering HS codes, documentation, DGFT registration, Incoterms, and government schemes. Get certified in global trade." />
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
                <h1 className="mb-6">Beginner to advanced import export course</h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Master the complete import-export process with practical training, real documentation, and expert guidance
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-lg">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">Lifetime Access</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-lg">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">Certificate Included</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-lg">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">Expert Support</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1681783050350-6833746d717e" 
                  alt="Import export training and documentation"
                  className="rounded-2xl shadow-2xl"
                />
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <h2 className="mb-8 text-center">Course curriculum</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {curriculum.map((module, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="bg-card rounded-xl p-6 border border-border"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-lg font-bold text-primary">{index + 1}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">{module.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {module.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Video Learning Section Integration */}
     {/* 
<section className="py-24 bg-muted/30 border-y border-border">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="mb-4">Video Tutorials</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Dive into our comprehensive video library. Learn at your own pace with expert-led sessions covering every aspect of global trade.
        </p>
      </div>
      
      <VideoLearningSection />
    </div>
  </div>
</section>
*/}

        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <h2 className="mb-12 text-center">Learning format</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {learningFormats.map((format, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-background rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-all duration-300"
                  >
                    <div className="p-4 bg-primary/10 rounded-xl inline-block mb-4">
                      <format.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{format.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {format.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <h2 className="mb-8 text-center">Course benefits</h2>
              <div className="bg-card rounded-2xl p-8 border border-border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                      className="flex items-start space-x-3"
                    >
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <p className="leading-relaxed">{benefit}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-primary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="mb-6">Ready to start your journey?</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Join hundreds of successful students who have launched their import-export careers with ADVN EXIMS. Fill out the enrollment form and our team will contact you with course details and next steps.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span className="text-sm">Get started within 24 hours</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span className="text-sm">Flexible payment options available</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span className="text-sm">Join our active student community</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-card p-8 rounded-2xl shadow-lg border border-border">
                  <h3 className="text-xl font-semibold mb-6">Enroll now</h3>
                  <CourseEnrollmentForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <HelpCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                <h2 className="mb-4">Frequently asked questions</h2>
              </div>
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`}
                    className="bg-card border border-border rounded-xl px-6"
                  >
                    <AccordionTrigger className="text-left font-semibold hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default CoursesPage;