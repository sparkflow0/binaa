import React from 'react';
import { CheckCircle2, Truck, User } from 'lucide-react';

const Features = () => (
  <section className="py-12 bg-white border-t border-gray-100">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="p-6">
          <div className="w-16 h-16 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={32} />
          </div>
          <h3 className="font-bold text-lg mb-2">Verified Vendors</h3>
          <p className="text-gray-500 text-sm">We ensure all suppliers on our platform are licensed and verified for quality assurance.</p>
        </div>
        <div className="p-6">
          <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Truck size={32} />
          </div>
          <h3 className="font-bold text-lg mb-2">Logistics Support</h3>
          <p className="text-gray-500 text-sm">Integrated delivery solutions for heavy machinery and bulk construction materials.</p>
        </div>
        <div className="p-6">
          <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <User size={32} />
          </div>
          <h3 className="font-bold text-lg mb-2">Expert Consultation</h3>
          <p className="text-gray-500 text-sm">Book consultations with engineers, architects, and interior designers directly.</p>
        </div>
      </div>
    </div>
  </section>
);

export default Features;
