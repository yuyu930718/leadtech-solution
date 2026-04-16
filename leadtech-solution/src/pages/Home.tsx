import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, CheckCircle, Package, Truck } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { products } from '../data/products';

export default function Home() {
  const { language, t } = useLanguage();

  // Get first 4 unique categories for featured section
  const categories = Array.from(new Set(products.map(p => p.category))).slice(0, 4);
  const featuredProducts = categories.map(cat => products.find(p => p.category === cat)!);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center bg-slate-900 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-primary-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-primary-800/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl text-white">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-primary-500/10 border border-primary-500/20 rounded-full text-primary-400 text-xs font-semibold mb-6">
              <ShieldCheck className="w-4 h-4" />
              <span>EU Export Compliant Supplier</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {t.hero.title}
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
              {t.hero.description}
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/products" 
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:-translate-y-0.5"
              >
                {t.hero.viewProducts}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link 
                to="/contact" 
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg backdrop-blur-sm transition-all duration-300"
              >
                {t.hero.contactUs}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-b border-slate-100 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex items-center space-x-3 text-slate-600">
              <CheckCircle className="w-6 h-6 text-primary-600" />
              <span className="font-semibold text-sm">EFSA Standard</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-600">
              <CheckCircle className="w-6 h-6 text-primary-600" />
              <span className="font-semibold text-sm">REACH Certified</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-600">
              <CheckCircle className="w-6 h-6 text-primary-600" />
              <span className="font-semibold text-sm">OK Compost</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-600">
              <CheckCircle className="w-6 h-6 text-primary-600" />
              <span className="font-semibold text-sm">FSC Certified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{t.products.title}</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">{t.products.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Link 
                key={product.id}
                to="/products"
                className="group p-8 bg-white border border-slate-200 rounded-xl hover:border-primary-600 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                  <Package className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {t.products.categories[product.category as keyof typeof t.products.categories]}
                </h3>
                <p className="text-slate-600 text-sm mb-6 line-clamp-2">
                  {product.description[language]}
                </p>
                <div className="flex items-center text-primary-600 font-semibold text-sm">
                  {t.common.readMore}
                  <ArrowRight className="ml-1 w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Professional EU Export Partner</h2>
              <ul className="space-y-6">
                {[
                  { title: "Full Compliance", desc: "All products meet EFSA, REACH, and relevant EU regulations." },
                  { title: "Global Logistics", desc: "Efficient shipping routes and expert customs clearance support." },
                  { title: "Quality Control", desc: "Rigorous testing and certification for every batch of goods." },
                  { title: "Expert Support", desc: "Multilingual team with deep knowledge of European market requirements." }
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-4">
                    <div className="mt-1 bg-primary-600 p-1 rounded-full">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-slate-400">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-square bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700 overflow-hidden group">
                <Truck className="w-48 h-48 text-primary-500/20 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <span className="text-6xl font-bold text-primary-500 mb-2">10+</span>
                  <span className="text-xl font-semibold text-slate-300">Years of Export Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
