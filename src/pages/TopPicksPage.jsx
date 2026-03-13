import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Star, BookOpen, Film, Headphones, Palette } from 'lucide-react';

const TopPicksPage = () => {
  const picks = [
    {
      category: 'Books',
      icon: BookOpen,
      items: [
        {
          title: 'The Rings of Saturn',
          author: 'W.G. Sebald',
          description: 'A haunting meditation on memory, history, and decay disguised as a walking tour of coastal England.'
        },
        {
          title: 'Dept. of Speculation',
          author: 'Jenny Offill',
          description: 'A fragmentary novel about marriage and motherhood that captures the texture of a life in brilliant, precise shards.'
        },
        {
          title: 'The Argonauts',
          author: 'Maggie Nelson',
          description: 'An genre-defying exploration of love, identity, and family that reads like a conversation with a brilliant friend.'
        }
      ]
    },
    {
      category: 'Films',
      icon: Film,
      items: [
        {
          title: 'In the Mood for Love',
          author: 'Wong Kar-wai',
          description: 'A masterpiece of restraint and longing, where what remains unspoken carries more weight than any confession.'
        },
        {
          title: 'Stalker',
          author: 'Andrei Tarkovsky',
          description: 'A philosophical journey through a mysterious zone that becomes a meditation on faith, desire, and human nature.'
        },
        {
          title: 'Chungking Express',
          author: 'Wong Kar-wai',
          description: 'Two love stories in neon-lit Hong Kong that capture the beautiful randomness of urban life and connection.'
        }
      ]
    },
    {
      category: 'Music',
      icon: Headphones,
      items: [
        {
          title: 'A Love Supreme',
          author: 'John Coltrane',
          description: 'A spiritual journey in four parts that transcends jazz to become something approaching prayer.'
        },
        {
          title: 'The Köln Concert',
          author: 'Keith Jarrett',
          description: 'An entirely improvised solo piano performance that captures lightning in a bottle, never to be repeated.'
        },
        {
          title: 'For Emma, Forever Ago',
          author: 'Bon Iver',
          description: 'Recorded in isolation in a Wisconsin cabin, an album that turns loneliness into something beautiful and universal.'
        }
      ]
    },
    {
      category: 'Art',
      icon: Palette,
      items: [
        {
          title: 'Rothko Chapel',
          author: 'Mark Rothko',
          description: 'Fourteen paintings in a sacred space in Houston, creating an environment for contemplation and transcendence.'
        },
        {
          title: 'The Weather Project',
          author: 'Olafur Eliasson',
          description: 'An artificial sun in the Tate Modern that transformed the museum into a gathering place for collective experience.'
        },
        {
          title: 'Spiral Jetty',
          author: 'Robert Smithson',
          description: 'A massive earthwork in Utah\'s Great Salt Lake that exists in dialogue with time, nature, and entropy.'
        }
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>{`Top Picks - Aarner`}</title>
        <meta name="description" content="Curated selections of exceptional books, films, music, and art that have shaped my perspective and understanding of the world." />
      </Helmet>

      <Header />

      <main className="min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Star className="text-accent" size={32} />
              <h1 className="mb-0">Top Picks</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A carefully curated selection of exceptional works that have shaped my perspective
            </p>
          </motion.div>

          {/* Picks by Category */}
          <div className="space-y-16">
            {picks.map((category, categoryIndex) => {
              const Icon = category.icon;
              return (
                <motion.section
                  key={category.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                >
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary">
                      <Icon size={28} />
                    </div>
                    <h2 className="mb-0">{category.category}</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.items.map((item, itemIndex) => (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: itemIndex * 0.1 }}
                      >
                        <Card className="h-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-2xl">
                          <CardHeader>
                            <CardTitle className="text-xl leading-snug">
                              {item.title}
                            </CardTitle>
                            <CardDescription className="text-sm font-medium text-primary">
                              {item.author}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <p className="text-base leading-relaxed text-muted-foreground">
                              {item.description}
                            </p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.section>
              );
            })}
          </div>

          {/* Closing Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20"
          >
            <Card className="bg-accent/10 border-2 border-accent rounded-2xl shadow-lg">
              <CardContent className="p-8 text-center">
                <p className="text-base leading-relaxed max-w-2xl mx-auto">
                  These selections represent works that have fundamentally changed how I see the world. 
                  They are not necessarily the "best" in any objective sense, but they are the ones that 
                  have stayed with me, that I return to again and again, finding new layers with each encounter.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default TopPicksPage;