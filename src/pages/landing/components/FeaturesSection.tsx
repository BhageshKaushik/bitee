import React from 'react';
import { Radar, Share2, MessageSquare, BarChart, Users, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <Radar className="h-8 w-8 text-primary-600" />,
    title: 'Real-time Tracking',
    description: 'Monitor waste levels and collection statuses with live updates across the platform.',
  },
  {
    icon: <Share2 className="h-8 w-8 text-primary-600" />,
    title: 'Smart Matching',
    description: 'Our algorithm intelligently pairs waste types with the most appropriate consumers.',
  },
  {
    icon: <MessageSquare className="h-8 w-8 text-primary-600" />,
    title: 'Feedback System',
    description: 'Students provide valuable feedback on food quality, helping providers optimize menus.',
  },
  {
    icon: <BarChart className="h-8 w-8 text-primary-600" />,
    title: 'Analytics & Reports',
    description: 'Visualize waste patterns and track your environmental impact with detailed dashboards.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary-600" />,
    title: 'Multi-Role System',
    description: 'Dedicated dashboards and features tailored for Providers, Students, and Consumers.',
  },
  {
    icon: <Bell className="h-8 w-8 text-primary-600" />,
    title: 'Instant Notifications',
    description: 'Receive immediate alerts for new waste listings, collection updates, and feedback.',
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Key Features</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Powerful tools designed to streamline waste management and maximize impact.
          </p>
        </motion.div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-soft hover:shadow-medium transition-shadow"
            >
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary-100 mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
              <p className="mt-2 text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
