import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { products } from '../data/products';
import { Search, Filter, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function ProductList() {
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = Array.from(new Set(products.map(p => p.category)));

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description[language].toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">{t.products.title}</h1>
          <p className="text-slate-600 text-lg max-w-3xl">{t.products.description}</p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          {/* Search */}
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder={language === 'en' ? 'Search products...' : '搜索产品...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all outline-none"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center space-x-4 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
            <Filter className="w-5 h-5 text-slate-400 shrink-0" />
            <button
              onClick={() => setSelectedCategory('all')}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300',
                selectedCategory === 'all' 
                  ? 'bg-primary-600 text-white shadow-md' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-500'
              )}
            >
              {t.common.all}
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300',
                  selectedCategory === cat 
                    ? 'bg-primary-600 text-white shadow-md' 
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-500'
                )}
              >
                {t.products.categories[cat as keyof typeof t.products.categories]}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden product-card-hover flex flex-col h-full"
            >
              {/* Image Placeholder */}
              <div className="aspect-video bg-slate-100 flex items-center justify-center overflow-hidden">
                <div className="text-slate-400 text-sm font-medium flex flex-col items-center">
                  <Tag className="w-8 h-8 mb-2 opacity-50" />
                  <span>{t.products.categories[product.category as keyof typeof t.products.categories]}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center space-x-2 text-xs font-bold text-primary-600 mb-3 uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>EU Compliant</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {product.name[language]}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                  {product.description[language]}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                  <div className="flex flex-wrap gap-2">
                    {product.euStandards.slice(0, 2).map(std => (
                      <span key={std} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold uppercase tracking-tight">
                        {std}
                      </span>
                    ))}
                  </div>
                  <div className="text-primary-600 flex items-center font-semibold text-sm">
                    {t.common.readMore}
                    <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-24 bg-white rounded-2xl border-2 border-dashed border-slate-200">
            <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              {language === 'en' ? 'No products found' : '未找到相关产品'}
            </h3>
            <p className="text-slate-500">
              {language === 'en' ? 'Try adjusting your search or category filter.' : '请尝试调整搜索词或分类筛选。'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
