import React, { useState } from 'react';

const QuantitySelector = ({ initial = 1, onChange }) => {
  const [qty, setQty] = useState(initial);

  const handleDecrease = () => {
    if (qty > 1) {
      setQty(qty - 1);
      if (onChange) onChange(qty - 1);
    }
  };

  const handleIncrease = () => {
    setQty(qty + 1);
    if (onChange) onChange(qty + 1);
  };

  return (
    <div className="flex items-center border border-[#333333] bg-[#0A0A0A] rounded-md overflow-hidden shadow-sm">
      <button onClick={handleDecrease} className="w-10 h-10 flex items-center justify-center bg-[#1F1F1F] hover:bg-white hover:text-black transition-colors font-medium text-lg text-white">-</button>
      <div className="w-12 h-10 flex items-center justify-center text-sm font-bold border-x border-[#333333] text-white tracking-widest">{qty}</div>
      <button onClick={handleIncrease} className="w-10 h-10 flex items-center justify-center bg-[#1F1F1F] hover:bg-white hover:text-black transition-colors font-medium text-lg text-white">+</button>
    </div>
  );
};

export default QuantitySelector;
