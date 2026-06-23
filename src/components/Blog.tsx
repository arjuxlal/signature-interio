import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: "The Return of Natural Light in Modern Interiors",
    date: "Oct 12, 2023",
    category: "Trends",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    title: "A Guide to Scandinavian Minimalism in Tropical Climates",
    date: "Sep 28, 2023",
    category: "Architecture",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1598928506311-c9514e18aa0a?auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    title: "Smart Home Integration: Seamless and Invisible",
    date: "Aug 15, 2023",
    category: "Guide",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80"
  }
];

export default function Blog() {
  return (
    <section id="blog" className="py-24 md:py-32 bg-bg-main relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="pill-badge"
            >
              Insights
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-heading font-bold text-text-main"
            >
              Design Journal
            </motion.h2>
          </div>
          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="#" 
            className="text-text-main font-semibold hover:text-accent transition-colors flex items-center pb-2"
          >
            View all articles <ArrowUpRight size={18} className="ml-1" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer flex flex-col h-full"
            >
              <div className="relative h-64 overflow-hidden rounded-2xl mb-6 shadow-sm border border-slate-100">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-text-main">
                  {post.category}
                </div>
              </div>
              
              <div className="flex items-center space-x-3 mb-3 text-xs font-medium text-text-muted">
                <span>{post.date}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                <span>{post.readTime}</span>
              </div>
              
              <h3 className="text-xl font-bold text-text-main mb-4 group-hover:text-accent transition-colors duration-300 line-clamp-2">
                {post.title}
              </h3>
              
              <div className="mt-auto pt-4 inline-flex items-center font-semibold text-text-main group-hover:text-accent transition-colors">
                Read Article <ArrowUpRight size={16} className="ml-1 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
