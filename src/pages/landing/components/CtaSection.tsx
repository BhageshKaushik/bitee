import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import { ROUTES } from '../../../constants';
import { motion } from 'framer-motion';

const CtaSection: React.FC = () => {
  return (
    <section className="bg-primary-600 text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-6 py-20 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold">
          Join the Movement to End Food Waste
        </h2>
        <p className="mt-4 text-lg text-primary-100 max-w-2xl mx-auto">
          Whether you're a provider, a student, or a consumer, you have a role to play. 
          Sign up today and become part of the solution.
        </p>
        <div className="mt-8">
          <Link to={ROUTES.REGISTER}>
            <Button size="xl" variant="secondary">
              Sign Up Now
            </Button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default CtaSection;
