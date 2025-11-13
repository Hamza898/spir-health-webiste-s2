import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import React from 'react'

function FeatureArticals() {
  const articles = [
    {
      id: 1,
      title: 'Unlocking Human Potential: Jesse Agbotse and Spir Health',
      description: 'In the bustling heart of innovation and health technology, Jesse “Sharq” Agbotse, a name synonymous with resilience...',
      date: 'March 15, 2024',
      href:'https://theblackmancan.org/unlocking-human-potential-jesse-agbotse-and-spir-health/',
      category: 'Motivation',
      image:'/images/artical-1.jpeg'
    },
    {
      id: 2,
      title: 'SPiR Health: Technology in a New Renaissance...',
      description: 'I had the pleasure of interviewing Jesse Agbotse, who is popularly known as "Coach Shark" or just simply "Shark" for short...',
      date: 'April 22, 2024',
      href:"https://medium.com/strtupboost/spir-health-technology-in-a-new-renaissance-unveiling-the-vision-with-jesse-coach-shark-ebe936408255",
      category: 'Technology',
      image:'/images/artical-2.jpg'
    }
  ]

  return (
    <div className="relative min-h-screen lg:mx-auto flex flex-col gap-40 max-w-[1400px]">
      <Navigation />
      
      <div className="flex flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Feature Articles</h1>
          <p className="text-muted-foreground">Insights, tips, and strategies for elite performance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((article) => (
            <Card key={article.id} className="transition-all hover:shadow-lg overflow-hidden flex flex-col h-full group">
              {article.image && (
                <a 
                  href={article.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="relative w-full aspect-video overflow-hidden bg-muted/50 rounded-t-lg block cursor-pointer"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      console.error('Failed to load image:', article.image);
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.classList.add('bg-gradient-to-br', 'from-muted', 'to-muted/50');
                        parent.innerHTML = '<div class="flex items-center justify-center h-full text-muted-foreground">Image not available</div>';
                      }
                    }}
                    onLoad={() => {
                      console.log('Image loaded successfully:', article.image);
                    }}
                  />
                </a>
              )}
              <CardHeader className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                    {article.category}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {article.date}
                  </span>
                </div>
                <CardTitle className="text-xl font-semibold">
                  {article.title}
                </CardTitle>
                <CardDescription className="text-sm mt-2">
                  {article.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <a 
                  href={article.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
                >
                  Read More →
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default FeatureArticals
