import React, { useState } from 'react';
import { mockProducts } from '@/data/mockProducts';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Store, ShoppingBag } from 'lucide-react';

const Marketplace = () => {
  const [selectedMarketplace, setSelectedMarketplace] = useState<string>('all');
  
  const marketplaceProducts = mockProducts.filter(product => product.marketplace);
  const marketplaces = ['all', ...Array.from(new Set(marketplaceProducts.map(p => p.marketplace).filter(Boolean))) as string[]];
  
  const filteredProducts = selectedMarketplace === 'all' 
    ? marketplaceProducts 
    : marketplaceProducts.filter(p => p.marketplace === selectedMarketplace);

  const getMarketplaceStats = (marketplace: string) => {
    if (marketplace === 'all') return marketplaceProducts.length;
    return marketplaceProducts.filter(p => p.marketplace === marketplace).length;
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Store className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Marketplace</h1>
          </div>
          <p className="text-muted-foreground">Browse products from top marketplaces worldwide</p>
        </div>

        {/* Marketplace Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {marketplaces.map((marketplace) => (
            <button
              key={marketplace}
              onClick={() => setSelectedMarketplace(marketplace)}
              className={`p-4 rounded-xl border transition-all ${
                selectedMarketplace === marketplace
                  ? 'border-primary bg-primary/10'
                  : 'border-border bg-card hover:border-primary/50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <ShoppingBag className={`w-5 h-5 ${selectedMarketplace === marketplace ? 'text-primary' : 'text-muted-foreground'}`} />
                <Badge variant="secondary">{getMarketplaceStats(marketplace)}</Badge>
              </div>
              <p className={`font-semibold capitalize ${selectedMarketplace === marketplace ? 'text-primary' : 'text-foreground'}`}>
                {marketplace === 'all' ? 'All Marketplaces' : marketplace}
              </p>
            </button>
          ))}
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2 flex-wrap mb-6">
          {marketplaces.map((marketplace) => (
            <Button
              key={marketplace}
              variant={selectedMarketplace === marketplace ? 'default' : 'outline'}
              onClick={() => setSelectedMarketplace(marketplace)}
              className="rounded-full capitalize"
              size="sm"
            >
              {marketplace === 'all' ? 'All' : marketplace}
              <Badge variant="secondary" className="ml-2 bg-background/20">
                {getMarketplaceStats(marketplace)}
              </Badge>
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No products found</h3>
            <p className="text-muted-foreground">Try selecting a different marketplace</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Marketplace;