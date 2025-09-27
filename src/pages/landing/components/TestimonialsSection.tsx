import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import Card from '../../../components/ui/Card';
import Rating from '../../../components/ui/Rating';

const testimonials = [
  {
    quote: "BiteWise has revolutionized how we manage our kitchen surplus. We've reduced our waste by 40% and are now supporting local NGOs. It's a win-win.",
    name: 'Aisha Khan',
    title: 'University Caterer',
    avatar: 'https://i.pravatar.cc/150?img=1',
    rating: 5,
  },
  {
    quote: "As an NGO, finding consistent food donations was a constant struggle. With BiteWise, we get real-time alerts and can easily schedule pickups. It has been a game-changer for our community kitchen.",
    name: 'David Chen',
    title: 'NGO Manager',
    avatar: 'https://i.pravatar.cc/150?img=2',
    rating: 5,
  },
  {
    quote: "It feels great to know that my feedback on meals actually helps reduce waste. The platform is easy to use and makes me feel part of the solution.",
    name: 'Priya Sharma',
    title: 'University Student',
    avatar: 'https://i.pravatar.cc/150?img=3',
    rating: 4,
  },
];

const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What Our Partners Say</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Real stories from the people and organizations making a difference with BiteWise.
          </p>
        </motion.div>

        <div className="mt-16 grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Card variant="elevated" padding="lg" className="h-full flex flex-col">
                <div className="flex-grow">
                  <p className="text-gray-600 italic">"{testimonial.quote}"</p>
                </div>
                <div className="mt-6 flex items-center">
                  <img src={testimonial.avatar} alt={testimonial.name} className="h-12 w-12 rounded-full object-cover" />
                  <div className="ml-4">
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.title}</p>
                  </div>
                  <div className="ml-auto">
                    <Rating value={testimonial.rating} readonly size="sm" />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
