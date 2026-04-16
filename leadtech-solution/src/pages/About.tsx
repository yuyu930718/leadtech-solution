import { ShieldCheck, Award, Globe, Users, CheckCircle } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export default function About() {
  const { language, t } = useLanguage();

  const stats = [
    { label: language === 'en' ? 'Years Experience' : '行业经验', value: '10+' },
    { label: language === 'en' ? 'Product Categories' : '产品类别', value: '50+' },
    { label: language === 'en' ? 'Countries Exported' : '出口国家', value: '30+' },
    { label: language === 'en' ? 'EU Certifications' : '欧盟认证', value: '100%' },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-600/10 blur-3xl rounded-full" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-8">{t.nav.about}</h1>
          <p className="text-xl text-slate-300 max-w-3xl leading-relaxed">
            LeadTech Solution GmbH is a premier German-based export company specializing in high-quality, EU-compliant industrial and consumer products. 
            We bridge the gap between European quality standards and global market demands.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center p-8 bg-slate-50 rounded-2xl border border-slate-100 transition-transform hover:-translate-y-1">
                <div className="text-4xl font-bold text-primary-600 mb-2">{stat.value}</div>
                <div className="text-sm font-semibold text-slate-600 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose LeadTech Solution?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Our commitment to quality and compliance defines everything we do.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <ShieldCheck className="w-10 h-10" />,
                title: "Uncompromising Compliance",
                desc: "We ensure every product meets the strictest EU standards, including EFSA for food, REACH for chemicals, and OK Compost for packaging."
              },
              {
                icon: <Award className="w-10 h-10" />,
                title: "German Quality Assurance",
                desc: "Headquartered in Germany, we apply rigorous quality control measures and partner only with certified manufacturers."
              },
              {
                icon: <Globe className="w-10 h-10" />,
                title: "Global Export Expertise",
                desc: "Our team handles complex logistics and regulatory requirements, providing a seamless export experience for our international partners."
              }
            ].map((value, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 bg-primary-50 text-primary-600 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300 transform group-hover:rotate-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[40px] p-12 lg:p-24 border border-slate-200 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-8">Our Mission</h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  At LeadTech Solution GmbH, our mission is to provide global businesses with access to premium, compliant products that drive sustainable growth. 
                  We believe in transparency, reliability, and the power of quality to transform industries.
                </p>
                <div className="space-y-4">
                  {[
                    "100% Transparency in Sourcing",
                    "Rigorous Multi-stage Testing",
                    "Sustainable and Ethical Practices",
                    "Continuous Compliance Monitoring"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-primary-600" />
                      <span className="font-semibold text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative aspect-video lg:aspect-square bg-slate-900 rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Globe className="w-32 h-32 text-primary-500/20 animate-pulse" />
                </div>
                <div className="absolute bottom-12 left-12 right-12">
                  <div className="p-8 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                    <p className="text-white font-medium italic text-lg leading-relaxed">
                      "Excellence in export is not just about moving goods; it's about delivering trust across borders."
                    </p>
                    <p className="text-primary-400 mt-4 font-bold uppercase tracking-widest text-sm">— Management Board</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
