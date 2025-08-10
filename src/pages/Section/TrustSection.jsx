import React from 'react';
import { ShieldCheck, Headset, RefreshCw, CreditCard } from 'lucide-react';

const TrustSection = () => {
  const benefits = [
    {
      icon: <RefreshCw size={40} className="text-[#3AB549]" />,
      title: "MONEY BACK GUARANTEE",
      description: "100% money back guarantee",
      bgColor: "bg-[#3AB549]/10"
    },
    {
      icon: <Headset size={40} className="text-[#3AB549]" />,
      title: "ONLINE SUPPORT",
      description: "24/7 customer support",
      bgColor: "bg-[#3AB549]/5"
    },
    {
      icon: <ShieldCheck size={40} className="text-[#3AB549]" />,
      title: "SECURE PAYMENT",
      description: "100% secure payment",
      bgColor: "bg-[#3AB549]/10"
    },
    {
      icon: <CreditCard size={40} className="text-[#3AB549]" />,
      title: "EASY PAYMENT",
      description: "Multiple payment options",
      bgColor: "bg-[#3AB549]/5"
    }
  ];

  return (
    <div className="w-full py-16 bg-gradient-to-b from-white to-[#3AB549]/5 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#3AB549]/10 filter blur-3xl -z-10"></div>
      <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#3AB549]/5 filter blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
{/* Section header - Bangla */}
<div className="text-center mb-16">
  <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
    কেন <span className="text-[#3AB549]">আমাদের বিশ্বাস করবেন?</span>
  </h2>
  <p className="text-lg text-gray-600 max-w-2xl mx-auto">
    আমরা সম্পূর্ণ নিশ্চিন্তে সেরা শপিং অভিজ্ঞতা প্রদানের জন্য প্রতিশ্রুতিবদ্ধ
  </p>
</div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className={`${benefit.bgColor} p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-[#3AB549]/20 relative overflow-hidden group`}
            >
              {/* Animated background element */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-[#3AB549]/20 group-hover:bg-[#3AB549]/30 transition-all duration-500 -z-10"></div>
              
              {/* Icon with animated border */}
              <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center mb-6 relative before:absolute before:inset-0 before:rounded-full before:border-2 before:border-[#3AB549]/30 before:animate-ping-once">
                {benefit.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
              
              {/* Animated underline */}
              <div className="absolute bottom-6 left-8 w-12 h-0.5 bg-[#3AB549] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center items-center gap-6 mt-16">
          <div className="bg-white px-2 py-2 rounded-lg shadow-sm border border-gray-200">
            <img src="https://interactivewebs.com/wp-content/uploads/2020/09/5-Reasons-Your-Website-Needs-an-SSL-2.jpg" alt="SSL Secure" className="h-16" />
          </div>
          <div className="bg-white px-2 py-2 rounded-lg shadow-sm border border-gray-200">
            <img src="https://rahmansc.com/wp-content/uploads/2021/08/SSLComm-mobile-banking-new-logo-scaled.jpg" alt="Multiple Payment Options" className="h-16" />
          </div>
          <div className="bg-white px-2 py-2 rounded-lg shadow-sm border border-gray-200">
            <img src="https://static.vecteezy.com/system/resources/previews/026/711/259/non_2x/trusted-seller-label-best-seller-premium-member-badge-verified-seller-rubber-stamp-shield-illustration-3d-realistic-glossy-and-shiny-badge-vector.jpg" alt="Verified Seller" className="h-16" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes ping-once {
          0% {
            transform: scale(0.8);
            opacity: 0.8;
          }
          70% {
            transform: scale(1.3);
            opacity: 0;
          }
          100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }
        .before:animate-ping-once::before {
          animation: ping-once 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default TrustSection;