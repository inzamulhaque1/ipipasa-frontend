import { 
  FiFacebook, 
  FiTwitter, 
  FiInstagram, 
  FiYoutube,
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiCreditCard,
  FiTruck,
  FiShield,
  FiHelpCircle,
  FiBook,
  FiHome,
  FiUsers,
  FiShoppingBag,
  FiGift
} from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-green-800 to-green-900 text-white pt-12 pb-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Footer Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img 
                src="https://i.ibb.co/cKjp0G9b/Untitled-design-2.png" 
                alt="Islamic Book Store Logo"
                className="h-10"
              />
              <h3 className="text-xl font-bold">ইসলামিক বই</h3>
            </div>
            <p className="text-sm text-green-100 leading-relaxed">
              ইসলামিক জ্ঞান ও শিক্ষার প্রচার ও প্রসারে নিবেদিত বাংলাদেশের অন্যতম বৃহত্তম ইসলামিক বইয়ের অনলাইন স্টোর। আমরা বিশ্বস্ততা ও সততার সাথে বই সরবরাহ করে থাকি।
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="https://www.facebook.com/ipipasa/" className="text-green-200 hover:text-white transition-colors">
                <FiFacebook className="w-5 h-5" />
              </a>
              <a href="https://x.com/IPipasa?t=i4rYjG1he9sFnBY2b91mgg&s=09" className="text-green-200 hover:text-white transition-colors">
                <FiTwitter className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/i_pipasa/?igshid=ZDdkNTZiNTM%3D" className="text-green-200 hover:text-white transition-colors">
                <FiInstagram className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/@ipipasa.com.2717" className="text-green-200 hover:text-white transition-colors">
                <FiYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-green-700 pb-2">দ্রুত লিংক</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="flex items-center space-x-2 text-sm text-green-100 hover:text-white transition-colors">
                  <FiHome className="w-4 h-4" />
                  <span>হোম</span>
                </a>
              </li>
              <li>
                <a href="/all-books" className="flex items-center space-x-2 text-sm text-green-100 hover:text-white transition-colors">
                  <FiBook className="w-4 h-4" />
                  <span>সমস্ত বই</span>
                </a>
              </li>
              <li>
                <a href="/hajj-umrah" className="flex items-center space-x-2 text-sm text-green-100 hover:text-white transition-colors">
                  <FiUsers className="w-4 h-4" />
                  <span>কাফেলা</span>
                </a>
              </li>
              <li>
                <a href="/sunna-shop" className="flex items-center space-x-2 text-sm text-green-100 hover:text-white transition-colors">
                  <FiShoppingBag className="w-4 h-4" />
                  <span>সুন্নাহ শপ</span>
                </a>
              </li>
              <li>
                <a href="/book-services" className="flex items-center space-x-2 text-sm text-green-100 hover:text-white transition-colors">
                  <FiGift className="w-4 h-4" />
                  <span>প্রি-অর্ডার</span>
                </a>
              </li>
              <li>
                <a href="/blog" className="flex items-center space-x-2 text-sm text-green-100 hover:text-white transition-colors">
                  <FiGift className="w-4 h-4" />
                  <span>blog</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-green-700 pb-2">যোগাযোগ</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FiMapPin className="w-5 h-5 mt-0.5 text-green-300 flex-shrink-0" />
                <span className="text-sm text-green-100">
                  2 No Gate,Sholosohor, Panchlaish,Chattogram
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <FiPhone className="w-5 h-5 text-green-300 flex-shrink-0" />
                <span className="text-sm text-green-100">+8801997980744</span>
              </li>
              <li className="flex items-center space-x-3">
                <FiMail className="w-5 h-5 text-green-300 flex-shrink-0" />
                <span className="text-sm text-green-100">info@ipipasa.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <FiClock className="w-5 h-5 text-green-300 flex-shrink-0" />
                <span className="text-sm text-green-100">শনি-বৃহস্পতি: সকাল ৯টা - রাত ১০টা</span>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-green-700 pb-2">সেবা ও নীতিমালা</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="flex items-center space-x-2 text-sm text-green-100 hover:text-white transition-colors">
                  <FiTruck className="w-4 h-4" />
                  <span>ডেলিভারি পলিসি</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center space-x-2 text-sm text-green-100 hover:text-white transition-colors">
                  <FiCreditCard className="w-4 h-4" />
                  <span>পেমেন্ট পলিসি</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center space-x-2 text-sm text-green-100 hover:text-white transition-colors">
                  <FiShield className="w-4 h-4" />
                  <span>প্রাইভেসি পলিসি</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center space-x-2 text-sm text-green-100 hover:text-white transition-colors">
                  <FiHelpCircle className="w-4 h-4" />
                  <span>সাহায্য কেন্দ্র</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Section */}
        <div className="border-t border-green-700 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-green-300 text-center md:text-left mb-3 md:mb-0">
            © {new Date().getFullYear()} ইসলামিক বই. সর্বস্বত্ব সংরক্ষিত
          </p>
          <div className="flex space-x-4">
            <img 
              src="https://i.ibb.co/Qfvn4z6/payment-method.png" 
              alt="Payment Methods" 
              className="h-8 opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;