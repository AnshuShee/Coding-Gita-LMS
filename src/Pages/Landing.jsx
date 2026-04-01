import React from 'react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/FeatureCard';

const Landing = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-black px-4">
      <div className="max-w-4xl w-full">
        {/* Branding Section */}
        <div className="text-center mb-12">
          <h1 className="text-white text-7xl font-black tracking-tighter leading-none">
            Coding
          </h1>
          <h1 className="text-gray-400 text-6xl font-black tracking-tighter leading-tight">
            Gita
          </h1>
          <p className="text-gray-300 text-lg mt-6 max-w-md mx-auto leading-relaxed">
            Smart, simple, and reliable attendance for modern classrooms.
          </p>
        </div>

        {/* Navigation Action */}
        <div className="flex justify-center mb-20">
          <Link 
            to="/login" 
            className="bg-white text-black text-lg font-bold py-3 px-8 rounded-lg hover:bg-gray-200 transition-all duration-300 shadow-lg"
          >
            Login
          </Link>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FeatureCard 
            title="Role-based dashboards" 
            description="Admin, Mentor, and Student experiences tailored to their needs." 
          />
          <FeatureCard 
            title="Fast and secure access" 
            description="Encrypted sessions and streamlined navigation." 
          />
        </div>
      </div>
    </div>
  );
};

export default Landing;