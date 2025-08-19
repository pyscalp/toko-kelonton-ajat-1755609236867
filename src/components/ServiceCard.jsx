import React from 'react';
import Card from './Card';
import { CheckCircle } from 'lucide-react';

function ServiceCard({ service }) {
  return (
    <Card className="text-center p-8">
      <div className="flex justify-center mb-4">
        <service.icon size={48} className="text-primary" />
      </div>
      <h3 className="text-2xl font-bold text-dark mb-3">{service.title}</h3>
      <p className="text-text mb-4">{service.description}</p>
      <ul className="text-left space-y-2 text-sm text-gray-600">
        {service.features.map((feature, index) => (
          <li key={index} className="flex items-center">
            <CheckCircle size={18} className="text-primary mr-2 flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default ServiceCard;