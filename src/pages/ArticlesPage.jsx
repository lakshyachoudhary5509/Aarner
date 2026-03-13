import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import ContentCard from '../components/ContentCard.jsx';
import CategoryNav from '../components/CategoryNav.jsx';

const ArticlesPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['Literature', 'Philosophy', 'Society', 'Art'];

  const articles = [
    {
      title: 'The enduring relevance of Virginia Woolf',
      excerpt: 'Nearly a century after her death, Virginia Woolf\'s exploration of consciousness and the interior life remains startlingly contemporary. Her stream-of-consciousness technique opened new possibilities for narrative.',
      date: 'Mar 1, 2026',
      category: 'Literature',
      slug: '/articles/virginia-woolf-relevance'
    },
    {
      title: 'Solitude versus loneliness in modern life',
      excerpt: 'We often conflate solitude with loneliness, yet they are fundamentally different experiences. One is chosen, the other imposed. Understanding this distinction is crucial in our hyperconnected age.',
      date: 'Feb 12, 2026',
      category: 'Philosophy',
      slug: '/articles/solitude-versus-loneliness'
    },
    {
      title: 'The death of the third place',
      excerpt: 'Ray Oldenburg\'s concept of the "third place" - spaces beyond home and work where community forms - is disappearing from American life. What are we losing, and can we reclaim it?',
      date: 'Jan 25, 2026',
      category: 'Society',
      slug: '/articles/death-of-third-place'
    },
    {
      title: 'Minimalism in Japanese aesthetics',
      excerpt: 'The Japanese concept of "ma" - the space between things - teaches us that emptiness is not absence but presence. This principle has profound implications for how we approach art and life.',
      date: 'Jan 10, 2026',
      category: 'Art',
      slug: '/articles/japanese-minimalism'
    },
    {
      title: 'Reading in the age of distraction',
      excerpt: 'Deep reading requires sustained attention, a commodity increasingly scarce in our fragmented digital landscape. How do we preserve this essential practice in an age designed to interrupt?',
      date: 'Dec 22, 2025',
      category: 'Literature',
      slug: '/articles/reading-age-distraction'
    },
    {
      title: 'The ethics of attention',
      excerpt: 'Where we direct our attention is not merely a personal choice but an ethical decision. In a world competing for our focus, choosing what to attend to becomes an act of resistance.',
      date: 'Dec 5, 2025',
      category: 'Philosophy',
      slug: '/articles/ethics-of-attention'
    }
  ];

  const filteredArticles = activeCategory === 'all' 
    ? articles 
    : articles.filter(article => article.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>{`Articles - Aarner`}</title>
        <meta name="description" content="In-depth explorations of literature, philosophy, society, and art. Critical essays examining ideas and cultural phenomena." />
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
            <h1 className="mb-4">Articles</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              In-depth explorations of ideas and observations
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

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article, index) => (
              <ContentCard
                key={article.slug}
                title={article.title}
                excerpt={article.excerpt}
                date={article.date}
                category={article.category}
                slug={article.slug}
                index={index}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredArticles.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center py-16"
            >
              <p className="text-lg text-muted-foreground">
                No articles found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ArticlesPage;