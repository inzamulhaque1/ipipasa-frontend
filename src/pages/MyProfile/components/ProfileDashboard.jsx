import React from 'react';
import { User, ShoppingBag, Clock, XCircle, Phone, Mail, Edit, ArrowRight, Heart, MapPin, Shield } from 'lucide-react';

const ProfileDashboard = () => {
  // Sample user data
  const userData = {
    name: "Abdullah Al Mamun",
    email: "mamun@example.com",
    mobile: "+8801712345678",
    joinDate: "15 January 2022",
    totalOrders: 24,
    pendingOrders: 3,
    canceledOrders: 2,
    profileImage: "https://randomuser.me/api/portraits/men/32.jpg"
  };

  // Order statistics cards
  const stats = [
    { 
      title: "Total Orders", 
      value: userData.totalOrders, 
      icon: <ShoppingBag size={20} className="text-green-500" />,
      bgColor: "bg-green-50"
    },
    { 
      title: "Pending Orders", 
      value: userData.pendingOrders, 
      icon: <Clock size={20} className="text-yellow-500" />,
      bgColor: "bg-blue-50"
    },
    { 
      title: "Canceled Orders", 
      value: userData.canceledOrders, 
      icon: <XCircle size={20} className="text-red-500" />,
      bgColor: "bg-red-50"
    }
  ];

  return (
    <div className="rounded-3xl bg-gray-50 p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 p-4 ">Profile Dashboard</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 text-center">
                <div className="relative inline-block">
                  <img 
                    src={userData.profileImage} 
                    alt="Profile" 
                    className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white object-cover mx-auto"
                  />
                  <button className="absolute bottom-0 right-0 bg-green-500 text-white p-2 rounded-full hover:bg-green-600 transition-all">
                    <Edit size={16} />
                  </button>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mt-4">{userData.name}</h2>
                <p className="text-gray-600 text-sm sm:text-base">Member since {userData.joinDate}</p>
              </div>
              
              <div className="p-4 sm:p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail size={18} className="text-gray-500 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="text-gray-800 font-medium">{userData.email}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Phone size={18} className="text-gray-500 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-500">Mobile</p>
                      <p className="text-gray-800 font-medium">{userData.mobile}</p>
                    </div>
                  </div>
                  
                  <button className="w-full mt-6 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors">
                    <Edit size={16} />
                    Edit Profile
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Stats and Content */}
          <div className="lg:col-span-2">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className={`${stat.bgColor} p-4 rounded-xl border border-gray-200 flex items-center gap-4`}
                >
                  <div className="p-3 rounded-lg bg-white">
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <p className="text-xl font-bold text-gray-800">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <User size={20} className="text-green-500" />
                Recent Activity
              </h3>
              
              <div className="space-y-4">
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-sm text-gray-500">Yesterday, 5:30 PM</p>
                  <p className="text-gray-800">
                    You placed order <span className="font-medium">#ORD-45678</span> for 3 items
                  </p>
                </div>
                
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-sm text-gray-500">2 days ago</p>
                  <p className="text-gray-800">
                    Your order <span className="font-medium">#ORD-45321</span> has been shipped
                  </p>
                </div>
                
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-sm text-gray-500">1 week ago</p>
                  <p className="text-gray-800">
                    You updated your profile information
                  </p>
                </div>
                
                <button className="text-green-500 hover:text-green-600 text-sm font-medium flex items-center gap-1 mt-2">
                  View all activity
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
            
            {/* Quick Actions */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button className="bg-white hover:bg-gray-50 border border-gray-200 rounded-lg p-3 text-center transition-colors">
                <ShoppingBag size={20} className="mx-auto text-green-500 mb-2" />
                <span className="text-sm font-medium">My Orders</span>
              </button>
              
              <button className="bg-white hover:bg-gray-50 border border-gray-200 rounded-lg p-3 text-center transition-colors">
                <Heart size={20} className="mx-auto text-red-500 mb-2" />
                <span className="text-sm font-medium">Wishlist</span>
              </button>
              
              <button className="bg-white hover:bg-gray-50 border border-gray-200 rounded-lg p-3 text-center transition-colors">
                <MapPin size={20} className="mx-auto text-green-500 mb-2" />
                <span className="text-sm font-medium">Addresses</span>
              </button>
              
              <button className="bg-white hover:bg-gray-50 border border-gray-200 rounded-lg p-3 text-center transition-colors">
                <Shield size={20} className="mx-auto text-purple-500 mb-2" />
                <span className="text-sm font-medium">Security</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDashboard;