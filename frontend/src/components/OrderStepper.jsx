import React from 'react';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';

const OrderStepper = ({ currentStatus }) => {
  const steps = [
    { label: 'Pending', icon: Clock },
    { label: 'Packed', icon: Package },
    { label: 'Shipped', icon: Truck },
    { label: 'Delivered', icon: CheckCircle }
  ];

  const currentIndex = steps.findIndex(s => s.label === currentStatus);

  return (
    <div className="w-full flex items-center mt-2 px-2 md:px-8">
      {steps.map((step, index) => {
        const isActive = index <= currentIndex;
        const isLast = index === steps.length - 1;
        const Icon = step.icon;

        return (
          <div key={step.label} className={`flex items-center ${isLast ? '' : 'flex-1'}`}>
            <div className="relative flex flex-col items-center">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center border-4 z-10 transition-colors duration-500
                  ${isActive ? 'bg-[#6B3E26] border-[#6B3E26] text-white shadow-lg shadow-[#6B3E26]/30' : 'bg-white border-gray-200 text-gray-400'}`}
              >
                <Icon size={18} strokeWidth={2.5} />
              </div>
              <span 
                className={`absolute top-12 text-xs font-bold font-sans tracking-wide whitespace-nowrap transition-colors duration-500
                  ${isActive ? 'text-[#1A1A1A]' : 'text-gray-400'}`}
              >
                {step.label}
              </span>
            </div>
            {!isLast && (
              <div className="flex-1 h-1.5 mx-2 md:mx-4 rounded-full bg-gray-200 relative overflow-hidden">
                <div 
                  className={`absolute top-0 left-0 h-full bg-[#6B3E26] transition-all duration-700 ease-in-out`}
                  style={{ width: index < currentIndex ? '100%' : '0%' }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default OrderStepper;
