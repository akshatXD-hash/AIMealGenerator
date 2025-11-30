import React from 'react';
import { UserPlus, SlidersHorizontal, CheckCircle } from 'lucide-react';
import Link from 'next/link';

// This is the main content component for the homepage, excluding the navbar.
const HomePage = () => {

  // Data for the "How It Works" section
  const steps = [
    {
      icon: UserPlus,
      title: "Create an Account",
      description: "Sign up or sign in to access your personalized meal plans."
    },
    {
      icon: SlidersHorizontal,
      title: "Set Your Preferences",
      description: "Input your dietary preferences and goals to tailor your meal plans."
    },
    {
      icon: CheckCircle,
      title: "Receive Your Meal Plan",
      description: "Get your customized meal plan delivered weekly to your account."
    }
  ];

  // Component for a single step/feature card (using the existing green theme)
  //@ts-ignore
  const StepCard = ({ icon: Icon, title, description }) => (
    <div className="flex flex-col items-center text-center p-4 rounded-xl transition-transform duration-300 hover:shadow-lg bg-white/70 border border-gray-100 backdrop-blur-sm shadow-md">
      <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full mb-3 shadow-md">
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* 1. Hero Section: Reduced vertical padding and integrated steps */}
      <section className="py-16 sm:py-20 bg-gray-100/50"> {/* Reduced section padding */}
        <div className="max-w-6xl mx-auto p-4 text-center">

          {/* Main Banner: Reduced internal padding for compactness */}
          <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-2xl border-b-4 border-emerald-600 transition-all duration-500 mb-12">
            <div className="bg-gradient-to-r from-emerald-500 to-emerald-700 p-6 rounded-2xl shadow-xl"> {/* Reduced inner padding */}
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3 leading-tight">
                Personalized AI Meal Plans
              </h1>
              <p className="text-lg text-emerald-100 mb-8 font-light">
                Let our AI do the planning. You focus on cooking and enjoying!
              </p>

              {/* Get Started Button */}
              <Link 
                href="/sign-up" 
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-lg font-medium rounded-full shadow-xl text-white bg-white/10 hover:bg-white/20 transition duration-300 transform hover:scale-105 backdrop-blur-sm"
              >
                Get Started
              </Link>
            </div>
          </div>

          {/* Integrated How It Works Section (Now part of the first view) */}
          <div className="mt-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
              How It Works
            </h2>
            {/* Three Feature Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {steps.map((step, index) => (
                <StepCard 
                  key={index} 
                  icon={step.icon} 
                  title={step.title} 
                  description={step.description} 
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* 3. Simple Footer (for completeness) */}
      <footer className="py-8 bg-gray-800 text-center">
        <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Mealplan AI. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;