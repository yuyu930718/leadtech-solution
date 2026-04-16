import { useParams, useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { products } from '../data/products';
import { ArrowLeft, ShieldCheck, Target, Award, Mail, Phone, ExternalLink } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language, t } = useLanguage();

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Product Not Found</h1>
        <button 
          onClick={() => navigate('/products')}
          className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          {t.common.back}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs & Back */}
        <div className="mb-12">
          <button 
            onClick={() => navigate('/products')}
            className="flex items-center space-x-2 text-slate-500 hover:text-primary-600 transition-colors mb-6 group"
          >
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            <span className="font-medium">{t.common.back}</span>
          </button>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-primary-600 mb-3 uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>EU Export Compliant</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">{product.name[language]}</h1>
              <p className="text-xl text-slate-600 max-w-2xl">{product.description[language]}</p>
            </div>
            <Link 
              to="/contact" 
              className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-primary-600/20 transform hover:-translate-y-0.5"
            >
              <Mail className="mr-2 w-5 h-5" />
              {t.common.inquiry}
            </Link>
          </div>
        </div>

        {/* Product Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Image Placeholder */}
            <div className="aspect-video bg-white rounded-3xl border border-slate-200 flex items-center justify-center overflow-hidden shadow-sm relative group">
              <div className="text-slate-300 flex flex-col items-center">
                <ShieldCheck className="w-24 h-24 mb-4 opacity-10" />
                <span className="font-bold text-lg opacity-20 uppercase tracking-widest italic text-slate-900 group-hover:opacity-30 transition-opacity">
                  LeadTech Solution GmbH - Product Image Placeholder
                </span>
                <span className="text-sm opacity-30 mt-2 italic text-slate-900 group-hover:opacity-40 transition-opacity">
                  {product.name[language]} | Category: {t.products.categories[product.category as keyof typeof t.products.categories]}
                </span>
              </div>
              <div className="absolute top-6 right-6 flex flex-wrap gap-3">
                {product.euStandards.map(std => (
                  <span key={std} className="px-4 py-1 bg-primary-600 text-white rounded-full text-xs font-bold shadow-md">
                    {std}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                <Award className="w-6 h-6 mr-3 text-primary-600" />
                {t.products.features}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.features[language].map((feature, i) => (
                  <div key={i} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary-50 text-primary-600 rounded-lg flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <span className="text-slate-700 font-medium leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* EU Compliance Card */}
            <div className="p-8 bg-slate-900 rounded-3xl text-white shadow-2xl relative overflow-hidden group">
              <ShieldCheck className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-32 h-32 text-primary-500/10 group-hover:text-primary-500/20 transition-colors" />
              <h3 className="text-xl font-bold mb-6 flex items-center relative z-10">
                <ShieldCheck className="w-6 h-6 mr-3 text-primary-500" />
                {t.products.euCompliance}
              </h3>
              <div className="flex flex-wrap gap-3 relative z-10 mb-8">
                {product.euStandards.map(std => (
                  <span key={std} className="px-4 py-1.5 bg-primary-600 text-white rounded-lg text-xs font-bold uppercase tracking-widest shadow-lg shadow-primary-900/50">
                    {std}
                  </span>
                ))}
              </div>
              <p className="text-slate-400 text-sm leading-relaxed relative z-10">
                {language === 'en' 
                  ? 'All our products are rigorously tested to ensure full compliance with European Union export standards and regulations.' 
                  : '我们的所有产品都经过严格测试，以确保完全符合欧盟出口标准和法规。'}
              </p>
            </div>

            {/* Target Audience Card */}
            <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                <Target className="w-6 h-6 mr-3 text-primary-600" />
                {t.products.targetAudience}
              </h3>
              <ul className="space-y-4">
                {product.targetAudience[language].map((target, i) => (
                  <li key={i} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl group hover:bg-primary-50 transition-colors">
                    <div className="w-2 h-2 bg-primary-600 rounded-full group-hover:scale-125 transition-transform" />
                    <span className="text-slate-700 font-medium text-sm">{target}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact Card */}
            <div className="p-8 bg-primary-600 rounded-3xl text-white shadow-xl shadow-primary-600/20 group">
              <h3 className="text-xl font-bold mb-6">{language === 'en' ? 'Direct Contact' : '直接联系'}</h3>
              <div className="space-y-6">
                <a href="mailto:contact@leadtech-solution.com" className="flex items-center space-x-4 hover:bg-white/10 p-3 -m-3 rounded-2xl transition-colors">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs text-primary-200 font-bold uppercase tracking-tighter">Email</p>
                    <p className="font-bold truncate">contact@leadtech-solution.com</p>
                  </div>
                </a>
                <a href="tel:+491234567890" className="flex items-center space-x-4 hover:bg-white/10 p-3 -m-3 rounded-2xl transition-colors">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-primary-200 font-bold uppercase tracking-tighter">Phone</p>
                    <p className="font-bold">+49 (0) 123 4567 890</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
