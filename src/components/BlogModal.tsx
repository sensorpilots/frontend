import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, BookOpen } from 'lucide-react';
import img1 from '../assets/icons/Industrial AI Trends_ Predictive Maintenance in 2026.png';
import img2 from '../assets/icons/Building Resilient Sensor Networks for Smart Factories.png';
import img3 from '../assets/icons/Predictive Maintenance Strategies That Cut Downtime by 40 Percent.png';
import img4 from '../assets/icons/Sensor Analytics Best Practices for Heavy Industry.png';
import img5 from '../assets/icons/The Future of Machine Health Monitoring with AI Prompt.png';
import img6 from '../assets/icons/Root Cause Detection_ From Alert to Resolution.png';
import img7 from '../assets/icons/Energy Sector Digital Transformation with Sensor AI.png';
import img8 from '../assets/icons/Automotive Production Line Intelligence.png';
import img9 from '../assets/icons/Anomaly Detection at Scale_ Lessons from 100K Sensors.png';
import img10 from '../assets/icons/The Economics of Predictive Maintenance_ A 2026 Report.png';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  image?: string;
}

const blogImages: Record<string, string> = {
  'Industrial AI Trends_ Predictive Maintenance in 2026.png': img1,
  'Building Resilient Sensor Networks for Smart Factories.png': img2,
  'Predictive Maintenance Strategies That Cut Downtime by 40 Percent.png': img3,
  'Sensor Analytics Best Practices for Heavy Industry.png': img4,
  'The Future of Machine Health Monitoring with AI Prompt.png': img5,
  'Root Cause Detection_ From Alert to Resolution.png': img6,
  'Energy Sector Digital Transformation with Sensor AI.png': img7,
  'Automotive Production Line Intelligence.png': img8,
  'Anomaly Detection at Scale_ Lessons from 100K Sensors.png': img9,
  'The Economics of Predictive Maintenance_ A 2026 Report.png': img10,
};

interface BlogModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export default function BlogModal({ post, onClose }: BlogModalProps) {
  useEffect(() => {
    if (post) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [post]);

  return (
    <AnimatePresence>
      {post && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-xl border border-white/10 bg-background/95 backdrop-blur-xl p-8 shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-soft-industrial-gray hover:text-text-primary transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono text-industrial-copper px-2 py-1 rounded bg-industrial-copper/10">
                {post.category}
              </span>
              <div className="flex items-center gap-1 text-xs text-soft-industrial-gray">
                <Clock className="w-3 h-3" />
                {post.readTime}
              </div>
            </div>

            <h2 className="font-heading font-bold text-2xl md:text-3xl text-text-primary mb-4 leading-tight">
              {post.title}
            </h2>

            <div className="flex items-center gap-1 text-sm text-soft-industrial-gray mb-6">
              <Calendar className="w-4 h-4" />
              {post.date}
            </div>

            {post.image && blogImages[post.image] && (
              <div className="w-full h-48 sm:h-64 rounded-lg mb-6 overflow-hidden bg-white/[0.03] flex items-center justify-center">
                <img
                  src={blogImages[post.image]}
                  alt={post.title}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
            )}

            <div className="h-px bg-white/10 mb-6" />

            <div className="prose prose-invert max-w-none">
              {post.content.split('\n\n').map((paragraph, i) => (
                <p key={i} className="text-sm text-text-primary/80 leading-relaxed mb-4 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
