import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import ContentCard from '../components/ContentCard.jsx';
import CategoryNav from '../components/CategoryNav.jsx';

const PoemsPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['Nature', 'Love', 'Existential', 'Urban Life'];

  const poems = [
    {
      title: 'Autumn whispers',
      excerpt: 'The leaves fall like memories, each one a moment suspended in amber light, drifting slowly toward the earth where they will rest and transform.',
      date: 'Feb 28, 2026',
      category: 'Nature',
      slug: '/poems/autumn-whispers'
    },
    {
      title: 'Between heartbeats',
      excerpt: 'In the space between one breath and the next, I found you waiting, patient as the dawn, inevitable as the tide that pulls the shore.',
      date: 'Feb 14, 2026',
      category: 'Love',
      slug: '/poems/between-heartbeats'
    },
    {
      title: 'The weight of being',
      excerpt: 'We carry ourselves through days like stones in pockets, feeling the heft of existence, the gravity of consciousness, the burden of knowing we know.',
      date: 'Jan 22, 2026',
      category: 'Existential',
      slug: '/poems/weight-of-being'
    },
    {
      title: 'Subway sonnets',
      excerpt: 'Underground rivers of humanity flow through concrete veins, each face a story, each silence a symphony of unspoken dreams and quiet desperation.',
      date: 'Jan 8, 2026',
      category: 'Urban Life',
      slug: '/poems/subway-sonnets'
    },
    {
      title: 'Morning ritual',
      excerpt: 'Coffee steam rises like prayers to forgotten gods, the ritual of waking, of becoming human again after the small death of sleep.',
      date: 'Dec 19, 2025',
      category: 'Urban Life',
      slug: '/poems/morning-ritual'
    },
    {
      title: 'Ocean memory',
      excerpt: 'The sea remembers everything we have forgotten, holds our ancient history in its depths, whispers secrets in the language of waves.',
      date: 'Nov 30, 2025',
      category: 'Nature',
      slug: '/poems/ocean-memory'
    }
  ];

  const filteredPoems = activeCategory === 'all' 
    ? poems 
    : poems.filter(poem => poem.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>{`Poems - Aarner`}</title>
        <meta name="description" content="A collection of poems exploring nature, love, existence, and urban life through carefully crafted verses and vivid imagery." />
      </Helmet>

      <Header />

      <main className="min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="mb-4">Poems</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Verses that capture fleeting moments and eternal truths
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <CategoryNav
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </motion.div>

          {/* Poems Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPoems.map((poem, index) => (
              <ContentCard
                key={poem.slug}
                title={poem.title}
                excerpt={poem.excerpt}
                date={poem.date}
                category={poem.category}
                slug={poem.slug}
                index={index}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredPoems.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center py-16"
            >
              <p className="text-lg text-muted-foreground">
                No poems found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default PoemsPage;