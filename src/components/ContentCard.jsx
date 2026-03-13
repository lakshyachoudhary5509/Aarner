import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const ContentCard = ({ title, excerpt, date, category, slug, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="h-full flex flex-col shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-2xl">
        <CardHeader>
          <div className="flex items-center justify-between mb-3">
            <Badge variant="secondary" className="text-xs font-medium">
              {category}
            </Badge>
            <span className="text-sm text-muted-foreground">
              {date}
            </span>
          </div>
          <CardTitle className="text-xl md:text-2xl leading-snug">
            {title}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-grow">
          <CardDescription className="text-base leading-relaxed">
            {excerpt}
          </CardDescription>
        </CardContent>
        
        <CardFooter className="mt-auto">
          <Link to={slug} className="w-full">
            <Button 
              variant="outline" 
              className="w-full group transition-all duration-200 hover:bg-primary hover:text-primary-foreground active:scale-[0.98]"
            >
              Read more
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default ContentCard;