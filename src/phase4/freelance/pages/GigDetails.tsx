import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Share2, Heart, ShieldCheck } from 'lucide-react';
import { useGigs } from '../hooks/useGigs';
import ImageSlider from '../components/ImageSlider';
import PackagesTable from '../components/PackagesTable';
import SellerCard from '../components/SellerCard';
import GigReviews from '../components/GigReviews';
import GigFAQs from '../components/GigFAQs';
import { GigPackage } from '../types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

const GigDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getGigById } = useGigs();
  const { toast } = useToast();

  const gig = getGigById(id || '');

  if (!gig) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Gig not found</h1>
          <Link to="/freelance">
            <Button>Browse Services</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleOrderClick = (pkg: GigPackage) => {
    toast({
      title: 'Package Selected',
      description: `You selected the ${pkg.title} package for $${pkg.price}`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/freelance" className="text-muted-foreground hover:text-foreground">
              Marketplace
            </Link>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{gig.category}</span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <span className="truncate">{gig.title.slice(0, 40)}...</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title & Actions */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <h1 className="text-2xl md:text-3xl font-bold leading-tight">
                  {gig.title}
                </h1>
                <div className="flex gap-2 flex-shrink-0">
                  <Button variant="ghost" size="icon">
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {gig.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Image Slider */}
            <ImageSlider images={gig.images} title={gig.title} />

            {/* Mobile Packages (shown on smaller screens) */}
            <div className="lg:hidden">
              <PackagesTable packages={gig.packages} onOrderClick={handleOrderClick} />
            </div>

            {/* Tabs Content */}
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0">
                <TabsTrigger
                  value="description"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
                >
                  Description
                </TabsTrigger>
                <TabsTrigger
                  value="seller"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
                >
                  About Seller
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
                >
                  Reviews ({gig.reviewCount})
                </TabsTrigger>
                <TabsTrigger
                  value="faq"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
                >
                  FAQ
                </TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="pt-6">
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <div className="whitespace-pre-wrap text-muted-foreground leading-relaxed">
                    {gig.description}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="seller" className="pt-6">
                <SellerCard seller={gig.seller} />
              </TabsContent>

              <TabsContent value="reviews" className="pt-6">
                <GigReviews
                  reviews={gig.reviews}
                  averageRating={gig.rating}
                  totalReviews={gig.reviewCount}
                />
              </TabsContent>

              <TabsContent value="faq" className="pt-6">
                <GigFAQs faqs={gig.faqs} />
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Packages & Seller */}
          <div className="hidden lg:block space-y-6">
            <div className="sticky top-24 space-y-6">
              {/* Packages Table */}
              <PackagesTable packages={gig.packages} onOrderClick={handleOrderClick} />

              {/* Trust Badges */}
              <div className="border border-border rounded-xl p-5 bg-card">
                <div className="flex items-center gap-3 text-sm">
                  <ShieldCheck className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="font-medium">Order with confidence</p>
                    <p className="text-muted-foreground">Money back guarantee</p>
                  </div>
                </div>
              </div>

              {/* Seller Card */}
              <SellerCard seller={gig.seller} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GigDetails;
