import { useState, useEffect } from 'react';
import {
  MessageCircle,
  Send,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  Shield,
  Package,
  Layers,
  Mail,
  Award,
  Check
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { COMPANY_INFO, getGmailUrl } from '../data/company';

interface ProductDetailPageProps {
  productId: string;
  onOpenQuoteModal: (productId?: string) => void;
  onNavigate: (hash: string) => void;
}

export function ProductDetailPage({ productId, onOpenQuoteModal, onNavigate }: ProductDetailPageProps) {
  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
  const galleryImages = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    setOpenFaqIndex(0);
    setSelectedImageIndex(0);
  }, [productId]);

  const activeImage = galleryImages[selectedImageIndex] || product.image;

  const relatedProducts = PRODUCTS.filter(
    p => p.id !== product.id && (p.category === product.category || p.polymerType === product.polymerType)
  ).slice(0, 3);

  const whatsappMessage = encodeURIComponent(
    `Hello OM POLYMERS, I am interested in your ${product.name}. Please share product details, technical specifications, and bulk/export pricing.`
  );
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${whatsappMessage}`;

  const gmailUrl = getGmailUrl({
    subject: `Bulk & Export Inquiry - ${product.name} | OM POLYMERS`,
    body: `Hello OM POLYMERS,\n\nI would like to inquire about ${product.name}.\nPlease share technical specifications, available sizes/colours, packaging, MOQ, and FOB/CIF pricing.\n\nRegards,`
  });

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="py-8 sm:py-14 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">

        {/* Breadcrumb + Back Link */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <button onClick={() => onNavigate('#')} className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <button onClick={() => onNavigate('#products')} className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
              Products
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-slate-900 dark:text-white font-bold truncate">
              {product.name}
            </span>
          </nav>

          <button
            onClick={() => onNavigate('#products')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            All Products
          </button>
        </div>

        {/* HERO SHOWCASE — Inspired by Reference Design (Clean Image Left, Title + Accent Subtitle + Highlights List + Action Buttons Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column: Product Photo (5 cols, sticky on desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 shadow-lg relative aspect-4/3 lg:aspect-square">
              <img
                src={activeImage}
                alt={product.alt}
                className="w-full h-full object-cover object-center transition-opacity duration-200"
              />
              {/* Clean Corner Quality Badge matching reference layout */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs shadow-md border border-slate-200/80 dark:border-slate-700">
                <div className="w-7 h-7 rounded-full bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <span className="text-[11px] font-extrabold text-slate-900 dark:text-white block">
                    100% Virgin Quality
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                    {product.polymerType}
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Thumbnail Gallery Strip (matches reference design) */}
            {galleryImages.length > 1 && (
              <div
                className={`grid gap-2.5 ${
                  galleryImages.length === 2
                    ? 'grid-cols-2'
                    : galleryImages.length === 3 || galleryImages.length === 6
                    ? 'grid-cols-3'
                    : 'grid-cols-4'
                }`}
              >
                {galleryImages.map((imgSrc, idx) => {
                  const isActive = idx === selectedImageIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImageIndex(idx)}
                      aria-label={`View ${product.name} image ${idx + 1}`}
                      className={`aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-slate-100 dark:bg-slate-800 ${
                        isActive
                          ? 'border-blue-600 dark:border-blue-400 ring-2 ring-blue-600/20 shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 opacity-75 hover:opacity-100 hover:border-blue-400/60'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={`${product.name} view ${idx + 1}`}
                        className="w-full h-full object-cover object-center"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Quick Key Spec Chips Under Photo */}
            <div className="grid grid-cols-2 gap-2.5">
              {product.highlights.slice(0, 4).map((item, idx) => (
                <div
                  key={idx}
                  className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 text-xs font-semibold text-slate-800 dark:text-slate-200 text-center"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Title, Left-Border Subtitle, Intro, Checkmark Product Highlights, Quote & WhatsApp Buttons (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                {product.seoHeadline}
              </h1>

              {/* Editorial Subtitle with Crisp Left Vertical Accent Bar */}
              <p className="mt-3 pl-3.5 border-l-3 border-blue-600 dark:border-blue-400 text-sm sm:text-[15px] italic text-slate-600 dark:text-slate-300 leading-relaxed">
                {product.seoSubtitle}
              </p>
            </div>

            {/* Lead Overview Paragraph */}
            <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-[1.75]">
              {product.fullDescriptionParagraphs[0]}
            </p>

            {/* PRODUCT HIGHLIGHTS Checkmark List (matching reference design) */}
            <div className="pt-1 space-y-3">
              <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-900 dark:text-white">
                Product Highlights
              </h2>
              <ul className="space-y-3">
                {product.detailedFeatures.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/80 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <span>
                      <strong className="font-bold text-slate-900 dark:text-white">{item.title}</strong>
                      {' – '}
                      {item.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Action Buttons (matching reference design) */}
            <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onOpenQuoteModal(product.id)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Request a Quote
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 border-2 border-emerald-600/80 dark:border-emerald-500/70 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Sticky Section Jump Navigation */}
        <div className="sticky top-16 sm:top-20 z-20 -mx-4 px-4 sm:mx-0 sm:px-0 py-2.5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs border-y border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'features', label: 'Key Features' },
              { id: 'applications', label: 'Applications' },
              { id: 'export-details', label: 'Export Details' },
              { id: 'faqs', label: 'FAQs' },
              { id: 'why-choose', label: 'Why OM POLYMERS' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className="shrink-0 px-3.5 py-2 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-950/60 dark:hover:text-blue-400 transition-colors cursor-pointer"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* OVERVIEW & TECHNICAL SPECS */}
        <section id="overview" className="scroll-mt-36 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 block mb-1">
                Product Overview
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Engineered Quality for {product.name}
              </h2>
            </div>

            <div className="space-y-4">
              {product.fullDescriptionParagraphs.slice(1).map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-[1.8]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Quick Packing & Sectors */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Package className="w-4 h-4" />
                </div>
                <div className="text-xs sm:text-sm">
                  <span className="font-bold text-slate-900 dark:text-white block">Packaging Options</span>
                  <span className="text-slate-600 dark:text-slate-400 leading-snug">{product.packingSummary}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="text-xs sm:text-sm">
                  <span className="font-bold text-slate-900 dark:text-white block">Primary Sectors</span>
                  <span className="text-slate-600 dark:text-slate-400 leading-snug">{product.sectorSummary}</span>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-900/40 space-y-1.5">
              <h3 className="text-sm font-bold text-blue-900 dark:text-blue-300">
                Raw Material & Formulation
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {product.materialInfo}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Technical Specifications
              </h3>
              <dl className="divide-y divide-slate-200/80 dark:divide-slate-700/80 text-xs sm:text-sm">
                {product.technicalSpecs.map((spec, idx) => (
                  <div key={idx} className="py-2.5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-4">
                    <dt className="text-slate-500 dark:text-slate-400 font-medium shrink-0">{spec.label}</dt>
                    <dd className="text-slate-900 dark:text-white font-bold sm:text-right break-words">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Standard & Custom Colours
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.availableColors.map((color, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-md text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                  >
                    {color}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* KEY FEATURES & PRODUCT ADVANTAGES (8 Numbered Cards) */}
        <section id="features" className="scroll-mt-36 pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Key Features & Product Advantages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {product.detailedFeatures.map((feature, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/40 transition-colors flex gap-4 items-start"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums shadow-xs">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* APPLICATIONS & WHY CHOOSE OM POLYMERS */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <div
            id="applications"
            className="scroll-mt-36 p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-4"
          >
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Applications of {product.name}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                Our {product.name.toLowerCase()} is widely suitable for:
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {product.applications.map((app, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <span className="leading-snug">{app}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            id="why-choose"
            className="scroll-mt-36 p-6 sm:p-8 rounded-2xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200/70 dark:border-blue-900/40 space-y-4"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 flex items-center gap-1.5 mb-1">
                <Award className="w-3.5 h-3.5" />
                Quality & Supply Commitment
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {product.whyChooseTitle}
              </h2>
            </div>
            <ul className="grid grid-cols-1 gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
              {product.whyChoosePoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span className="leading-snug font-medium">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* EXPORT DETAILS TABLE — Matching Reference Image 2 */}
        <section id="export-details" className="scroll-mt-36 space-y-5">
          <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Export Details
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px] text-left border-collapse">
                <thead>
                  <tr className="bg-blue-50/80 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                    <th className="py-3.5 px-5 sm:px-6 text-xs sm:text-sm font-bold text-slate-900 dark:text-white w-2/5 border-r border-slate-200/70 dark:border-slate-700">
                      Details
                    </th>
                    <th className="py-3.5 px-5 sm:px-6 text-xs sm:text-sm font-bold text-slate-900 dark:text-white w-3/5">
                      Information
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm">
                  {product.exportDetails.map((row, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3.5 px-5 sm:px-6 font-medium text-slate-700 dark:text-slate-300 border-r border-slate-200/70 dark:border-slate-800">
                        {row.label}
                      </td>
                      <td className="py-3.5 px-5 sm:px-6 text-slate-900 dark:text-white font-semibold">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQs ACCORDION — Matching Reference Image 3 */}
        <section id="faqs" className="scroll-mt-36 space-y-5">
          <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 py-4 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50/40 dark:bg-slate-800/20">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* CLOSING SUPPLIER STATEMENT & CTA BANNER */}
        <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-7 sm:p-10 lg:p-12 shadow-xl">
          <div className="max-w-4xl space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-300 block">
              Bulk Orders & Export Enquiries
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              {product.closingSection.heading}
            </h2>
            <div className="space-y-3 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
              {product.closingSection.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="pt-3 flex flex-col sm:flex-row flex-wrap gap-3">
              <button
                onClick={() => onOpenQuoteModal(product.id)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Request a Quote
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Enquiry
              </a>
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email via Gmail
              </a>
            </div>
          </div>
        </section>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 block">
                  Complementary Cordage
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  Related Products
                </h3>
              </div>
              <button
                onClick={() => onNavigate('#products')}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                View Full Catalogue →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map(rel => (
                <div
                  key={rel.id}
                  onClick={() => onNavigate(`#product-${rel.id}`)}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all cursor-pointer group"
                >
                  <div className="aspect-4/3 rounded-xl overflow-hidden mb-3 bg-slate-100 dark:bg-slate-700">
                    <img
                      src={rel.image}
                      alt={rel.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {rel.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {rel.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
