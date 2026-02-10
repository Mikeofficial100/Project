import React from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function Products() {
  const categories = [...new Set(products.map(product => product.category))];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Products</h1>
          <p className="text-xl text-gray-600">Explore our complete collection of high-quality products</p>
        </div>

        <div className="mb-8">
          <p className="text-gray-700 text-center max-w-3xl mx-auto">
            Discover a wide range of electronics, gadgets, and accessories. Each product is carefully
            selected for quality and performance. Click on any product to view detailed information
            and make a purchase.
          </p>
        </div>

        {categories.map(category => (
          <div key={category} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">{category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.filter(product => product.category === category).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        ))}

        <div className="mt-12 text-center">
          <div className="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Need Help?</h3>
            <p className="text-gray-600 mb-4">
              Contact our support team for any questions about our products.
            </p>
            <div className="text-sm text-gray-500">
              <p>Email: support@ecommerce-store.com</p>
              <p>Phone: +1 (555) 123-4567</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
