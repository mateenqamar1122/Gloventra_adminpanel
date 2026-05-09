import React from 'react';
import { mockProducts } from '@/data/mockProducts';
import ProductCard from '@/components/ProductCard';
import { Badge } from '@/components/ui/badge';
import { Shirt } from 'lucide-react';

const Fashion = () => {
  const fashionProducts = mockProducts.filter(product => product.category === 'Fashion');

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Shirt className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Fashion</h1>
            <Badge variant="secondary" className="ml-2">{fashionProducts.length} Products</Badge>
          </div>
          <p className="text-muted-foreground">Explore trending fashion and accessories</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {fashionProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Fashion;