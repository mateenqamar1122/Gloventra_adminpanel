import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Package, Truck, Shield, Search, Star, Users, ShoppingBag, Zap, Globe, Heart, Clock, Sparkles, TrendingUp, Loader2, CheckCircle, Play, Award, BookOpen, Briefcase, MessageSquare, Target, Rocket, Gift, Timer, ChevronRight, CreditCard, Headphones, RefreshCw } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import heroBanner from '@/assets/hero-banner.jpg';
import { useState, useEffect, useMemo } from 'react';
import { useProducts, useCategories } from '@/hooks/useProducts';

const Home = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  const [heroSearchQuery, setHeroSearchQuery] = useState('');
  const productsPerPage = 4;

  const { products, loading: productsLoading } = useProducts();
  const { categories } = useCategories();

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(heroSearchQuery.trim())}`);
    }
  };

  const getCurrentProducts = () => {
    if (products.length === 0) return [];
    const startIndex = currentIndex % products.length;
    const endIndex = startIndex + productsPerPage;

    if (endIndex <= products.length) {
      return products.slice(startIndex, endIndex);
    } else {
      const remainingFromEnd = products.slice(startIndex);
      const fromStart = products.slice(0, endIndex - products.length);
      return [...remainingFromEnd, ...fromStart];
    }
  };

  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);

  const handleSlideNext = () => {
    if (isSliding || products.length === 0) return;
    setIsSliding(true);
    const nextIndex = (currentIndex + productsPerPage) % products.length;
    setCurrentIndex(nextIndex);
    setTimeout(() => {
      setIsSliding(false);
    }, 500);
  };

  useEffect(() => {
    setFeaturedProducts(getCurrentProducts());
  }, [currentIndex, products]);

  // Get top rated products
  const topRatedProducts = useMemo(() => {
    return [...products]
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 4);
  }, [products]);

  // Category icons mapping
  const categoryIcons: Record<string, React.ReactNode> = {
    'Electronics': <Zap className="w-6 h-6" />,
    'Fashion': <Sparkles className="w-6 h-6" />,
    'Home & Garden': <Package className="w-6 h-6" />,
    'Sports & Outdoors': <TrendingUp className="w-6 h-6" />,
    'Beauty & Personal Care': <Heart className="w-6 h-6" />,
    'Books & Media': <Globe className="w-6 h-6" />,
    'Toys & Games': <Star className="w-6 h-6" />,
    'Food & Groceries': <ShoppingBag className="w-6 h-6" />,
  };

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Business Owner',
      content: 'Amazing product quality and fast shipping! The B2B solutions have transformed how we source our inventory.',
      rating: 5,
      avatar: 'SJ',
    },
    {
      name: 'Michael Chen',
      role: 'Tech Enthusiast',
      content: 'Found exactly what I was looking for. The electronics section has the best deals on premium gadgets.',
      rating: 5,
      avatar: 'MC',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Fashion Designer',
      content: 'The fashion collection is outstanding. Great curation of trendy and classic pieces at competitive prices.',
      rating: 5,
      avatar: 'ER',
    },
  ];

  const stats = [
    { value: '50K+', label: 'Happy Customers', icon: Users },
    { value: '10K+', label: 'Products', icon: Package },
    { value: '99.9%', label: 'Satisfaction', icon: Star },
    { value: '24/7', label: 'Support', icon: Clock },
  ];

  const howItWorks = [
    {
      step: '01',
      title: 'Browse & Discover',
      description: 'Explore thousands of curated products across multiple categories',
      icon: Search,
    },
    {
      step: '02',
      title: 'Add to Cart',
      description: 'Select your favorite items and add them to your shopping cart',
      icon: ShoppingBag,
    },
    {
      step: '03',
      title: 'Secure Checkout',
      description: 'Complete your purchase with our secure payment system',
      icon: CreditCard,
    },
    {
      step: '04',
      title: 'Fast Delivery',
      description: 'Receive your order at your doorstep with real-time tracking',
      icon: Truck,
    },
  ];

  const platformFeatures = [
    {
      title: 'E-Commerce',
      description: 'Shop from 10,000+ premium products with exclusive deals',
      icon: ShoppingBag,
      link: '/products',
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Learning Hub',
      description: 'Access 500+ courses from industry experts',
      icon: BookOpen,
      link: '/courses',
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Job Board',
      description: 'Find your dream job from top companies',
      icon: Briefcase,
      link: '/jobs',
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Community',
      description: 'Connect with professionals worldwide',
      icon: MessageSquare,
      link: '/community',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  const brandLogos = [
    { name: 'FedEx', logo: '/brandlogo/Fedex.png' },
    { name: 'DHL', logo: '/brandlogo/Dhl.png' },
    { name: 'UPS', logo: '/brandlogo/USPs.png' },
    { name: 'TNT', logo: '/brandlogo/TNT.png' },
    { name: 'Royal Mail', logo: '/brandlogo/Royal mail .png' },
    { name: 'Canada Post', logo: '/brandlogo/Canaada post .png' },
  ];

  const guarantees = [
    { icon: Shield, title: '100% Secure', description: 'SSL encrypted transactions' },
    { icon: RefreshCw, title: '30-Day Returns', description: 'Easy return policy' },
    { icon: Truck, title: 'Free Shipping', description: 'On orders over $100' },
    { icon: Headphones, title: '24/7 Support', description: 'Always here to help' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Enhanced */}
      <section className="relative h-[750px] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img src={heroBanner} alt="Hero" className="w-full h-full object-cover scale-110 animate-slow-zoom" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/75 via-black/60 to-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 opacity-40"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <div className="max-w-6xl mx-auto">
            <div className="inline-block mb-8 animate-bounce-slow">
              <Badge className="bg-gradient-to-r from-primary/40 to-secondary/40 text-white border border-white/30 backdrop-blur-xl px-6 py-3 text-sm font-semibold">
                <Sparkles className="w-4 h-4 mr-2" />
                Premium Collection 2026
              </Badge>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight animate-fade-in leading-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-300">
                Discover
              </span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-white to-secondary">
                Your World
              </span>
            </h1>

            <p className="text-lg md:text-xl lg:text-2xl mb-10 font-light text-white/90 max-w-4xl mx-auto animate-fade-in-delayed leading-relaxed">
              Experience premium shopping redefined. Discover curated collections of premium products that elevate your lifestyle with elegance, innovation, and unmatched quality.
            </p>

            <div className="max-w-2xl mx-auto mb-12 animate-fade-in-delayed-2">
              <form onSubmit={handleHeroSearch} className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-secondary/50 rounded-3xl blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative flex items-center bg-white/95 backdrop-blur-xl rounded-3xl overflow-hidden">
                  <Search className="ml-6 text-gray-400 w-5 h-5 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Search premium products..."
                    value={heroSearchQuery}
                    onChange={(e) => setHeroSearchQuery(e.target.value)}
                    className="flex-1 px-4 py-5 bg-transparent text-gray-900 placeholder-gray-500 focus:outline-none text-lg font-medium"
                  />
                  <Button
                    type="submit"
                    className="mr-2 bg-gradient-to-r from-primary to-secondary hover:shadow-lg text-white border-0 rounded-2xl px-8 py-3 transition-all duration-300 font-semibold"
                  >
                    Search
                  </Button>
                </div>
              </form>
            </div>

            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center animate-scale-in mt-6">
              <Link to="/products">
                <Button size="lg" className="bg-gradient-to-r from-white to-gray-100 hover:from-white hover:to-white text-gray-900 rounded-full px-14 py-7 text-lg font-bold shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-white/40 group">
                  <Rocket className="mr-3 w-5 h-5 group-hover:scale-110 transition-transform" />
                  Shop Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/b2b-register">
                <Button size="lg" className="bg-transparent hover:bg-white/15 text-white border-2 border-white/90 rounded-full px-14 py-7 text-lg font-bold shadow-lg transition-all duration-300 transform hover:-translate-y-1 backdrop-blur-sm hover:shadow-white/20">
                  B2B Solutions
                </Button>
              </Link>
            </div>

            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
              {/*<div className="text-white/60 text-sm mb-2">Scroll to explore</div>*/}
              {/*<div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center pt-2">*/}
              {/*  <div className="w-1 h-2 bg-white/60 rounded-full animate-pulse"></div>*/}
              {/*</div>*/}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
      </section>

      {/* Trust Badges / Guarantees */}
      <section className="py-8 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {guarantees.map((item, index) => (
              <div key={index} className="flex items-center gap-3 justify-center md:justify-start">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gradient-to-r from-primary to-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features - Enhanced */}
      <section className="py-24 bg-gradient-to-b from-background via-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 animate-bounce-slow">
              <Badge className="bg-gradient-to-r from-primary/20 to-secondary/20 text-primary text-white border border-primary/30 px-6 py-2 font-semibold">
                <Target className="w-4 h-4 mr-2" />
                All-in-One Platform
              </Badge>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Everything You Need
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">In One Place</span>
            </h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg md:text-xl">From shopping to learning to career growth - we've built a comprehensive ecosystem for your success</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {platformFeatures.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="group relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-card to-card/50 border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${feature.color} opacity-0 blur-3xl rounded-full group-hover:opacity-20 transition-all duration-500 -mr-20 -mt-20`}></div>

                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 shadow-lg`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">{feature.title}</h3>
                  <p className="text-muted-foreground mb-5 text-sm md:text-base leading-relaxed">{feature.description}</p>
                  <div className="flex items-center text-primary font-semibold text-sm group-hover:gap-3 gap-2 transition-all duration-300">
                    Explore
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Shop by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Explore our wide range of product categories to find exactly what you need</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.filter(c => c !== 'all').map((category) => {
              const count = products.filter(p => p.category === category).length;
              return (
                <Link
                  key={category}
                  to={`/products?category=${encodeURIComponent(category)}`}
                  className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                      {categoryIcons[category] || <Package className="w-6 h-6" />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{category}</h3>
                      <p className="text-sm text-muted-foreground">{count} Products</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flash Sale / Special Offers */}
      <section className="py-16 bg-gradient-to-r from-accent/10 via-accent/5 to-transparent">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center animate-pulse">
                  <Timer className="w-6 h-6 text-white" />
                </div>
                <Badge className="bg-accent text-white border-accent">Limited Time</Badge>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Flash Sale - Up to 50% Off!</h2>
              <p className="text-muted-foreground">Hurry! These deals won't last long. Shop now and save big.</p>
            </div>
            <Link to="/products">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-8">
                View All Deals
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>

          {productsLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(0, 4).map((product) => (
                <div key={product.id} className="relative">
                  <div className="absolute top-4 left-4 z-10">
                    <Badge className="bg-accent text-white border-accent">-50%</Badge>
                  </div>
                  <ProductCard product={product as any} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Featured Products</h2>
              <p className="text-muted-foreground mt-2">Handpicked premium items just for you</p>
            </div>
            <Link to="/products">
              <Button variant="ghost" className="text-primary hover:text-primary/80">
                View All
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          {productsLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : featuredProducts.length > 0 ? (
            <>
              <div className="overflow-hidden">
                <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-500 ease-in-out ${
                  isSliding ? 'transform -translate-x-full opacity-0' : 'transform translate-x-0 opacity-100'
                }`}>
                  {featuredProducts.map((product, index) => (
                    <div
                      key={`${product.id}-${currentIndex}-${index}`}
                      className={`transition-all duration-500 ease-in-out ${
                        isSliding ? 'transform translate-x-8 opacity-0' : 'transform translate-x-0 opacity-100'
                      }`}
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <ProductCard product={product as any} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center mt-12">
                <div className="group relative">
                  <button
                    onClick={handleSlideNext}
                    disabled={isSliding}
                    className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:bg-primary/90 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ArrowRight className={`w-6 h-6 text-white group-hover:translate-x-1 transition-transform duration-300 ${
                      isSliding ? 'animate-pulse' : ''
                    }`} />
                  </button>
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm text-muted-foreground whitespace-nowrap">
                      {isSliding ? 'Loading...' : 'Next Products'}
                    </span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No products available</p>
            </div>
          )}
        </div>
      </section>

      {/* How It Works - Enhanced */}
      <section className="py-24 bg-gradient-to-br from-card via-card/50 to-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 animate-bounce-slow">
              <Badge className="bg-gradient-to-r from-secondary/20 to-accent/20 text-secondary  text-white border border-secondary/30 px-6 py-2 font-semibold">
                <Zap className="w-4 h-4 mr-2" />
                Simple Process
              </Badge>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Get started in just 4 simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-20 left-[12.5%] right-[12.5%] h-1 bg-gradient-to-r from-primary via-secondary to-accent">
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent opacity-30 blur-lg"></div>
            </div>

            {howItWorks.map((item, index) => (
              <div key={index} className="relative text-center group">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-background/50 to-muted/50 border border-border/30 group-hover:border-primary/50 transition-all duration-500 opacity-0 group-hover:opacity-100"></div>

                <div className="relative inline-block mb-8">
                  <div className="absolute -inset-3 bg-gradient-to-br from-primary to-secondary rounded-2xl opacity-0 blur-xl group-hover:opacity-40 transition-all duration-500"></div>
                  <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-xl group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-10 h-10" />
                  </div>
                  <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gradient-to-br from-accent to-secondary text-white text-sm font-bold flex items-center justify-center shadow-lg border-2 border-background group-hover:scale-110 transition-transform">
                    {item.step}
                  </div>
                </div>

                <div className="relative z-10 p-4">
                  <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Enhanced */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Why Shop
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">With Us?</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">We're committed to providing you with an exceptional shopping experience</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-card to-card/50 border border-border/50 hover:border-primary/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary to-primary/50 opacity-5 rounded-full blur-3xl group-hover:opacity-20 transition-opacity"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <Package className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">Premium Products</h3>
                <p className="text-muted-foreground leading-relaxed">Carefully curated premium items from trusted brands and manufacturers worldwide. Every product is handpicked for quality and value.</p>
              </div>
            </div>

            <div className="group relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-card to-card/50 border border-border/50 hover:border-secondary/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-secondary to-secondary/50 opacity-5 rounded-full blur-3xl group-hover:opacity-20 transition-opacity"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-secondary to-secondary/70 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <Truck className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-secondary transition-colors">Fast Shipping</h3>
                <p className="text-muted-foreground leading-relaxed">Free delivery on orders over $100. Express shipping available for urgent orders with real-time tracking.</p>
              </div>
            </div>

            <div className="group relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-card to-card/50 border border-border/50 hover:border-accent/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-accent to-accent/50 opacity-5 rounded-full blur-3xl group-hover:opacity-20 transition-opacity"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-accent transition-colors">Secure Payment</h3>
                <p className="text-muted-foreground leading-relaxed">100% secure transactions with multiple payment options and buyer protection. Your safety is our priority.</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Brand Partners - Continuous Sliding */}
      <section className="py-16 bg-card border-y border-border overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-2">Trusted Shipping Partners</h2>
            <p className="text-muted-foreground">We partner with the world's leading logistics companies</p>
          </div>

          {/* Sliding Container */}
          <div className="relative w-full overflow-hidden">
            <div className="flex gap-8 md:gap-16 w-max animate-slide-infinite">
              {/* First set of logos */}
              {brandLogos.map((brand, index) => (
                <div key={`set1-${index}`} className="w-24 h-16 flex items-center justify-center flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
                  <img src={brand.logo} alt={brand.name} className="max-h-full max-w-full object-contain" />
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {brandLogos.map((brand, index) => (
                <div key={`set2-${index}`} className="w-24 h-16 flex items-center justify-center flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
                  <img src={brand.logo} alt={brand.name} className="max-h-full max-w-full object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Enhanced */}
      <section className="py-24 bg-gradient-to-br from-muted/20 via-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 animate-bounce-slow">
              <Badge className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-white border border-yellow-500/30 px-6 py-2 font-semibold">
                <Star className="w-4 h-4 mr-2 fill-yellow-500" />
                Customer Reviews
              </Badge>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              What Our Customers
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-orange-500">Say About Us</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Join thousands of satisfied customers worldwide</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="group relative p-8 rounded-3xl bg-gradient-to-br from-card to-card/50 border border-border/50 hover:border-primary/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="absolute top-6 right-6 text-7xl text-primary/10 font-serif group-hover:text-primary/20 transition-colors">
                  "
                </div>

                <div className="flex items-center gap-1 mb-6 relative z-10">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>

                <p className="text-foreground mb-8 relative z-10 leading-relaxed text-lg">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-foreground group-hover:text-primary transition-colors">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Platform CTA - Enhanced */}
      <section className="py-24 bg-gradient-to-br from-primary via-primary/95 to-secondary overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-white">
              <div className="inline-block mb-6 animate-bounce-slow">
                <Badge className="bg-white/20 text-white border border-white/30 px-6 py-2 font-semibold">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Learning Hub
                </Badge>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">Upskill Your Career</h2>
              <p className="text-lg text-white/90 mb-10 leading-relaxed">
                Access 500+ courses in technology, business, design, and more. Learn from industry experts and earn certificates to boost your career.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="group flex items-center gap-3 p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white font-semibold">500+ Courses</span>
                </div>
                <div className="group flex items-center gap-3 p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white font-semibold">Expert Instructors</span>
                </div>
                <div className="group flex items-center gap-3 p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white font-semibold">Certificates</span>
                </div>
                <div className="group flex items-center gap-3 p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white font-semibold">Learn Anytime</span>
                </div>
              </div>
              <Link to="/courses">
                <Button size="lg" className="bg-white hover:bg-white/95 text-primary rounded-full px-12 py-6 text-lg font-bold shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 group">
                  Browse Courses
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <div className="relative hidden lg:block">
              <div className="aspect-square max-w-md mx-auto">
                <div className="absolute -inset-4 bg-gradient-to-br from-white/20 to-white/10 rounded-3xl blur-2xl"></div>
                <div className="relative bg-white/10 rounded-3xl backdrop-blur-sm border border-white/20 p-8 flex flex-col items-center justify-center h-full group hover:border-white/40 transition-all duration-500">
                  <div className="w-28 h-28 rounded-2xl bg-white/20 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    <Play className="w-14 h-14 text-white" />
                  </div>
                  <p className="text-white text-2xl font-bold text-center">Start Learning Today</p>
                  <p className="text-white/80 mt-4 text-center">Transform your skills with our comprehensive courses</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Section - Enhanced */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block mb-6 animate-bounce-slow">
                <Badge className="bg-gradient-to-r from-primary/20 to-secondary/20 text-primary text-white border border-primary/30 px-6 py-2 font-semibold">
                  <Briefcase className="w-4 h-4 mr-2" />
                  For Businesses
                </Badge>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8 leading-tight">
                B2B Solutions for
                <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Your Business</span>
              </h2>
              <p className="text-muted-foreground mb-10 text-lg leading-relaxed">
                Access exclusive wholesale pricing, bulk ordering capabilities, and dedicated account management. Join hundreds of businesses that trust us for their supply chain needs.
              </p>
              <div className="space-y-4 mb-10">
                {[
                  { icon: TrendingUp, text: 'Wholesale pricing up to 40% off' },
                  { icon: Users, text: 'Dedicated account manager' },
                  { icon: CreditCard, text: 'Flexible payment terms' },
                  { icon: Truck, text: 'Priority shipping & support' },
                ].map((item, index) => (
                  <div key={index} className="group flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-primary/5 to-secondary/5 hover:from-primary/10 hover:to-secondary/10 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <item.icon className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-foreground font-semibold text-lg">{item.text}</span>
                  </div>
                ))}
              </div>
              <Link to="/b2b-register">
                <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg text-white rounded-full px-12 py-6 text-lg font-bold transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 group shadow-lg">
                  Register as B2B Customer
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <div className="relative">
              <div className="aspect-square max-w-md mx-auto rounded-3xl bg-gradient-to-br from-primary/10 via-primary/5 to-secondary/10 flex items-center justify-center border border-primary/20 hover:border-primary/40 transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 text-center">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Globe className="w-16 h-16 text-white" />
                  </div>
                  <p className="text-3xl font-bold text-primary mb-2">Global Reach</p>
                  <p className="text-muted-foreground text-lg">Serving 100+ countries worldwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter - Enhanced */}
      <section className="py-24 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-8 animate-bounce-slow">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent to-orange-500 flex items-center justify-center shadow-xl">
                <Gift className="w-10 h-10 text-white" />
              </div>
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Get 10% Off
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent to-orange-500">Your First Order</span>
            </h2>

            <p className="text-muted-foreground mb-10 text-lg md:text-xl max-w-2xl mx-auto">
              Subscribe to our newsletter for exclusive deals, new arrivals, insider tips, and early access to special events.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-6">
              <div className="relative flex-1">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full px-6 py-4 rounded-full border border-border bg-background/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-foreground placeholder-muted-foreground font-medium transition-all duration-300"
                />
              </div>
              <Button type="submit" size="lg" className="bg-gradient-to-r from-accent to-orange-500 hover:shadow-xl text-white rounded-full px-12 font-bold transition-all duration-300 group">
                Subscribe
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>

            <p className="text-sm text-muted-foreground">
              By subscribing, you agree to our Privacy Policy and consent to receive updates.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

