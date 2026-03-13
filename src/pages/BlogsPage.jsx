import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import ContentCard from '../components/ContentCard.jsx';
import CategoryNav from '../components/CategoryNav.jsx';

const BlogsPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['Personal', 'Culture', 'Writing', 'Travel'];

  const blogs = [
    {
      title: 'On the practice of daily writing',
      excerpt: 'Every morning, before the world intrudes with its demands and distractions, I sit with a blank page. This ritual has taught me more about discipline than any formal instruction ever could.',
      date: 'Mar 5, 2026',
      category: 'Writing',
      slug: '/blogs/daily-writing-practice'
    },
    {
      title: 'Finding silence in a noisy world',
      excerpt: 'We live in an age of constant noise, where silence has become a luxury rather than a natural state. Yet it is in silence that we find the space to think, to feel, to simply be.',
      date: 'Feb 18, 2026',
      category: 'Personal',
      slug: '/blogs/finding-silence'
    },
    {
      title: 'The architecture of memory',
      excerpt: 'Walking through my childhood neighborhood after twenty years, I discovered that memory is not a photograph but a living thing, constantly reconstructing itself from fragments and feelings.',
      date: 'Feb 3, 2026',
      category: 'Personal',
      slug: '/blogs/architecture-of-memory'
    },
    {
      title: 'Coffee shops as creative spaces',
      excerpt: 'There is something about the ambient noise of a coffee shop that creates the perfect environment for creative work. Not too quiet, not too loud, just the right amount of human presence.',
      date: 'Jan 15, 2026',
      category: 'Culture',
      slug: '/blogs/coffee-shops-creative-spaces'
    },
    {
      title: 'Notes from Kyoto',
      excerpt: 'In the ancient temples of Kyoto, I learned that beauty does not need to announce itself. It can exist quietly, patiently, waiting for those who take the time to truly see.',
      date: 'Dec 28, 2025',
      category: 'Travel',
      slug: '/blogs/notes-from-kyoto'
    },
    {
      title: 'The art of revision',
      excerpt: 'Writing is rewriting. This truth, simple yet profound, has shaped my entire approach to the craft. The first draft is just the beginning of a conversation with yourself.',
      date: 'Dec 10, 2025',
      category: 'Writing',
      slug: '/blogs/art-of-revision'
    }
  ];

  const filteredBlogs = activeCategory === 'all' 
    ? blogs 
    : blogs.filter(blog => blog.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>{`Blogs - Aarner`}</title>
        <meta name="description" content="Personal reflections on writing, culture, travel, and the art of living with intention. Essays exploring creativity and human experience." />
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
            <h1 className="mb-4">Blogs</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Personal reflections on life, culture, and creativity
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

          {/* Blogs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog, index) => (
              <ContentCard
                key={blog.slug}
                title={blog.title}
                excerpt={blog.excerpt}
                date={blog.date}
                category={blog.category}
                slug={blog.slug}
                index={index}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredBlogs.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center py-16"
            >
              <p className="text-lg text-muted-foreground">
                No blog posts found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default BlogsPage;