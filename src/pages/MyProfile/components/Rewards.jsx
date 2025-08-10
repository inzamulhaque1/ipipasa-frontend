/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
  Gift, 
  Star, 
  Trophy, 
  Crown, 
  Coins, 
  ShoppingBag, 
  Users, 
  Calendar,
  Target,
  TrendingUp,
  Award,
  CheckCircle,
  Clock,
  ArrowRight,
  Copy,
  Share2,
  Facebook,
  Twitter,
  MessageCircle,
  Plus,
  Zap,
  Sparkles,
  Heart,
  Info,
  X
} from 'lucide-react';

const RewardsPage = () => {
  // User data
  const [userData, setUserData] = useState({
    name: "Abdullah Al Mamun",
    email: "mamun@example.com",
    currentPoints: 2850,
    totalEarned: 15420,
    level: "Gold",
    nextLevel: "Platinum",
    pointsToNextLevel: 1150,
    referralCode: "MAMUN2024",
    totalReferrals: 12,
    profileImage: "https://randomuser.me/api/portraits/men/32.jpg"
  });

  // Reward history
  const [rewardHistory, setRewardHistory] = useState([
    {
      id: 1,
      type: "earned",
      action: "Book Purchase",
      points: 250,
      date: "২০২৪-০১-২৮",
      description: "আল-কাউছুল জামীল কিনেছেন"
    },
    {
      id: 2,
      type: "redeemed",
      action: "Discount Coupon",
      points: -500,
      date: "২০২৪-০১-২৫",
      description: "২০% ছাড় কুপন রিডিম করেছেন"
    },
    {
      id: 3,
      type: "earned",
      action: "Referral Bonus",
      points: 500,
      date: "২০২৪-০১-২০",
      description: "নতুন বন্ধু রেফার করেছেন"
    },
    {
      id: 4,
      type: "earned",
      action: "Review Bonus",
      points: 100,
      date: "২০২৪-০১-১৮",
      description: "বই রিভিউ লিখেছেন"
    },
    {
      id: 5,
      type: "earned",
      action: "Daily Login",
      points: 50,
      date: "২০২৪-০১-১৫",
      description: "দৈনিক লগইন বোনাস"
    }
  ]);

  // Available rewards
  const rewards = [
    {
      id: 1,
      title: "১০% ছাড় কুপন",
      description: "যেকোনো বই কেনায় ১০% ছাড়",
      points: 500,
      category: "discount",
      validDays: 30,
      image: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      title: "২০% ছাড় কুপন",
      description: "যেকোনো বই কেনায় ২০% ছাড়",
      points: 1000,
      category: "discount",
      validDays: 30,
      image: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      title: "ফ্রি শিপিং",
      description: "যেকোনো অর্ডারে ফ্রি ডেলিভারি",
      points: 300,
      category: "shipping",
      validDays: 15,
      image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=300&h=200&fit=crop"
    },
    {
      id: 4,
      title: "এক্সক্লুসিভ ই-বুক",
      description: "বিশেষ ই-বুক কালেকশন",
      points: 1500,
      category: "ebook",
      validDays: 365,
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=200&fit=crop"
    },
    {
      id: 5,
      title: "VIP মেম্বারশিপ",
      description: "৩ মাস VIP সুবিধা",
      points: 2500,
      category: "membership",
      validDays: 90,
      image: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=300&h=200&fit=crop"
    },
    {
      id: 6,
      title: "বই ভাউচার ৫০০ টাকা",
      description: "৫০০ টাকার বই ভাউচার",
      points: 2000,
      category: "voucher",
      validDays: 60,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop"
    }
  ];

  // Point earning activities
  const earningActivities = [
    {
      id: 1,
      title: "বই কিনুন",
      description: "প্রতি ১০০ টাকায় ১০ পয়েন্ট",
      points: "10/100টাকা",
      icon: <ShoppingBag className="text-green-500" size={24} />,
      frequency: "প্রতি কেনাকাটায়"
    },
    {
      id: 2,
      title: "বন্ধু রেফার করুন",
      description: "নতুন বন্ধু রেফার করলে",
      points: "500",
      icon: <Users className="text-blue-500" size={24} />,
      frequency: "প্রতি রেফারেলে"
    },
    {
      id: 3,
      title: "রিভিউ লিখুন",
      description: "বই রিভিউ লিখলে",
      points: "100",
      icon: <Star className="text-yellow-500" size={24} />,
      frequency: "প্রতি রিভিউতে"
    },
    {
      id: 4,
      title: "দৈনিক লগইন",
      description: "প্রতিদিন লগইন করলে",
      points: "50",
      icon: <Calendar className="text-purple-500" size={24} />,
      frequency: "দৈনিক"
    },
    {
      id: 5,
      title: "সোশ্যাল শেয়ার",
      description: "বই সোশ্যাল মিডিয়ায় শেয়ার",
      points: "25",
      icon: <Share2 className="text-pink-500" size={24} />,
      frequency: "প্রতি শেয়ারে"
    },
    {
      id: 6,
      title: "জন্মদিনের বোনাস",
      description: "জন্মদিনে বিশেষ বোনাস",
      points: "1000",
      icon: <Gift className="text-red-500" size={24} />,
      frequency: "বার্ষিক"
    }
  ];

  // Membership levels
  const membershipLevels = [
    {
      level: "Bronze",
      minPoints: 0,
      maxPoints: 999,
      benefits: ["৫% অতিরিক্ত পয়েন্ট", "বিশেষ অফার আগে জানুন"],
      color: "bg-orange-400",
      icon: <Award className="text-orange-600" />
    },
    {
      level: "Silver",
      minPoints: 1000,
      maxPoints: 2999,
      benefits: ["১০% অতিরিক্ত পয়েন্ট", "ফ্রি শিপিং", "প্রাইভেট সেল এক্সেস"],
      color: "bg-gray-400",
      icon: <Trophy className="text-gray-600" />
    },
    {
      level: "Gold",
      minPoints: 3000,
      maxPoints: 7999,
      benefits: ["১৫% অতিরিক্ত পয়েন্ট", "VIP সাপোর্ট", "এক্সক্লুসিভ রিওয়ার্ডস"],
      color: "bg-yellow-400",
      icon: <Star className="text-yellow-600" />
    },
    {
      level: "Platinum",
      minPoints: 8000,
      maxPoints: 19999,
      benefits: ["২০% অতিরিক্ত পয়েন্ট", "পার্সোনাল শপিং অ্যাসিস্ট্যান্ট", "বিশেষ ইভেন্ট আমন্ত্রণ"],
      color: "bg-gray-300",
      icon: <Crown className="text-gray-700" />
    },
    {
      level: "Diamond",
      minPoints: 20000,
      maxPoints: Infinity,
      benefits: ["২৫% অতিরিক্ত পয়েন্ট", "এক্সক্লুসিভ কন্টেন্ট", "প্রিমিয়াম সাপোর্ট"],
      color: "bg-blue-400",
      icon: <Sparkles className="text-blue-600" />
    }
  ];

  const [activeTab, setActiveTab] = useState('overview');
  const [showRedeemModal, setShowRedeemModal] = useState(false);
  const [selectedReward, setSelectedReward] = useState(null);
  const [notification, setNotification] = useState('');
  const [showReferralModal, setShowReferralModal] = useState(false);

  // Get current level info
  const getCurrentLevel = () => {
    return membershipLevels.find(level => 
      userData.currentPoints >= level.minPoints && userData.currentPoints <= level.maxPoints
    ) || membershipLevels[0];
  };

  const getNextLevel = () => {
    const currentIndex = membershipLevels.findIndex(level => 
      userData.currentPoints >= level.minPoints && userData.currentPoints <= level.maxPoints
    );
    return membershipLevels[currentIndex + 1] || null;
  };

  // Progress percentage
  const getProgressPercentage = () => {
    const nextLevel = getNextLevel();
    if (!nextLevel) return 100;
    
    const currentLevel = getCurrentLevel();
    const progress = (userData.currentPoints - currentLevel.minPoints) / 
                    (nextLevel.minPoints - currentLevel.minPoints) * 100;
    return Math.min(progress, 100);
  };

  // Redeem reward
  const redeemReward = (reward) => {
    if (userData.currentPoints >= reward.points) {
      setUserData(prev => ({
        ...prev,
        currentPoints: prev.currentPoints - reward.points
      }));
      
      const newHistory = {
        id: Date.now(),
        type: "redeemed",
        action: reward.title,
        points: -reward.points,
        date: new Date().toLocaleDateString('bn-BD'),
        description: `${reward.title} রিডিম করেছেন`
      };
      
      setRewardHistory(prev => [newHistory, ...prev]);
      setShowRedeemModal(false);
      setSelectedReward(null);
      showNotification(`${reward.title} সফলভাবে রিডিম করা হয়েছে!`);
    } else {
      showNotification('পর্যাপ্ত পয়েন্ট নেই!', 'error');
    }
  };

  // Copy referral code
  const copyReferralCode = () => {
    navigator.clipboard.writeText(userData.referralCode);
    showNotification('রেফারেল কোড কপি হয়েছে!');
  };

  // Share referral
  const shareReferral = (platform) => {
    const text = `Join me on this amazing book platform and get rewards! Use my referral code: ${userData.referralCode}`;
    const url = `https://bookstore.com/register?ref=${userData.referralCode}`;
    
    switch(platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, '_blank');
        break;
    }
    setShowReferralModal(false);
  };

  // Show notification
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(''), 3000);
  };

  const currentLevel = getCurrentLevel();
  const nextLevel = getNextLevel();

  return (
    <div className="min-h-screen ">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg flex items-center gap-2 ${
          notification.type === 'error' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
        }`}>
          <CheckCircle size={16} />
          {notification.message}
        </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 via-green-600 to-green-700 text-white py-12 rounded-4xl">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-center md:text-left mb-6 md:mb-0">
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Gift size={40} />
                রিওয়ার্ড সেন্টার
              </h1>
              <p className="text-xl opacity-90">আপনার পয়েন্ট দিয়ে দুর্দান্ত রিওয়ার্ড জিতুন!</p>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-4 bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                <img 
                  src={userData.profileImage} 
                  alt="Profile" 
                  className="w-16 h-16 rounded-full border-3 border-white"
                />
                <div>
                  <h3 className="text-xl font-bold">{userData.name}</h3>
                  <div className="flex items-center gap-2">
                    {currentLevel.icon}
                    <span className="font-semibold">{currentLevel.level} Member</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <Coins className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">বর্তমান পয়েন্ট</p>
                <p className="text-2xl font-bold text-green-600">{userData.currentPoints.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <TrendingUp className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">মোট আর্জিত</p>
                <p className="text-2xl font-bold text-green-600">{userData.totalEarned.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <Users className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">রেফারেল</p>
                <p className="text-2xl font-bold text-green-600">{userData.totalReferrals}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <Target className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">পরবর্তী লেভেল</p>
                <p className="text-lg font-bold text-green-600">
                  {nextLevel ? `${userData.pointsToNextLevel} পয়েন্ট বাকি` : 'সর্বোচ্চ লেভেল!'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Level Progress */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Crown className="text-yellow-500" />
              মেম্বারশিপ লেভেল
            </h3>
            {nextLevel && (
              <span className="text-sm text-gray-600">
                {nextLevel.level} হতে আর মাত্র {userData.pointsToNextLevel} পয়েন্ট
              </span>
            )}
          </div>
          
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold text-lg">{currentLevel.level}</span>
              {nextLevel && <span className="text-gray-600">{nextLevel.level}</span>}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-slate-300 to-yellow-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${getProgressPercentage()}%` }}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">বর্তমান সুবিধা:</h4>
              <ul className="space-y-1">
                {currentLevel.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm">
                    <CheckCircle size={14} className="text-green-500" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            {nextLevel && (
              <div>
                <h4 className="font-semibold mb-2">পরবর্তী লেভেলের সুবিধা:</h4>
                <ul className="space-y-1">
                  {nextLevel.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock size={14} className="text-yellow-500" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {[
            { id: 'overview', label: 'ওভারভিউ', icon: <Target size={16} /> },
            { id: 'rewards', label: 'রিওয়ার্ডস', icon: <Gift size={16} /> },
            { id: 'earn', label: 'পয়েন্ট আর্ন করুন', icon: <Zap size={16} /> },
            { id: 'history', label: 'হিস্টরি', icon: <Clock size={16} /> },
            { id: 'referral', label: 'রেফার করুন', icon: <Users size={16} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-purple-50'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Activity */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <TrendingUp className="text-green-500" />
                  সাম্প্রতিক কার্যকলাপ
                </h3>
                <div className="space-y-4">
                  {rewardHistory.slice(0, 5).map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${
                          item.type === 'earned' ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          {item.type === 'earned' ? 
                            <Plus className="text-green-600" size={16} /> : 
                            <Coins className="text-red-600" size={16} />
                          }
                        </div>
                        <div>
                          <p className="font-medium text-sm">{item.action}</p>
                          <p className="text-xs text-gray-600">{item.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${
                          item.type === 'earned' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {item.type === 'earned' ? '+' : ''}{item.points}
                        </p>
                        <p className="text-xs text-gray-500">{item.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Rewards */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Star className="text-yellow-500" />
                  জনপ্রিয় রিওয়ার্ডস
                </h3>
                <div className="space-y-4">
                  {rewards.slice(0, 4).map((reward) => (
                    <div key={reward.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <img 
                          src={reward.image} 
                          alt={reward.title}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium text-sm">{reward.title}</p>
                          <p className="text-xs text-gray-600">{reward.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">{reward.points} পয়েন্ট</p>
                        <button 
                          onClick={() => {
                            setSelectedReward(reward);
                            setShowRedeemModal(true);
                          }}
                          disabled={userData.currentPoints < reward.points}
                          className={`text-xs px-3 py-1 rounded-full ${
                            userData.currentPoints >= reward.points
                              ? 'bg-green-600 text-white hover:bg-yellow-500'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          রিডিম
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rewards' && (
            <div>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <h2 className="text-2xl font-bold mb-4 md:mb-0">উপলব্ধ রিওয়ার্ডস</h2>
                <div className="flex gap-2">
                  <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
                    <option>সব ক্যাটেগরি</option>
                    <option>ডিসকাউন্ট</option>
                    <option>শিপিং</option>
                    <option>ই-বুক</option>
                    <option>মেম্বারশিপ</option>
                  </select>
                  <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
                    <option>পয়েন্ট (কম থেকে বেশি)</option>
                    <option>পয়েন্ট (বেশি থেকে কম)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rewards.map((reward) => (
                  <div key={reward.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                    <img 
                      src={reward.image} 
                      alt={reward.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-bold text-lg">{reward.title}</h3>
                        <span className="bg-purple-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                          {reward.validDays} দিন
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-4">{reward.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Coins className="text-green-600" size={20} />
                          <span className="font-bold text-lg text-green-600">{reward.points}</span>
                        </div>
                        <button 
                          onClick={() => {
                            setSelectedReward(reward);
                            setShowRedeemModal(true);
                          }}
                          disabled={userData.currentPoints < reward.points}
                          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                            userData.currentPoints >= reward.points
                              ? 'bg-green-600 text-white hover:bg-green-700'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          রিডিম করুন
                        </button>
                      </div>
                                            {userData.currentPoints < reward.points && (
                        <div className="mt-4 text-sm text-red-500 flex items-center gap-1">
                          <AlertCircle size={16} />
                          আপনার কাছে পর্যাপ্ত পয়েন্ট নেই
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'earn' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">পয়েন্ট আর্ন করার উপায়</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {earningActivities.map((activity) => (
                  <div key={activity.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 rounded-xl bg-opacity-20 bg-gray-200">
                        {activity.icon}
                      </div>
                      <h3 className="font-bold text-lg">{activity.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{activity.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Coins className="text-green-500" size={18} />
                        <span className="font-bold">{activity.points} পয়েন্ট</span>
                      </div>
                      <span className="text-sm text-gray-500">{activity.frequency}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <h2 className="text-2xl font-bold mb-4 md:mb-0">পয়েন্ট হিস্ট্রি</h2>
                <div className="flex gap-2">
                  <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
                    <option>সব ট্রানজেকশন</option>
                    <option>আর্জিত</option>
                    <option>রিডিমড</option>
                  </select>
                  <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
                    <option>সব সময়</option>
                    <option>গত ৩০ দিন</option>
                    <option>গত ৩ মাস</option>
                    <option>গত বছর</option>
                  </select>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">তারিখ</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">বিবরণ</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">প্রকার</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">পয়েন্ট</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {rewardHistory.map((item) => (
                        <tr key={item.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.date}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{item.action}</div>
                            <div className="text-sm text-gray-500">{item.description}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              item.type === 'earned' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {item.type === 'earned' ? 'আর্জিত' : 'রিডিমড'}
                            </span>
                          </td>
                          <td className={`px-6 py-4 whitespace-nowrap text-sm font-bold ${
                            item.type === 'earned' ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {item.type === 'earned' ? '+' : ''}{item.points}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'referral' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-green-600 to-green-600 rounded-2xl p-8 text-white shadow-lg">
                <h2 className="text-2xl font-bold mb-2">বন্ধুদের আমন্ত্রণ করুন</h2>
                <p className="mb-6 opacity-90">বন্ধুদের রেফার করুন এবং প্রতিটি রেফারেলে ৫০০ পয়েন্ট পান!</p>
                
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-80">আপনার রেফারেল কোড</p>
                      <p className="font-mono text-xl font-bold">{userData.referralCode}</p>
                    </div>
                    <button 
                      onClick={copyReferralCode}
                      className="p-2 bg-white/30 rounded-lg hover:bg-white/40 transition-colors"
                    >
                      <Copy size={20} />
                    </button>
                  </div>
                </div>

                <button 
                  onClick={() => setShowReferralModal(true)}
                  className="w-full py-3 bg-white text-green-600 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
                >
                  <Share2 size={18} /> শেয়ার করুন
                </button>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4">রেফারেল স্ট্যাটাস</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600">মোট রেফারেল</p>
                      <p className="text-2xl font-bold">{userData.totalReferrals}</p>
                    </div>
                    <div className="p-3 bg-purple-100 rounded-xl">
                      <Users className="text-green-600" size={24} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600">আর্জিত পয়েন্ট</p>
                      <p className="text-2xl font-bold">{(userData.totalReferrals * 500).toLocaleString()}</p>
                    </div>
                    <div className="p-3 bg-green-100 rounded-xl">
                      <Coins className="text-green-600" size={24} />
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Info size={18} className="text-blue-500" />
                      কিভাবে কাজ করে?
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-green-500 mt-0.5" />
                        আপনার রেফারেল লিঙ্ক বা কোড শেয়ার করুন
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-green-500 mt-0.5" />
                        আপনার বন্ধু রেজিস্ট্রেশন করে এবং প্রথম কেনাকাটা করে
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-green-500 mt-0.5" />
                        আপনি পেয়ে যান ৫০০ পয়েন্ট!
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Redeem Modal */}
      {showRedeemModal && selectedReward && (
        <div className="fixed inset-0 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold">{selectedReward.title}</h3>
              <button 
                onClick={() => setShowRedeemModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>

            <img 
              src={selectedReward.image} 
              alt={selectedReward.title}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />

            <p className="text-gray-600 mb-4">{selectedReward.description}</p>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">পয়েন্ট মূল্য:</span>
                <span className="font-bold">{selectedReward.points} পয়েন্ট</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">আপনার পয়েন্ট:</span>
                <span className={`font-bold ${
                  userData.currentPoints >= selectedReward.points ? 'text-green-600' : 'text-red-600'
                }`}>
                  {userData.currentPoints} পয়েন্ট
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">বৈধ:</span>
                <span className="font-bold">{selectedReward.validDays} দিন</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowRedeemModal(false)}
                className="flex-1 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                বাতিল
              </button>
              <button
                onClick={() => redeemReward(selectedReward)}
                disabled={userData.currentPoints < selectedReward.points}
                className={`flex-1 py-2 rounded-lg font-medium text-white transition-colors ${
                  userData.currentPoints >= selectedReward.points
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
              >
                রিডিম করুন
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Referral Modal */}
      {showReferralModal && (
        <div className="fixed inset-0 bg-white/30 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold">রেফারেল শেয়ার করুন</h3>
              <button 
                onClick={() => setShowReferralModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>

            <p className="text-gray-600 mb-6">আপনার রেফারেল কোড শেয়ার করুন এবং বোনাস পয়েন্ট পান!</p>

            <div className="grid grid-cols-3 gap-3 mb-6">
              <button 
                onClick={() => shareReferral('facebook')}
                className="p-3 bg-blue-600 text-white rounded-lg flex flex-col items-center gap-1 hover:bg-blue-700 transition-colors"
              >
                <Facebook size={24} />
                <span className="text-xs">Facebook</span>
              </button>
              <button 
                onClick={() => shareReferral('twitter')}
                className="p-3 bg-blue-400 text-white rounded-lg flex flex-col items-center gap-1 hover:bg-blue-500 transition-colors"
              >
                <Twitter size={24} />
                <span className="text-xs">Twitter</span>
              </button>
              <button 
                onClick={() => shareReferral('whatsapp')}
                className="p-3 bg-green-500 text-white rounded-lg flex flex-col items-center gap-1 hover:bg-green-600 transition-colors"
              >
                <MessageCircle size={24} />
                <span className="text-xs">WhatsApp</span>
              </button>
            </div>

            <div className="relative">
              <input
                type="text"
                value={`https://bookstore.com/register?ref=${userData.referralCode}`}
                readOnly
                className="w-full p-3 pr-10 border border-gray-300 rounded-lg bg-gray-50"
              />
              <button
                onClick={copyReferralCode}
                className="absolute right-2 top-2 p-1 text-gray-500 hover:text-gray-700"
              >
                <Copy size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

    
    </div>
  );
};

export default RewardsPage;