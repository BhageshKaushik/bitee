import React from 'react';
import { FileText, Share2, Truck } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: <FileText className="h-10 w-10 text-primary-600" />,
    title: 'Report Waste',
    description: 'Providers easily report surplus food and waste through our intuitive platform, specifying type, quantity, and condition.',
  },
  {
    icon: <Share2 className="h-10 w-10 text-primary-600" />,
    title: 'Get Matched',
    description: 'Our smart algorithm instantly notifies and matches the available waste with the most suitable consumers, like NGOs and composters.',
  },
  {
    icon: <Truck className="h-10 w-10 text-primary-600" />,
    title: 'Collect & Repurpose',
    description: 'Consumers schedule and collect the food waste, ensuring it gets repurposed efficiently, reducing landfill and feeding communities.',
  },
];

const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">How BiteWise Works</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            A simple, three-step process to transform food waste management.
          </p>
        </motion.div>

        <div className="mt-16 grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-primary-100 mb-6">
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
              <p className="mt-2 text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
