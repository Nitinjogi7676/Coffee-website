import React from 'react';

const InputField = ({ type = 'text', placeholder, className = '', ...props }) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={`input w-full ${className}`}
      {...props}
    />
  );
};

export default InputField;
