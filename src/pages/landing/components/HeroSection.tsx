import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import { ROUTES } from '../../../constants';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  return (
    <section className="bg-primary-50/50 pt-24 md:pt-32 pb-12">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center md:text-left"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Turn Food Waste into{' '}
            <span className="text-primary-600">valuable resources.</span>
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-xl mx-auto md:mx-0">
            BiteWise is a comprehensive web platform that connects food providers, students, and consumers to tackle food waste management efficiently.
          </p>
          <div className="mt-8 flex justify-center md:justify-start space-x-4">
            <Link to={ROUTES.REGISTER}>
              <Button size="lg" variant="primary">Get Started</Button>
            </Link>
            <a href="#how-it-works" onClick={(e) => { e.preventDefault(); document.querySelector('#how-it-works')?.scrollIntoView({ behavior: 'smooth' }); }}>
              <Button size="lg" variant="outline">Learn More</Button>
            </a>
          </div>
        </motion.div>

        {/* Image Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <img 
            src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/228B22/FFFFFF?text=BiteWise\nIllustration"
            alt="Illustration of food waste being repurposed"
            className="rounded-xl shadow-strong"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
