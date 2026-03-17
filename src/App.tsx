import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Wrench, 
  ShieldCheck, 
  Clock, 
  Phone, 
  MapPin, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  Settings, 
  Battery, 
  Car, 
  Menu, 
  X,
  ArrowRight
} from 'lucide-react';

// --- Components ---

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string, key?: React.Key }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98], delay }}
    className={className}
  >
    {children}
  </motion.div>
);

const Button = ({ children, variant = 'primary', className = "", ...props }: any) => {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 text-sm font-medium transition-all duration-300 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary: "bg-sky-500 text-white hover:bg-sky-400 hover:shadow-[0_0_20px_rgba(14,165,233,0.4)] focus:ring-sky-500",
    secondary: "bg-slate-800 text-white hover:bg-slate-700 border border-slate-700 hover:border-slate-600 focus:ring-slate-500",
    outline: "bg-transparent text-slate-900 border border-slate-300 hover:border-slate-900 focus:ring-slate-900",
    white: "bg-white text-slate-900 hover:bg-slate-50 hover:shadow-lg focus:ring-white"
  };
  
  return (
    <button className={`${baseStyle} ${variants[variant as keyof typeof variants]} ${className}`} {...props}>
      {children}
    </button>
  );
};

// --- Main App ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-sky-500/30">
      
      {/* --- Navigation --- */}
      <header 
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 border-b ${
          isScrolled 
            ? 'bg-slate-950/80 backdrop-blur-md border-slate-800 py-3' 
            : 'bg-transparent border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-lg shadow-sky-500/20">
                <Wrench className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-white leading-none">MARSHALL</span>
                <span className="text-[10px] font-medium tracking-widest text-slate-400 uppercase leading-tight mt-0.5">Automotive & Tyres</span>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {['Services', 'About Us', 'Reviews', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`} 
                  className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* CTA & Mobile Toggle */}
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-4">
                <a href="tel:033594114" className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-2 transition-colors">
                  <Phone className="w-4 h-4" />
                  (03) 359 4114
                </a>
                <Button variant="primary" className="py-2 px-5 text-sm">
                  Book Service
                </Button>
              </div>
              <button 
                className="md:hidden text-slate-300 hover:text-white p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-slate-950/95 backdrop-blur-xl pt-24 px-4 md:hidden">
          <div className="flex flex-col gap-6 text-center">
            {['Services', 'About Us', 'Reviews', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className="text-2xl font-medium text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="mt-8 pt-8 border-t border-slate-800 flex flex-col gap-4">
              <a href="tel:033594114" className="text-lg font-medium text-sky-400 flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                (03) 359 4114
              </a>
              <Button variant="primary" className="w-full">Book Service</Button>
            </div>
          </div>
        </div>
      )}

      {/* --- Hero Section (Gemini/Cinematic Style) --- */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-slate-950">
        {/* Background Image & Overlays */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          {/* High-quality, moody automotive image */}
          <img 
            src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=2574&auto=format&fit=crop" 
            alt="Premium automotive workshop" 
            className="w-full h-full object-cover object-right md:object-center opacity-40 mix-blend-luminosity"
            referrerPolicy="no-referrer"
          />
          {/* Complex gradients for depth and text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50 z-10" />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-sky-900/10 blur-[120px] z-10" />
        </motion.div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm mb-6">
                <span className="flex h-2 w-2 rounded-full bg-sky-500 animate-pulse"></span>
                <span className="text-xs font-medium text-slate-300 tracking-wide uppercase">MTA Assured Workshop</span>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
                Precision care.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">
                  Uncompromising standards.
                </span>
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.3}>
              <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-xl">
                Expert servicing, diagnostics, and repairs you can trust. We combine technical mastery with honest communication to keep you safely on the road.
              </p>
            </FadeIn>
            
            <FadeIn delay={0.4} className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" className="group text-base px-8 py-4">
                Book a Service
                <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="secondary" className="text-base px-8 py-4">
                Request a Quote
              </Button>
            </FadeIn>

            <FadeIn delay={0.6} className="mt-12 flex items-center gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-500" />
                <span>Qualified Technicians</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-500" />
                <span>Transparent Pricing</span>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Bottom gradient fade into next section */}
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-slate-50 to-transparent z-20" />
      </section>

      {/* --- Value Proposition (Baseten Style Grid) --- */}
      <section id="about-us" className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
                The standard for automotive excellence.
              </h2>
              <p className="text-lg text-slate-600">
                We don't just fix cars; we engineer peace of mind. Our workshop is built on a foundation of technical expertise, transparency, and relentless attention to detail.
              </p>
            </FadeIn>
          </div>

          {/* Crisp, technical grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-slate-200/80 bg-white shadow-sm rounded-xl overflow-hidden">
            {[
              {
                icon: <Settings className="w-6 h-6 text-sky-500" />,
                title: "Advanced Diagnostics",
                desc: "State-of-the-art diagnostic equipment to pinpoint complex engine and electrical faults accurately the first time."
              },
              {
                icon: <ShieldCheck className="w-6 h-6 text-sky-500" />,
                title: "Honest Assessments",
                desc: "Clear, jargon-free explanations of what needs fixing now, and what can wait. No surprise bills, ever."
              },
              {
                icon: <Clock className="w-6 h-6 text-sky-500" />,
                title: "Efficient Turnaround",
                desc: "Streamlined workshop processes ensure your vehicle is serviced promptly without compromising on quality."
              },
              {
                icon: <Wrench className="w-6 h-6 text-sky-500" />,
                title: "Master Technicians",
                desc: "Highly trained mechanics with decades of combined experience across all major vehicle makes and models."
              },
              {
                icon: <Car className="w-6 h-6 text-sky-500" />,
                title: "Premium Parts",
                desc: "We source and install only high-quality OEM or equivalent parts to ensure lasting reliability and performance."
              },
              {
                icon: <CheckCircle2 className="w-6 h-6 text-sky-500" />,
                title: "MTA Assured",
                desc: "Backed by the Motor Trade Association, guaranteeing our workmanship and ethical business practices."
              }
            ].map((feature, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="p-8 border-r border-b border-slate-200/80 h-full hover:bg-slate-50/50 transition-colors group">
                  <div className="w-12 h-12 rounded-lg bg-sky-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* --- Services Section (Clean Cards) --- */}
      <section id="services" className="py-24 bg-white relative border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <FadeIn className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
                Comprehensive capabilities.
              </h2>
              <p className="text-lg text-slate-600">
                From routine maintenance to complex mechanical overhauls, our facility is equipped to handle the full spectrum of automotive care.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <Button variant="outline" className="group">
                View All Services
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Logbook Servicing", desc: "Maintain your warranty with manufacturer-specified servicing.", icon: <Settings /> },
              { title: "WOF Inspections", desc: "Thorough safety checks to keep your vehicle road-legal.", icon: <ShieldCheck /> },
              { title: "Brakes & Suspension", desc: "Critical safety repairs for optimal handling and stopping power.", icon: <Car /> },
              { title: "Tyres & Alignment", desc: "Premium tyre fitting, balancing, and precision wheel alignments.", icon: <Settings /> },
              { title: "Engine Diagnostics", desc: "Advanced fault finding for engine management systems.", icon: <Battery /> },
              { title: "Battery Replacement", desc: "Testing and replacement with high-performance batteries.", icon: <Battery /> },
              { title: "Transmission", desc: "Fluid changes, servicing, and complex transmission repairs.", icon: <Settings /> },
              { title: "Fleet Maintenance", desc: "Priority servicing to keep your business vehicles operational.", icon: <Car /> }
            ].map((service, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="group p-6 rounded-2xl border border-slate-200 bg-white hover:shadow-xl hover:shadow-slate-200/50 hover:border-sky-200 transition-all duration-300 cursor-pointer">
                  <div className="text-slate-400 group-hover:text-sky-500 transition-colors mb-4">
                    {React.cloneElement(service.icon as React.ReactElement, { className: "w-6 h-6" })}
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 mb-2 group-hover:text-sky-600 transition-colors">{service.title}</h3>
                  <p className="text-sm text-slate-600">{service.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials (Unified UI Style) --- */}
      <section id="reviews" className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Subtle background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-sky-100/50 rounded-full blur-[100px] opacity-50 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
                Trusted by our community.
              </h2>
              <p className="text-lg text-slate-600">
                Don't just take our word for it. Read what our customers have to say about our workmanship and service.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Sarah Jenkins",
                role: "Local Resident",
                rating: 5,
                text: "Absolutely fantastic service. They explained exactly what was wrong with my car without making me feel silly, and the price was exactly what they quoted. Highly recommend the team here."
              },
              {
                name: "Mark Thompson",
                role: "Fleet Manager",
                rating: 5,
                text: "We've been bringing our company vehicles here for two years. Their turnaround time is exceptional, which is critical for our business. Professional, reliable, and honest."
              },
              {
                name: "David Chen",
                role: "Car Enthusiast",
                rating: 5,
                text: "It's hard to find a mechanic you trust with a performance vehicle, but these guys know their stuff. The attention to detail during the diagnostic phase was impressive. Top tier workshop."
              }
            ].map((review, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(review.rating)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-sky-500 text-sky-500" />
                    ))}
                  </div>
                  <p className="text-slate-700 mb-6 flex-grow leading-relaxed">"{review.text}"</p>
                  <div>
                    <p className="font-semibold text-slate-900">{review.name}</p>
                    <p className="text-sm text-slate-500">{review.role}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* --- Final CTA Section --- */}
      <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden">
        {/* Abstract background elements for premium feel */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-600/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Ready to experience better automotive care?
            </h2>
            <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
              Book your next service or repair with Marshall Automotive & Tyres. Professional, transparent, and reliable.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button variant="primary" className="text-base px-8 py-4 group">
                Book an Appointment
                <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="secondary" className="text-base px-8 py-4 flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" />
                (03) 359 4114
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center">
                  <Wrench className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-white tracking-tight">MARSHALL</span>
              </div>
              <p className="text-slate-400 text-sm max-w-sm mb-6">
                Premium automotive servicing, diagnostics, and repairs. MTA Assured workshop delivering uncompromising standards.
              </p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer transition-colors">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>123 Workshop Lane,<br />Christchurch, NZ</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>(03) 359 4114</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Hours</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex justify-between"><span>Mon - Fri</span><span>7:30am - 5:00pm</span></li>
                <li className="flex justify-between"><span>Saturday</span><span>By Appointment</span></li>
                <li className="flex justify-between"><span>Sunday</span><span>Closed</span></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} Marshall Automotive & Tyres. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
