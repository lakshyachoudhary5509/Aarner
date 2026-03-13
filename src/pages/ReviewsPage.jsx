import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import ContentCard from '../components/ContentCard.jsx';
import CategoryNav from '../components/CategoryNav.jsx';

const ReviewsPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['Drama', 'Documentary', 'Foreign', 'Classic'];

  const reviews = [
    {
      title: 'Past Lives: The weight of what might have been',
      excerpt: 'Celine Song\'s debut feature is a masterclass in restraint, exploring the space between what we choose and what we leave behind. Every frame aches with unspoken longing.',
      date: 'Mar 8, 2026',
      category: 'Drama',
      slug: '/reviews/past-lives'
    },
    {
      title: 'The Act of Killing: Confronting evil through performance',
      excerpt: 'Joshua Oppenheimer\'s documentary asks perpetrators of genocide to reenact their crimes. The result is a disturbing meditation on memory, guilt, and the human capacity for self-deception.',
      date: 'Feb 20, 2026',
      category: 'Documentary',
      slug: '/reviews/act-of-killing'
    },
    {
      title: 'Drive My Car: The long road to understanding',
      excerpt: 'Ryusuke Hamaguchi adapts Murakami with patience and precision, creating a three-hour meditation on grief, art, and the impossibility of truly knowing another person.',
      date: 'Feb 6, 2026',
      category: 'Foreign',
      slug: '/reviews/drive-my-car'
    },
    {
      title: 'Tokyo Story: The quiet devastation of time',
      excerpt: 'Ozu\'s 1953 masterpiece remains the definitive film about aging, family, and the inevitable drift between generations. Its simplicity conceals profound emotional depth.',
      date: 'Jan 18, 2026',
      category: 'Classic',
      slug: '/reviews/tokyo-story'
    },
    {
      title: 'Anatomy of a Fall: Truth in the margins',
      excerpt: 'Justine Triet\'s Palme d\'Or winner uses the framework of a courtroom drama to explore the unknowability at the heart of even our most intimate relationships.',
      date: 'Dec 30, 2025',
      category: 'Drama',
      slug: '/reviews/anatomy-of-fall'
    },
    {
      title: 'Close-Up: Reality as performance',
      excerpt: 'Abbas Kiarostami blurs the line between documentary and fiction, creating a film about cinema itself and the human need to be seen, to be someone other than ourselves.',
      date: 'Dec 15, 2025',
      category: 'Foreign',
      slug: '/reviews/close-up'
    }
  ];

  const filteredReviews = activeCategory === 'all' 
    ? reviews 
    : reviews.filter(review => review.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>{`Movie Reviews - Aarner`}</title>
        <meta name="description" content="Critical analysis of cinema and storytelling. Reviews exploring narrative, performance, and the art of filmmaking." />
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
            <h1 className="mb-4">Movie Reviews</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Critical analysis of cinema and storytelling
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

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredReviews.map((review, index) => (
              <ContentCard
                key={review.slug}
                title={review.title}
                excerpt={review.excerpt}
                date={review.date}
                category={review.category}
                slug={review.slug}
                index={index}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredReviews.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center py-16"
            >
              <p className="text-lg text-muted-foreground">
                No reviews found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ReviewsPage;