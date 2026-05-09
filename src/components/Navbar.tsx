import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, Building2, ChevronDown, Laptop, Shirt, Home, Gamepad, Watch, BookOpen, Car, Heart, Users, Briefcase, MessageSquare, Trophy, BarChart3, Building, UserCircle, GraduationCap, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useB2B } from '@/context/B2BContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { useState, useRef, useEffect } from 'react';
import CurrencySelector from '@/features/phase2/currency/CurrencySelector';
import { useSearch } from '@/hooks/useSearch';

const Navbar = () => {
  const { isB2BUser } = useB2B();
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchQuery, setMobileSearchQuery] = useState('');
  const [showProductsDropdown, setShowProductsDropdown] = useState(false);
  const [showCoursesDropdown, setShowCoursesDropdown] = useState(false);
  const [showCommunityDropdown, setShowCommunityDropdown] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const cartCount = getCartCount();

  // Product categories for dropdown
  const productCategories = [
    { name: 'Electronics', icon: Laptop, description: 'Gadgets & Tech' },
    { name: 'Fashion', icon: Shirt, description: 'Clothing & Accessories' },
    { name: 'Home & Garden', icon: Home, description: 'Home Decor & Tools' },
    { name: 'Sports & Outdoors', icon: Gamepad, description: 'Fitness & Recreation' },
    { name: 'Watches', icon: Watch, description: 'Timepieces & Jewelry' },
    { name: 'Books & Media', icon: BookOpen, description: 'Literature & Entertainment' },
    { name: 'Automotive', icon: Car, description: 'Car Parts & Accessories' },
    { name: 'Health & Beauty', icon: Heart, description: 'Wellness & Skincare' },
  ];

  // Community features for dropdown
  const communityFeatures = [
    { name: 'Jobs & Careers', path: '/jobs', icon: Briefcase, description: 'Find opportunities' },
    { name: 'My Applications', path: '/applications', icon: UserCircle, description: 'Track your applications' },
    { name: 'Mentorship', path: '/mentors', icon: GraduationCap, description: 'Connect with mentors' },
    { name: 'Community Feed', path: '/community', icon: Users, description: 'Join discussions' },
    { name: 'Messages', path: '/messages', icon: MessageSquare, description: 'Chat with others' },
    { name: 'Gamification', path: '/gamification', icon: Trophy, description: 'Points & badges' },
    { name: 'Analytics', path: '/analytics', icon: BarChart3, description: 'Your insights' },
    { name: 'Company Portal', path: '/company', icon: Building, description: 'For employers' },
  ];

  const { addRecentSearch } = useSearch();

  // Handle clicks outside dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setShowProductsDropdown(false);
        setShowCoursesDropdown(false);
        setShowCommunityDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleProductsDropdown = () => {
    setShowProductsDropdown(!showProductsDropdown);
    setShowCoursesDropdown(false);
    setShowCommunityDropdown(false);
  };

  const toggleCoursesDropdown = () => {
    setShowCoursesDropdown(!showCoursesDropdown);
    setShowProductsDropdown(false);
    setShowCommunityDropdown(false);
  };

  const toggleCommunityDropdown = () => {
    setShowCommunityDropdown(!showCommunityDropdown);
    setShowProductsDropdown(false);
    setShowCoursesDropdown(false);
  };

  const closeAllDropdowns = () => {
    setShowProductsDropdown(false);
    setShowCoursesDropdown(false);
    setShowCommunityDropdown(false);
  };

  const handleMobileSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobileSearchQuery.trim()) {
      addRecentSearch(mobileSearchQuery.trim());
      navigate(`/products?search=${encodeURIComponent(mobileSearchQuery.trim())}`);
      setMobileSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav ref={navRef} className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95%] max-w-6xl">
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-gray-200/30 dark:border-gray-700/30 rounded-2xl shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
              <img src="/brandlogo.png" alt="Gloventra Logo" className="h-6 w-auto" />
              <span className="text-lg font-bold text-primary hidden sm:inline">Gloventra</span>
            </Link>

            {/* Desktop Navigation - Centered */}
            <div className="hidden md:flex items-center space-x-1">
              {/* Products Dropdown */}
              <div className="relative">
                <button
                  onClick={toggleProductsDropdown}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground rounded-lg transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  Products
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showProductsDropdown ? 'rotate-180' : ''}`} />
                </button>

                {/* Products Dropdown Content */}
                {showProductsDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 rounded-xl shadow-xl z-50 overflow-hidden transform origin-top animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-3 py-2 text-xs font-semibold text-muted-foreground border-b border-gray-200 dark:border-gray-700 mb-1">
                      Shop by Category
                    </div>

                    <Link
                      to="/products"
                      onClick={closeAllDropdowns}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/80 rounded-lg transition-colors duration-150"
                    >
                      <Search className="w-3 h-3 text-primary" />
                      All Products
                    </Link>

                    <div className="border-b border-gray-200 dark:border-gray-700 my-1"></div>

                    {productCategories.map((category) => {
                      const IconComponent = category.icon;
                      return (
                        <Link
                          key={category.name}
                          to={`/products?category=${encodeURIComponent(category.name.toLowerCase())}`}
                          onClick={closeAllDropdowns}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/80 rounded-lg transition-colors duration-150"
                        >
                          <IconComponent className="w-3 h-3 text-primary flex-shrink-0" />
                          <span>{category.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Courses Dropdown */}
              <div className="relative">
                <button
                  onClick={toggleCoursesDropdown}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground rounded-lg transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <BookOpen className="w-4 h-4" />
                  Courses
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showCoursesDropdown ? 'rotate-180' : ''}`} />
                </button>

                {/* Courses Dropdown Content */}
                {showCoursesDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 rounded-xl shadow-xl z-50 overflow-hidden transform origin-top animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-3 py-2 text-xs font-semibold text-muted-foreground border-b border-gray-200 dark:border-gray-700 mb-1">
                      Learning Hub
                    </div>

                    <Link
                      to="/courses"
                      onClick={closeAllDropdowns}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/80 rounded-lg transition-colors duration-150"
                    >
                      <Search className="w-3 h-3 text-blue-500" />
                      Explore Courses
                    </Link>

                    <Link
                      to="/courses_dashboard"
                      onClick={closeAllDropdowns}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/80 rounded-lg transition-colors duration-150"
                    >
                      <BookOpen className="w-3 h-3 text-green-500" />
                      My Learning
                    </Link>
                  </div>
                )}
              </div>

              {/* Community Dropdown */}
              <div className="relative">
                <button
                  onClick={toggleCommunityDropdown}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground rounded-lg transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <Users className="w-4 h-4" />
                  Community
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showCommunityDropdown ? 'rotate-180' : ''}`} />
                </button>

                {showCommunityDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-72 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 rounded-xl shadow-xl z-50 overflow-hidden transform origin-top animate-in fade-in slide-in-from-top-2 duration-200 max-h-[60vh] overflow-y-auto">
                    <div className="px-3 py-2 text-xs font-semibold text-muted-foreground border-b border-gray-200 dark:border-gray-700 mb-1 sticky top-0 bg-white/95 dark:bg-gray-900/95">
                      Community Hub
                    </div>

                    {communityFeatures.map((feature) => {
                      const IconComponent = feature.icon;
                      return (
                        <Link
                          key={feature.name}
                          to={feature.path}
                          onClick={closeAllDropdowns}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/80 rounded-lg transition-colors duration-150"
                        >
                          <IconComponent className="w-3 h-3 text-primary flex-shrink-0" />
                          <span>{feature.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <Link
                to="/marketplace"
                className="px-3 py-2 text-sm font-medium text-foreground rounded-lg transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                Marketplace
              </Link>

              {isB2BUser && (
                <Link
                  to="/bulk-order"
                  className="px-3 py-2 text-sm font-medium text-foreground rounded-lg transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-1"
                >
                  <Building2 className="w-4 h-4" />
                  Bulk Order
                </Link>
              )}
            </div>

            {/* Right Actions */}
            <div className="flex items-center space-x-2">
              <div className="hidden md:block">
                <CurrencySelector />
              </div>

              <Link to="/cart">
                <Button variant="ghost" size="icon" className="relative h-9 w-9">
                  <ShoppingCart className="w-4 h-4" />
                  {cartCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 bg-accent text-accent-foreground h-4 w-4 flex items-center justify-center p-0 text-xs">
                      {cartCount}
                    </Badge>
                  )}
                </Button>
              </Link>

              <Link to="/dashboard">
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <User className="w-4 h-4" />
                </Button>
              </Link>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-9 w-9"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-3 border-t border-gray-200 dark:border-gray-700 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex flex-col space-y-2">
                <div className="px-2 py-1">
                  <CurrencySelector />
                </div>

                {/* Mobile Search */}
                <div className="px-2">
                  <form onSubmit={handleMobileSearchSubmit} className="relative">
                    <input
                      type="text"
                      placeholder="Search..."
                      value={mobileSearchQuery}
                      onChange={(e) => setMobileSearchQuery(e.target.value)}
                      className="w-full px-3 py-1.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </form>
                </div>

                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-1.5 text-sm font-medium text-foreground hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                  Home
                </Link>

                <Link
                  to="/products"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-1.5 text-sm font-medium text-foreground hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                  Products
                </Link>

                <Link
                  to="/courses"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-1.5 text-sm font-medium text-foreground hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors flex items-center gap-1"
                >
                  <BookOpen className="w-3 h-3" />
                  Courses
                </Link>

                <Link
                  to="/community"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-1.5 text-sm font-medium text-foreground hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors flex items-center gap-1"
                >
                  <Users className="w-3 h-3" />
                  Community
                </Link>

                <Link
                  to="/marketplace"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-1.5 text-sm font-medium text-foreground hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                  Marketplace
                </Link>

                {isB2BUser && (
                  <Link
                    to="/bulk-order"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-1.5 text-sm font-medium text-foreground hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors flex items-center gap-1"
                  >
                    <Building2 className="w-3 h-3" />
                    Bulk Order
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
