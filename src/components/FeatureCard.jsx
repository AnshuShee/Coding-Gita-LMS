import React from 'react';

const FeatureCard = ({ title, description }) => {
  return (
    <div className="bg-[#09090b] border border-zinc-800 rounded-2xl p-8 w-full transition-all duration-300 hover:border-zinc-700 hover:bg-[#111113] group shadow-sm">
      <h3 className="text-white text-xl font-bold mb-3 group-hover:text-zinc-200 transition-colors">
        {title}
      </h3>
      
      <p className="text-zinc-500 text-sm leading-relaxed group-hover:text-zinc-400 transition-colors">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;