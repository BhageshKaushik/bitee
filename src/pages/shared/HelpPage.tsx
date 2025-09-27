import React from 'react';
import Card from '../../components/ui/Card';
import { LifeBuoy } from 'lucide-react';

const HelpPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <Card padding="lg">
        <div className="flex items-center mb-6">
          <LifeBuoy className="h-10 w-10 text-primary-500 mr-4" />
          <h1 className="text-4xl font-bold text-gray-900">Help & Support</h1>
        </div>
        <p className="text-lg text-gray-600 mb-8">
          Find answers to common questions and get in touch with our support team.
        </p>
        
        <div className="space-y-6">
            <details className="p-4 border rounded-lg">
                <summary className="font-medium cursor-pointer">How do I register as a provider?</summary>
                <p className="mt-2 text-gray-600">To register as a provider, select the 'Provider' role on the registration page and fill in your institution's details.</p>
            </details>
            <details className="p-4 border rounded-lg">
                <summary className="font-medium cursor-pointer">How can I report food waste?</summary>
                <p className="mt-2 text-gray-600">As a student or provider, you can report waste through your dashboard using the 'Report Waste' feature.</p>
            </details>
             <details className="p-4 border rounded-lg">
                <summary className="font-medium cursor-pointer">How do I request waste as a consumer?</summary>
                <p className="mt-2 text-gray-600">Navigate to the marketplace from your consumer dashboard, browse available listings, and click 'Request' on items you wish to collect.</p>
            </details>
        </div>

        <div className="mt-12 text-center">
            <h3 className="text-xl font-semibold">Still need help?</h3>
            <p className="text-gray-600 mt-2">Contact us at <a href="mailto:support@bitewise.app" className="text-primary-600">support@bitewise.app</a></p>
        </div>
      </Card>
    </div>
  );
};

export default HelpPage;
