import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Mail, Phone, Twitter, Linkedin, Instagram } from 'lucide-react';

const AboutPage = () => {
  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'contact@aarner.com', link: 'mailto:contact@aarner.com' },
    { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', link: 'tel:+15551234567' }
  ];

  const socialLinks = [
    { icon: Twitter, label: 'Twitter', value: '@aarner', link: 'https://twitter.com/aarner' },
    { icon: Linkedin, label: 'LinkedIn', value: 'Aarner', link: 'https://linkedin.com/in/aarner' },
    { icon: Instagram, label: 'Instagram', value: '@aarner', link: 'https://instagram.com/aarner' }
  ];

  const credentials = [
    'MFA in Creative Writing, Columbia University',
    'Published in The Paris Review, Granta, and The New Yorker',
    'Winner of the 2024 Pushcart Prize',
    'Contributing editor at Literary Hub'
  ];

  return (
    <>
      <Helmet>
        <title>{`About - Aarner`}</title>
        <meta name="description" content="Learn about Aarner, a writer exploring human experience through poetry, essays, and critical analysis. Get in touch and connect." />
      </Helmet>

      <Header />

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="py-20 bg-secondary/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="mb-6">About Aarner</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Writer, critic, and observer of the human condition
              </p>
            </motion.div>
          </div>
        </section>

        {/* Bio Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="shadow-lg rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl">Biography</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-base leading-relaxed">
                  <p>
                    I am a writer dedicated to exploring the intricate layers of human experience through various forms of expression. My work spans poetry, personal essays, cultural criticism, and film analysis, each medium offering a unique way to examine the world around us.
                  </p>
                  <p>
                    My writing is driven by a belief that careful observation and thoughtful reflection can reveal profound truths about our shared humanity. Whether crafting a poem about a fleeting moment or analyzing the narrative structure of a film, I seek to uncover the deeper meanings that connect us all.
                  </p>
                  <p>
                    Through this platform, I share my ongoing exploration of literature, cinema, and the art of living with intention. Each piece represents an attempt to understand something essential about the human condition, and I invite you to join me on this journey of discovery.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-16 bg-secondary/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h2 className="text-center mb-4">Get in touch</h2>
              <p className="text-center text-muted-foreground max-w-2xl mx-auto">
                I welcome thoughtful correspondence and collaboration opportunities
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <a href={item.link} className="block">
                      <Card className="shadow-lg rounded-xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4">
                            <div className="p-3 rounded-lg bg-primary/10 text-primary">
                              <Icon size={24} />
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                              <p className="font-medium">{item.value}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </a>
                  </motion.div>
                );
              })}
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="shadow-lg rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-xl">Connect on social media</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-4 rounded-lg bg-muted hover:bg-muted/80 transition-all duration-200 hover:scale-105 active:scale-[0.98]"
                        >
                          <Icon size={20} className="text-primary" />
                          <div>
                            <p className="text-sm font-medium">{social.label}</p>
                            <p className="text-xs text-muted-foreground">{social.value}</p>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Credentials */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="shadow-lg rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl">Credentials and recognition</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {credentials.map((credential, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <span className="text-accent font-bold text-lg mt-1">•</span>
                        <span className="text-base leading-relaxed">{credential}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default AboutPage;