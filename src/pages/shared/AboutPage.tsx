import React from 'react';
import Card from '../../components/ui/Card';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <Card padding="lg">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About BiteWise</h1>
        <p className="text-lg text-gray-600 mb-6">
          Our mission is to create a circular economy around food waste, turning a global problem into a sustainable opportunity.
        </p>
        <div className="prose prose-lg max-w-none">
          <p>
            BiteWise is a comprehensive three-end web platform designed to tackle food waste management by connecting food providers (messes, hotels, and canteens), students, and consumers (NGOs, food banks, composting facilities, and industrial users). The platform enables efficient tracking, feedback, and redistribution of food waste through intelligent categorization of edible and non-edible waste streams.
          </p>
          <p>
            We believe that technology can be a powerful force for good. By providing real-time data, facilitating communication, and creating a transparent marketplace, we empower communities to make a tangible impact on food waste reduction.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default AboutPage;
