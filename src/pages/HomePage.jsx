import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import HeroSection from '../components/HeroSection.jsx';
import { Button } from '../components/ui/button';
import { BookOpen, Newspaper, FileText, Film, Star } from 'lucide-react';

const HomePage = () => {
  const categories = [
    {
      name: 'Poems',
      path: '/poems',
      icon: BookOpen,
      description: 'Verses that capture fleeting moments and eternal truths'
    },
    {
      name: 'Blogs',
      path: '/blogs',
      icon: Newspaper,
      description: 'Personal reflections on life, culture, and creativity'
    },
    {
      name: 'Articles',
      path: '/articles',
      icon: FileText,
      description: 'In-depth explorations of ideas and observations'
    },
    {
      name: 'Movie Reviews',
      path: '/reviews',
      icon: Film,
      description: 'Critical analysis of cinema and storytelling'
    },
    {
      name: 'Top Picks',
      path: '/top-picks',
      icon: Star,
      description: 'Curated selections of exceptional works'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Aarner - Exploring human experience through words</title>
        <meta name="description" content="A literary portfolio featuring poems, blogs, articles, movie reviews, and curated selections exploring the depths of human experience through thoughtful writing." />
      </Helmet>

      <Header />

      <main>
        {/* Hero Section */}
        <HeroSection
          backgroundImage="https://images.unsplash.com/photo-1559143255-903e3c79ad5d"
          title="Aarner"
          subtitle="Exploring the depths of human experience through words"
          ctaText="Discover my story"
          ctaLink="/about"
          overlayOpacity={0.65}
        />

        {/* Categories Section */}
        <section className="py-20 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="mb-4">Explore by category</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Browse through different forms of expression, each offering a unique lens on the world
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {categories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <motion.div
                    key={category.path}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Link to={category.path}>
                      <div className="group bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full border border-border">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                            <Icon size={28} />
                          </div>
                          <div className="flex-grow">
                            <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                              {category.name}
                            </h3>
                            <p className="text-muted-foreground leading-relaxed">
                              {category.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Featured Top Pick */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12"
            >
              <Link to="/top-picks">
                <div className="bg-accent/10 border-2 border-accent rounded-2xl p-8 hover:bg-accent/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
                  <div className="flex items-center gap-3 mb-3">
                    <Star className="text-accent" size={24} />
                    <span className="text-sm font-semibold text-accent uppercase tracking-wider">
                      Featured Collection
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-2">
                    Discover my top picks
                  </h3>
                  <p className="text-muted-foreground">
                    A carefully curated selection of exceptional works that have shaped my perspective
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default HomePage;