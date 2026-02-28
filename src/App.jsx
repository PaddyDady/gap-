import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Globe, Plane, Package, Ship, Truck, Container, ArrowRight, CheckCircle, Clock, Shield, Zap, Phone, Mail, MapPin, ChevronDown, Star, Anchor } from 'lucide-react';

const GAP = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [counters, setCounters] = useState({ years: 0, countries: 0, clients: 0, satisfaction: 0 });
  const statsRef = useRef(null);
  const countedRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !countedRef.current) {
        countedRef.current = true;
        const targets = { years: 17, countries: 50, clients: 500, satisfaction: 98 };
        const duration = 2000;
        const steps = 60;
        let step = 0;
        const interval = setInterval(() => {
          step++;
          const progress = step / steps;
          const ease = 1 - Math.pow(1 - progress, 3);
          setCounters({
            years: Math.floor(ease * targets.years),
            countries: Math.floor(ease * targets.countries),
            clients: Math.floor(ease * targets.clients),
            satisfaction: Math.floor(ease * targets.satisfaction),
          });
          if (step >= steps) clearInterval(interval);
        }, duration / steps);
      }
    }, { threshold: 0.3 });
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: Ship,
      title: "Sea Freight",
      color: "#0ea5e9",
      description: "Reliable ocean freight with global port coverage. Import & Export handled with precision across all major sea routes.",
      features: ["FCL & LCL", "Port-to-Port", "Door-to-Door", "Bill of Lading Support"],
      emoji: "🚢"
    },
    {
      icon: Plane,
      title: "Air Freight",
      color: "#f97316",
      description: "Express air cargo solutions for time-critical shipments. Charter services for urgent and oversized freight.",
      features: ["Express Delivery", "Charter Services", "Dangerous Goods", "Perishables"],
      emoji: "✈️"
    },
    {
      icon: Package,
      title: "Custom Clearance",
      color: "#10b981",
      description: "CHA Licensed brokerage (License No. 11/822) ensuring full compliance, fast clearance, and zero hassle at ports.",
      features: ["CHA License 11/822", "Duty Management", "Fast Processing", "Trade Documentation"],
      emoji: "📋"
    },
    {
      icon: Truck,
      title: "Land Transport",
      color: "#f59e0b",
      description: "Comprehensive road freight services with nationwide coverage and last-mile delivery across India.",
      features: ["FTL & LTL", "Cross-border", "Last Mile", "Tracking"],
      emoji: "🚛"
    },
    {
      icon: Container,
      title: "Project Cargo",
      color: "#8b5cf6",
      description: "Specialized end-to-end solutions for heavy, oversized, and complex cargo requiring extra care and planning.",
      features: ["Heavy Lift", "Route Survey", "Special Equipment", "ODC Handling"],
      emoji: "🏗️"
    },
    {
      icon: Anchor,
      title: "Break Bulk",
      color: "#ef4444",
      description: "Custom handling for non-containerized cargo requiring dedicated rigging, specialist equipment, and storage.",
      features: ["ODC Handling", "Rigging", "Warehousing", "Port Agency"],
      emoji: "⚓"
    }
  ];

  const openGmail = (to, subject = "Freight Inquiry - GAP Logistics", body = "") => {
    const url = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, '_blank');
  };

  const handleQuoteForm = () => {
    const name = document.getElementById('q-name')?.value || '';
    const company = document.getElementById('q-company')?.value || '';
    const service = document.getElementById('q-service')?.value || 'General Inquiry';
    const msg = document.getElementById('q-msg')?.value || '';
    const subject = `Freight Quote Request – ${service} | ${company || name}`;
    const body = `Hello GAP Logistics Team,\n\nName: ${name}\nCompany: ${company}\nService: ${service}\n\nMessage:\n${msg}\n\nBest regards,\n${name}`;
    openGmail('Manish.Mhatre@gaplogisticsltd.com', subject, body);
  };

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", background: '#fff', overflowX: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes flyAcross {
          0%   { transform: translateX(110vw) translateY(0px) rotate(-8deg); opacity: 0; }
          5%   { opacity: 1; }
          95%  { opacity: 1; }
          100% { transform: translateX(-25vw) translateY(-30px) rotate(-8deg); opacity: 0; }
        }
        @keyframes sailRight {
          0%   { transform: translateX(-25vw); opacity: 0; }
          5%   { opacity: 1; }
          95%  { opacity: 1; }
          100% { transform: translateX(115vw); opacity: 0; }
        }
        @keyframes driveRight {
          0%   { transform: translateX(-25vw); opacity: 0; }
          5%   { opacity: 1; }
          95%  { opacity: 1; }
          100% { transform: translateX(115vw); opacity: 0; }
        }
        @keyframes bob {
          0%,100% { transform: translateY(0); }
          50%     { transform: translateY(-6px); }
        }
        @keyframes float {
          0%,100% { transform: translateY(0) rotate(0deg); }
          33%     { transform: translateY(-12px) rotate(1deg); }
          66%     { transform: translateY(-6px) rotate(-1deg); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-ring {
          0%   { transform: scale(0.8); opacity: 0.8; }
          100% { transform: scale(2); opacity: 0; }
        }
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes routeFlow {
          to { stroke-dashoffset: -48; }
        }
        @keyframes containerBob {
          0%,100% { transform: translateY(0px); }
          50%     { transform: translateY(-4px); }
        }

        .plane-fly  { position: absolute; animation: flyAcross linear infinite; pointer-events: none; }
        .ship-sail  { position: absolute; animation: sailRight linear infinite; pointer-events: none; }
        .truck-drive { position: absolute; animation: driveRight linear infinite; pointer-events: none; }
        .bob        { animation: bob 2.5s ease-in-out infinite; }
        .float-el   { animation: float 4s ease-in-out infinite; }

        .fade-up-1  { animation: fadeUp 0.6s ease both; }
        .fade-up-2  { animation: fadeUp 0.6s 0.12s ease both; }
        .fade-up-3  { animation: fadeUp 0.6s 0.24s ease both; }
        .fade-up-4  { animation: fadeUp 0.6s 0.36s ease both; }

        .service-tab {
          cursor: pointer;
          transition: all 0.25s;
          border-left: 3px solid transparent;
        }
        .service-tab.active { border-left-color: #f97316; background: linear-gradient(90deg, rgba(249,115,22,0.08), transparent); }
        .service-tab:hover  { background: rgba(249,115,22,0.05); }

        .card-hover {
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .card-hover:hover {
          transform: translateY(-6px);
          box-shadow: 0 24px 60px rgba(0,0,0,0.12);
        }

        .btn-glow {
          position: relative;
          overflow: hidden;
        }
        .btn-glow::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent);
          background-size: 200%;
          animation: shimmer 2s ease infinite;
        }

        .nav-link {
          position: relative;
          text-decoration: none;
          color: inherit;
          font-weight: 500;
          font-size: 1.15rem;
          letter-spacing: 0.5px;
          padding-bottom: 3px;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          height: 2px;
          width: 0;
          background: #f97316;
          transition: width 0.3s;
        }
        .nav-link:hover::after { width: 100%; }

        .container-stack { display: flex; flex-direction: column; gap: 2px; }
        .container-row { display: flex; gap: 2px; }
        .cont-box {
          width: 18px; height: 12px;
          border-radius: 2px;
          animation: containerBob 2s ease-in-out infinite;
        }

        .world-route {
          stroke-dasharray: 8 4;
          stroke-dashoffset: 0;
          animation: routeFlow 3s linear infinite;
        }

        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
          .mobile-only  { display: block !important; }
          #services > div > div:last-child { grid-template-columns: 1fr !important; }
          #services > div > div:last-child > div:first-child { display: flex; overflow-x: auto; gap: 0.5rem; padding: 1rem; border-right: none; border-bottom: 1px solid #f3f4f6; }
          #why .card-hover { min-width: 200px; }
        }
        .mobile-only { display: none; }
      `}</style>

      {/* ════════════════════════ NAV ════════════════════════ */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(255,255,255,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        boxShadow: scrolled ? '0 2px 30px rgba(0,0,0,0.08)' : 'none',
        transition: 'all 0.4s',
        borderBottom: scrolled ? '1px solid rgba(249,115,22,0.12)' : 'none',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '1rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          
          <a href="#hero" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <img src="/logo.png" alt="GAP Logistics Pvt Ltd" style={{ height: 118, width: 'auto', maxWidth: 250, objectFit: 'contain', display: 'block' }} />
          </a>

          <div className="desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '2.2rem' }}>
            {[['Services','services'],['About','about'],['Why Us','why'],['Contact','contact']].map(([label, id]) => (
              <button key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
                className="nav-link"
                style={{ color: scrolled ? '#333' : '#222', background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontSize: '1.05rem', padding: 0 }}>
                {label}
              </button>
            ))}
            <button
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="btn-glow"
              style={{
                background: 'linear-gradient(135deg, #f97316, #ef4444)',
                color: '#fff', border: 'none', borderRadius: 10,
                padding: '0.7rem 1.6rem', fontFamily: "'Outfit', sans-serif",
                fontWeight: 700, fontSize: '1.05rem', letterSpacing: 1,
                cursor: 'pointer', boxShadow: '0 6px 24px rgba(249,115,22,0.35)'
              }}
            >
              Get Quote →
            </button>
          </div>

          <button className="mobile-only" onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {menuOpen && (
          <div style={{ background: '#fff', borderTop: '1px solid #f3f4f6', padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {[['Services','services'],['About','about'],['Why Us','why'],['Contact','contact']].map(([label, id]) => (
              <button key={id}
                onClick={() => { setMenuOpen(false); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 100); }}
                style={{ color: '#111', background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '1.35rem', textAlign: 'left', padding: 0 }}>
                {label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ════════════════════════ HERO ════════════════════════ */}
      <section id="hero" style={{
        minHeight: '100vh',
        background: 'linear-gradient(145deg, #fff8f3 0%, #fff3ee 30%, #fef9f5 60%, #f0f9ff 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '7rem'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(249,115,22,0.12) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          pointerEvents: 'none'
        }} />

        {/* Animated vehicles */}
        <div className="plane-fly" style={{ top: '18%', animationDuration: '22s', animationDelay: '0s' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6 }}>
            <Plane size={52} color="#f97316" style={{ transform: 'rotate(-8deg)' }} />
            <div style={{ display: 'flex', gap: 3, marginBottom: 4 }}>
              {['#f97316','#ef4444','#0ea5e9'].map((c,i) => (
                <div key={i} className="bob" style={{ width: 10, height: 10, background: c, borderRadius: 2, animationDelay: `${i*0.2}s` }} />
              ))}
            </div>
          </div>
        </div>
        <div className="plane-fly" style={{ top: '42%', animationDuration: '28s', animationDelay: '10s' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4 }}>
            <Plane size={36} color="#0ea5e9" style={{ transform: 'rotate(-8deg)' }} />
            <div style={{ display: 'flex', gap: 2, marginBottom: 3 }}>
              {['#0ea5e9','#6366f1'].map((c,i) => (
                <div key={i} className="bob" style={{ width: 8, height: 8, background: c, borderRadius: 2, animationDelay: `${i*0.3}s` }} />
              ))}
            </div>
          </div>
        </div>
        <div className="ship-sail" style={{ bottom: '16%', animationDuration: '32s', animationDelay: '2s' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="container-stack">
              <div className="container-row">
                {['#f97316','#ef4444','#0ea5e9','#10b981'].map((c,i) => (
                  <div key={i} className="cont-box" style={{ background: c, animationDelay: `${i*0.15}s` }} />
                ))}
              </div>
              <div className="container-row">
                {['#f59e0b','#6366f1','#f97316','#0ea5e9'].map((c,i) => (
                  <div key={i} className="cont-box" style={{ background: c, animationDelay: `${i*0.2}s` }} />
                ))}
              </div>
            </div>
            <Ship size={64} color="#1e40af" style={{ marginTop: 2 }} />
          </div>
        </div>
        <div className="ship-sail" style={{ bottom: '28%', animationDuration: '38s', animationDelay: '18s' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="container-stack">
              <div className="container-row">
                {['#10b981','#8b5cf6','#ef4444'].map((c,i) => (
                  <div key={i} className="cont-box" style={{ background: c, animationDelay: `${i*0.2}s` }} />
                ))}
              </div>
            </div>
            <Ship size={48} color="#0369a1" style={{ marginTop: 2 }} />
          </div>
        </div>
        <div className="truck-drive" style={{ bottom: '8%', animationDuration: '18s', animationDelay: '5s' }}>
          <div style={{ position: 'relative' }}>
            <div className="bob" style={{ position: 'absolute', top: -20, left: 4, display: 'flex', gap: 3 }}>
              <div style={{ width: 14, height: 14, background: '#f97316', borderRadius: 3 }} />
              <div style={{ width: 14, height: 14, background: '#ef4444', borderRadius: 3 }} />
            </div>
            <Truck size={52} color="#dc2626" />
          </div>
        </div>

        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', position: 'relative', zIndex: 2, width: '100%' }}>
          <div>
            <div className="fade-up-1" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)',
              borderRadius: 50, padding: '0.5rem 1.2rem', marginBottom: '1.5rem'
            }}>
              <div style={{ width: 8, height: 8, background: '#10b981', borderRadius: '50%', boxShadow: '0 0 0 3px rgba(16,185,129,0.2)', animation: 'pulse-ring 1.5s ease-out infinite' }} />
              <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#f97316', letterSpacing: 1.5, textTransform: 'uppercase' }}>CHA Licensed · Since 2008 · Mumbai</span>
            </div>

            <h1 className="fade-up-2" style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(3.6rem, 6.2vw, 5.8rem)',
              lineHeight: 1.0,
              color: '#111',
              marginBottom: '1.5rem',
              fontWeight: 600,
              letterSpacing: '-0.5px'
            }}>
              MOVING THE<br />
              <span style={{ background: 'linear-gradient(135deg, #f97316, #ef4444)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>WORLD</span><br />
              FORWARD
            </h1>

            <div className="fade-up-2" style={{ marginBottom: '1.5rem', position: 'relative', display: 'inline-block' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                background: 'linear-gradient(135deg, #0f172a, #1e293b)',
                borderRadius: 12, padding: '1rem 1.5rem',
                boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                position: 'relative', overflow: 'hidden'
              }}>
                <div style={{ width: 4, height: '100%', position: 'absolute', left: 0, top: 0, background: 'linear-gradient(180deg, #f97316, #ef4444)', borderRadius: '4px 0 0 4px' }} />
                <div style={{ paddingLeft: '0.5rem' }}>
                  <div style={{ fontSize: '0.9rem', color: '#94a3b8', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 4 }}>Our Promise</div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.3rem', fontWeight: 600, color: '#fff', lineHeight: 1.3 }}>
                    We get <span style={{ color: '#f97316' }}>Solutions</span> for Freight<br />
                    Forwarding <span style={{ color: '#94a3b8', fontSize: '1.05rem' }}>&</span> <span style={{ color: '#f97316' }}>Clearance</span>
                  </div>
                </div>
                <div style={{ marginLeft: 'auto', paddingLeft: '1rem', fontSize: '2rem' }}>🎯</div>
              </div>
            </div>

            <p className="fade-up-3" style={{ fontSize: '1.1rem', color: '#555', lineHeight: 1.75, maxWidth: 500, marginBottom: '2rem', fontWeight: 300 }}>
              GAP Logistics Pvt. Ltd. — trusted international freight forwarding partner since 2008. Sea · Air · Land — we connect your cargo to every corner of the globe from Navi Mumbai.
            </p>

            <div className="fade-up-4" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                className="btn-glow"
                style={{
                  background: 'linear-gradient(135deg, #f97316, #ef4444)',
                  color: '#fff', border: 'none', borderRadius: 12,
                  padding: '1rem 2.2rem', fontFamily: "'Outfit', sans-serif",
                  fontWeight: 700, fontSize: '1.05rem', letterSpacing: 1,
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
                  boxShadow: '0 10px 35px rgba(249,115,22,0.4)'
                }}
              >
                Get Free Quote <ArrowRight size={20} />
              </button>
              <button
                onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
                style={{
                  background: '#fff', color: '#111', border: '1.5px solid #e5e7eb',
                  borderRadius: 12, padding: '1rem 2.2rem', fontWeight: 600,
                  fontSize: '1.05rem', cursor: 'pointer', transition: 'all 0.3s',
                  display: 'flex', alignItems: 'center', gap: 8
                }}
                onMouseOver={e => e.currentTarget.style.borderColor = '#f97316'}
                onMouseOut={e => e.currentTarget.style.borderColor = '#e5e7eb'}
              >
                Our Services <ChevronDown size={20} />
              </button>
            </div>

            <div className="fade-up-4" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid rgba(0,0,0,0.07)' }}>
              <div style={{ display: 'flex', gap: 3 }}>
                {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="#f97316" color="#f97316" />)}
              </div>
              <span style={{ fontSize: '1.05rem', color: '#777' }}><strong style={{ color: '#111' }}>500+ clients</strong> trust GAP Logistics globally</span>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{
              background: '#fff',
              borderRadius: 28,
              padding: '2rem',
              boxShadow: '0 40px 100px rgba(249,115,22,0.12), 0 0 0 1px rgba(249,115,22,0.08)',
              position: 'relative'
            }}>
              <div style={{
                aspectRatio: '1',
                background: 'linear-gradient(135deg, #fff8f3 0%, #fff0e8 50%, #e0f2fe 100%)',
                borderRadius: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.15 }} viewBox="0 0 300 300">
                  <line x1="0" y1="150" x2="300" y2="150" stroke="#f97316" strokeWidth="1.5" className="world-route" />
                  <line x1="150" y1="0" x2="150" y2="300" stroke="#0ea5e9" strokeWidth="1.5" className="world-route" />
                  <ellipse cx="150" cy="150" rx="130" ry="130" stroke="#f97316" strokeWidth="1.5" fill="none" />
                  <ellipse cx="150" cy="150" rx="80" ry="130" stroke="#0ea5e9" strokeWidth="1" fill="none" className="world-route" />
                  <path d="M20,150 Q150,80 280,150" stroke="#10b981" strokeWidth="1.5" fill="none" className="world-route" />
                  <path d="M20,150 Q150,220 280,150" stroke="#f59e0b" strokeWidth="1.5" fill="none" className="world-route" />
                </svg>

                <Globe size={120} color="#f97316" className="float-el" style={{ opacity: 0.9, zIndex: 2 }} />
                <Plane size={32} color="#0ea5e9" className="float-el" style={{ position: 'absolute', top: '15%', right: '15%', animationDelay: '0.5s', opacity: 0.8 }} />
                <Ship size={36} color="#1e40af" className="float-el" style={{ position: 'absolute', bottom: '15%', left: '12%', animationDelay: '1s', opacity: 0.8 }} />
                <Truck size={28} color="#dc2626" className="float-el" style={{ position: 'absolute', top: '65%', right: '10%', animationDelay: '1.5s', opacity: 0.7 }} />
                <Package size={24} color="#10b981" className="float-el" style={{ position: 'absolute', top: '20%', left: '12%', animationDelay: '0.8s', opacity: 0.7 }} />

                <div style={{
                  position: 'absolute', top: 16, right: 16,
                  background: '#fff', borderRadius: 50, padding: '0.4rem 0.9rem',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                  fontSize: '0.95rem', fontWeight: 700, color: '#f97316',
                  display: 'flex', alignItems: 'center', gap: 4
                }}>
                  🌍 50+ Countries
                </div>
                <div style={{
                  position: 'absolute', bottom: 16, left: 16,
                  background: '#fff', borderRadius: 50, padding: '0.4rem 0.9rem',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                  fontSize: '0.95rem', fontWeight: 700, color: '#0ea5e9',
                  display: 'flex', alignItems: 'center', gap: 4
                }}>
                  ✈️ 10K+ Shipments
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                {[
                  { label: 'CHA License', value: '11/822', icon: '📋' },
                  { label: 'Experience', value: '17+ Yrs', icon: '⭐' },
                  { label: 'Support', value: '24 / 7', icon: '🕐' },
                ].map((item, i) => (
                  <div key={i} style={{
                    flex: 1, background: '#fafafa', borderRadius: 12, padding: '0.9rem',
                    textAlign: 'center', border: '1px solid #f3f4f6'
                  }}>
                    <div style={{ fontSize: '1.1rem' }}>{item.icon}</div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '1.05rem', color: '#111' }}>{item.value}</div>
                    <div style={{ fontSize: '0.9rem', color: '#999', letterSpacing: 1, textTransform: 'uppercase' }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════ MARQUEE BANNER ════════════════════════ */}
      <div style={{ background: 'linear-gradient(135deg, #f97316, #ef4444)', overflow: 'hidden', padding: '0.9rem 0', borderTop: '2px solid rgba(255,255,255,0.15)' }}>
        <div style={{ display: 'flex', animation: 'marqueeScroll 18s linear infinite', width: 'max-content' }}>
          {[
            '🎯 We get Solutions for Freight Forwarding & Clearance', '🚢 Sea Freight', '✈️ Air Freight', '📋 Custom Clearance',
            '🚛 Land Transport', '🏗️ Project Cargo', '⚓ Break Bulk',
            '🌍 50+ Countries', '📞 CHA License: 11/822', '🇬🇧 UK', '🇺🇸 USA', '🇮🇹 Italy', '🇨🇳 China', '🇦🇪 Dubai',
            '🎯 We get Solutions for Freight Forwarding & Clearance', '🚢 Sea Freight', '✈️ Air Freight', '📋 Custom Clearance',
            '🚛 Land Transport', '🏗️ Project Cargo', '⚓ Break Bulk',
            '🌍 50+ Countries', '📞 CHA License: 11/822', '🇬🇧 UK', '🇺🇸 USA', '🇮🇹 Italy', '🇨🇳 China', '🇦🇪 Dubai',
          ].map((item, i) => (
            <span key={i} style={{
              padding: '0 2rem',
              whiteSpace: 'nowrap',
              color: '#fff',
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 700,
              fontSize: '0.9rem',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              borderRight: '1px solid rgba(255,255,255,0.2)'
            }}>{item}</span>
          ))}
        </div>
      </div>

      {/* ════════════════════════ LIVE TRANSIT BANNER ════════════════════════ */}
      <div style={{ background: '#0f172a', padding: '1.2rem 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: 8, height: 8, background: '#10b981', borderRadius: '50%', boxShadow: '0 0 8px #10b981' }} />
            <span style={{ color: '#94a3b8', fontSize: '0.95rem', letterSpacing: 1 }}>LIVE OPERATIONS</span>
          </div>
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            {[
              { icon: '🚢', label: 'Active Sea Routes', value: 'Mumbai ↔ Dubai · Mumbai ↔ UK · Mumbai ↔ China' },
              { icon: '✈️', label: 'Air Corridors', value: 'BOM ↔ JFK · BOM ↔ LHR · BOM ↔ FCO' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ fontSize: '1.05rem' }}>{item.icon}</span>
                <div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', letterSpacing: 1, textTransform: 'uppercase' }}>{item.label}</div>
                  <div style={{ fontSize: '0.9rem', color: '#e2e8f0', fontWeight: 600 }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ color: '#f97316', fontSize: '0.95rem', fontWeight: 600 }}>+91 90045 35551</div>
        </div>
      </div>

      {/* ════════════════════════ SERVICES ════════════════════════ */}
      <section id="services" style={{ padding: '6rem 0', background: '#fafafa' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-block', padding: '0.4rem 1.2rem', background: 'rgba(249,115,22,0.1)', borderRadius: 50, color: '#f97316', fontSize: '0.95rem', fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', marginBottom: '1rem' }}>What We Do</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2.4rem, 4.4vw, 3.9rem)', fontWeight: 700, color: '#111', marginBottom: '1rem' }}>
              End-to-End <span style={{ color: '#f97316' }}>Logistics Solutions</span>
            </h2>
            <p style={{ color: '#666', fontSize: '1.25rem', maxWidth: 540, margin: '0 auto', lineHeight: 1.7, fontWeight: 300 }}>
              From ocean freight to customs brokerage — every shipment handled with precision by our expert team.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem', background: '#fff', borderRadius: 24, boxShadow: '0 20px 60px rgba(0,0,0,0.06)', overflow: 'hidden', border: '1px solid #f3f4f6' }}>
            <div style={{ background: '#fafafa', borderRight: '1px solid #f3f4f6', padding: '1.5rem 0' }}>
              {services.map((svc, i) => (
                <div
                  key={i}
                  className={`service-tab${activeService === i ? ' active' : ''}`}
                  onClick={() => setActiveService(i)}
                  style={{ padding: '1.1rem 1.5rem', cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontSize: '1.4rem' }}>{svc.emoji}</span>
                    <div>
                      <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '1.05rem', color: activeService === i ? '#f97316' : '#111' }}>{svc.title}</div>
                      <div style={{ fontSize: '0.9rem', color: '#999', marginTop: 2 }}>{svc.features[0]} · {svc.features[1]}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              {(() => {
                const svc = services[activeService];
                const Icon = svc.icon;
                return (
                  <div key={activeService} style={{ animation: 'fadeUp 0.3s ease both' }}>
                    <div style={{
                      width: 75, height: 75,
                      background: `linear-gradient(135deg, ${svc.color}22, ${svc.color}44)`,
                      border: `2px solid ${svc.color}33`,
                      borderRadius: 18,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginBottom: '1.5rem'
                    }}>
                      <Icon size={36} color={svc.color} />
                    </div>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: '2rem', color: '#111', marginBottom: '1rem' }}>{svc.title}</h3>
                    <p style={{ color: '#666', lineHeight: 1.7, marginBottom: '2rem', maxWidth: 480, fontSize: '1.1rem' }}>{svc.description}</p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '2rem' }}>
                      {svc.features.map((f, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.05rem', color: '#444' }}>
                          <CheckCircle size={18} color={svc.color} />
                          {f}
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => openGmail('Manish.Mhatre@gaplogisticsltd.com', `${svc.title} Inquiry - GAP Logistics`, `Hello,\n\nI am interested in your ${svc.title} services.\n\nPlease get in touch.\n\nRegards`)}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        background: `linear-gradient(135deg, ${svc.color}, ${svc.color}cc)`,
                        color: '#fff', border: 'none', borderRadius: 10,
                        padding: '0.85rem 1.7rem', fontWeight: 700, fontSize: '0.95rem',
                        cursor: 'pointer', letterSpacing: 0.5
                      }}
                    >
                      <Mail size={18} /> Inquire via Gmail <ArrowRight size={18} />
                    </button>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════ SLOGAN BANNER ════════════════════════ */}
      <div style={{ background: '#fff', padding: '4rem 0', borderTop: '1px solid #f3f4f6', borderBottom: '1px solid #f3f4f6' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem', textAlign: 'center' }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', justifyContent: 'center' }}>
              <div style={{ height: 1, width: 80, background: 'linear-gradient(90deg, transparent, #f97316)' }} />
              <span style={{ fontSize: '0.95rem', letterSpacing: 4, textTransform: 'uppercase', color: '#f97316', fontWeight: 600 }}>Our Core Promise</span>
              <div style={{ height: 1, width: 80, background: 'linear-gradient(90deg, #f97316, transparent)' }} />
            </div>

            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)',
              fontWeight: 600,
              color: '#111',
              lineHeight: 1.15,
              marginTop: '1.2rem',
              marginBottom: '1.2rem',
              letterSpacing: '-0.5px'
            }}>
              We get{' '}
              <span style={{
                background: 'linear-gradient(135deg, #f97316, #ef4444)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontStyle: 'italic'
              }}>Solutions</span>
              {' '}for<br />
              Freight Forwarding{' '}
              <span style={{ color: '#d1d5db' }}>&</span>{' '}
              <span style={{
                background: 'linear-gradient(135deg, #f97316, #ef4444)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontStyle: 'italic'
              }}>Clearance</span>
            </h2>

            <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginTop: '2rem', flexWrap: 'wrap' }}>
              {[
                { icon: '🚢', label: 'Freight Forwarding', desc: 'Sea · Air · Land' },
                { icon: '📋', label: 'Custom Clearance', desc: 'CHA License 11/822' },
                { icon: '🌍', label: 'Global Solutions', desc: '50+ Countries' },
              ].map((p, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: '0.7rem',
                  background: '#fafafa', border: '1px solid #f3f4f6',
                  borderRadius: 12, padding: '1rem 1.6rem',
                  transition: 'all 0.2s'
                }}
                onMouseOver={e => { e.currentTarget.style.borderColor = '#f97316'; e.currentTarget.style.background = '#fff8f3'; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = '#f3f4f6'; e.currentTarget.style.background = '#fafafa'; }}
                >
                  <span style={{ fontSize: '1.5rem' }}>{p.icon}</span>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '1.05rem', color: '#111' }}>{p.label}</div>
                    <div style={{ fontSize: '1.05rem', color: '#999' }}>{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════════════ STATS ════════════════════════ */}
      <section ref={statsRef} style={{ background: 'linear-gradient(135deg, #f97316, #dc2626)', padding: '5rem 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', textAlign: 'center' }}>
            {[
              { num: counters.years, suffix: '+', label: 'Years Experience' },
              { num: counters.countries, suffix: '+', label: 'Countries Served' },
              { num: counters.clients, suffix: '+', label: 'Happy Clients' },
              { num: counters.satisfaction, suffix: '%', label: 'Client Satisfaction' },
            ].map((stat, i) => (
              <div key={i}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2.9rem, 5vw, 5rem)', color: '#fff', lineHeight: 1, fontWeight: 600 }}>
                  {stat.num}{stat.suffix}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.95rem', letterSpacing: 2, textTransform: 'uppercase', marginTop: '0.5rem' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════ ABOUT ════════════════════════ */}
      <section id="about" style={{ padding: '6rem 0', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          
          <div style={{ position: 'relative' }}>
            <div style={{
              background: 'linear-gradient(135deg, #fff8f3, #e0f2fe)',
              borderRadius: 28,
              padding: '2.5rem',
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid rgba(249,115,22,0.1)'
            }}>
              <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, background: 'radial-gradient(circle, rgba(249,115,22,0.1), transparent)', borderRadius: '50%' }} />
              
              <div style={{ textAlign: 'center', fontSize: '5rem', marginBottom: '1.5rem' }} className="float-el">🌍</div>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
                {[
                  { flag: '🇬🇧', name: 'UK' },
                  { flag: '🇺🇸', name: 'USA' },
                  { flag: '🇮🇹', name: 'Italy' },
                  { flag: '🇨🇳', name: 'China' },
                  { flag: '🇦🇪', name: 'Dubai' },
                  { flag: '🇮🇳', name: 'India' },
                  { flag: '🌐', name: '50+ Countries' },
                ].map((c, i) => (
                  <div key={i} style={{
                    padding: '0.4rem 1rem',
                    background: '#fff',
                    border: '1px solid rgba(249,115,22,0.2)',
                    borderRadius: 50,
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: '#444',
                    cursor: 'default',
                    transition: 'all 0.2s',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                  }}
                  onMouseOver={e => { e.currentTarget.style.background = '#f97316'; e.currentTarget.style.color = '#fff'; }}
                  onMouseOut={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#444'; }}
                  >
                    {c.flag} {c.name}
                  </div>
                ))}
              </div>

              <div style={{
                marginTop: '1.5rem',
                background: 'linear-gradient(135deg, #f97316, #ef4444)',
                borderRadius: 14,
                padding: '1.1rem 1.6rem',
                display: 'flex', alignItems: 'center', gap: '1rem',
                color: '#fff'
              }}>
                <div style={{ fontSize: '2rem' }}>🏛️</div>
                <div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '1.05rem' }}>CHA Licensed Broker</div>
                  <div style={{ fontSize: '0.95rem', opacity: 0.85 }}>License No. 11/822 · Custom House Agent</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#f97316', letterSpacing: 3, textTransform: 'uppercase', marginBottom: '0.8rem' }}>About GAP Logistics</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 'clamp(2.1rem, 3.5vw, 3rem)', color: '#111', lineHeight: 1.15, marginBottom: '1.2rem' }}>
              Your Trusted Partner<br /><span style={{ color: '#f97316' }}>Since 2008</span>
            </h2>
            <p style={{ color: '#666', lineHeight: 1.8, marginBottom: '2rem', fontWeight: 300, fontSize: '1.1rem' }}>
              GAP Logistics Pvt. Ltd. is an established international freight forwarding and logistics solutions provider based in Navi Mumbai, India. Founded in 2008, we simplify international trade for businesses with personalized, transparent service.
            </p>

            {[
              { icon: '✅', title: 'Service Excellence', desc: 'Personalized logistics solutions tailored to each client — no jargon, just results.' },
              { icon: '🔗', title: 'Integrated Technology', desc: 'Global network and modern tech for real-time tracking and reliability.' },
              { icon: '💬', title: 'Transparent Communication', desc: 'Clear updates from booking to final delivery. Guidance on docs, duties, taxes and licenses.' },
              { icon: '🤝', title: 'Experienced Leadership', desc: 'Led by Arun Vishwas Patil & Asha Arun Patil with 17+ years of industry expertise.' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '1rem', marginBottom: '1.2rem', alignItems: 'flex-start' }}>
                <div style={{ width: 46, height: 46, background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#111', fontSize: '1.05rem', marginBottom: 3 }}>{item.title}</div>
                  <div style={{ fontSize: '0.95rem', color: '#777', lineHeight: 1.6 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════ WHY US ════════════════════════ */}
      <section id="why" style={{ padding: '6rem 0', background: '#0f172a', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(249,115,22,0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-block', padding: '0.4rem 1.2rem', background: 'rgba(249,115,22,0.15)', borderRadius: 50, color: '#f97316', fontSize: '0.95rem', fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', marginBottom: '1rem' }}>Why Choose Us</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2.4rem, 4.4vw, 3.9rem)', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>
              Your <span style={{ color: '#f97316' }}>Preferred</span> Logistics Partner
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '1.05rem', maxWidth: 520, margin: '0 auto', lineHeight: 1.7, fontWeight: 300 }}>
              We don't just move cargo — we build lasting partnerships built on trust, expertise, and transparency.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {[
              { icon: '🕐', title: '24/7 Support', desc: 'Round-the-clock customer service for urgent shipments' },
              { icon: '🛡️', title: 'CHA Licensed', desc: 'License No. 11/822 — full customs compliance guaranteed' },
              { icon: '⚡', title: 'Fast Clearance', desc: 'Express processing with minimum port detention' },
              { icon: '🌐', title: 'Global Network', desc: '50+ countries with trusted partner agents worldwide' },
              { icon: '📦', title: 'All Cargo Types', desc: 'FCL, LCL, Project, ODC, Perishables — we handle all' },
              { icon: '💡', title: 'Expert Guidance', desc: 'Full consultation on trade docs, duties & compliance' },
              { icon: '🔍', title: 'Transparency', desc: 'Clear communication — no hidden fees, no surprises' },
              { icon: '🤝', title: 'Long-Term Trust', desc: '500+ clients have trusted us for over a decade' },
            ].map((card, i) => (
              <div key={i} className="card-hover" style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 16,
                padding: '1.6rem',
                cursor: 'default'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>{card.icon}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#fff', fontSize: '1.05rem', marginBottom: '0.4rem' }}>{card.title}</div>
                <div style={{ fontSize: '0.95rem', color: '#64748b', lineHeight: 1.6 }}>{card.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════ CONTACT ════════════════════════ */}
      <section id="contact" style={{ padding: '6rem 0', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-block', padding: '0.4rem 1.2rem', background: 'rgba(249,115,22,0.1)', borderRadius: 50, color: '#f97316', fontSize: '0.95rem', fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', marginBottom: '1rem' }}>Get In Touch</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2.4rem, 4.4vw, 3.9rem)', fontWeight: 700, color: '#111', marginBottom: '1rem' }}>
              Let's Move Your <span style={{ color: '#f97316' }}>Cargo Together</span>
            </h2>
            <p style={{ color: '#666', fontSize: '1.25rem', maxWidth: 500, margin: '0 auto', lineHeight: 1.7, fontWeight: 300 }}>
              Click any email to open Gmail directly with a pre-filled inquiry, or fill the form below.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem', alignItems: 'start' }}>

            {/* Contact Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                {
                  icon: '📍', title: 'Head Office',
                  content: 'Office No. 301, Infinity Heights, Plot No. A-23, Sector-14, Kalamboli, Navi Mumbai – 410218'
                },
                {
                  icon: '🏢', title: 'Branch Office',
                  content: '303 Swaroop Centre, Opp. Mistry Complex, J.B. Nagar, Andheri (E), Mumbai – 400 099'
                },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: 50, height: 50, background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '0.9rem', color: '#111', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 4 }}>{item.title}</div>
                    <div style={{ fontSize: '1.05rem', color: '#666', lineHeight: 1.6 }}>{item.content}</div>
                  </div>
                </div>
              ))}

              <div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '0.9rem', color: '#111', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: '0.8rem' }}>✉️ Email — Opens Gmail Directly</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <button
                    onClick={() => openGmail('Manish.Mhatre@gaplogisticsltd.com', 'Freight Inquiry - GAP Logistics')}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.75rem',
                      background: '#fff', border: '1.5px solid rgba(249,115,22,0.3)',
                      borderRadius: 12, padding: '0.8rem 1.2rem', cursor: 'pointer',
                      transition: 'all 0.2s', textAlign: 'left'
                    }}
                    onMouseOver={e => { e.currentTarget.style.background = '#fff8f3'; e.currentTarget.style.borderColor = '#f97316'; }}
                    onMouseOut={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = 'rgba(249,115,22,0.3)'; }}
                  >
                    <Mail size={18} color="#f97316" />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#111' }}>Manish.Mhatre@gaplogisticsltd.com</div>
                      <div style={{ fontSize: '0.85rem', color: '#999' }}>Click to open Gmail →</div>
                    </div>
                  </button>
                  <button
                    onClick={() => openGmail('arun.patil@gaplogisticsltd.com', 'Freight Inquiry - GAP Logistics')}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.75rem',
                      background: '#fff', border: '1.5px solid rgba(249,115,22,0.3)',
                      borderRadius: 12, padding: '0.8rem 1.2rem', cursor: 'pointer',
                      transition: 'all 0.2s', textAlign: 'left'
                    }}
                    onMouseOver={e => { e.currentTarget.style.background = '#fff8f3'; e.currentTarget.style.borderColor = '#f97316'; }}
                    onMouseOut={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = 'rgba(249,115,22,0.3)'; }}
                  >
                    <Mail size={18} color="#f97316" />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#111' }}>arun.patil@gaplogisticsltd.com</div>
                      <div style={{ fontSize: '0.85rem', color: '#999' }}>Click to open Gmail →</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                {['9004535551', '9892917555'].map((num, i) => (
                  <a key={i} href={`tel:+91${num}`} style={{
                    flex: 1, display: 'flex', alignItems: 'center', gap: '0.6rem',
                    background: '#f8fafc', borderRadius: 12, padding: '0.9rem 1.1rem',
                    textDecoration: 'none', color: '#111',
                    border: '1px solid #e5e7eb', transition: 'all 0.2s'
                  }}
                  onMouseOver={e => { e.currentTarget.style.borderColor = '#f97316'; e.currentTarget.style.background = '#fff8f3'; }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.background = '#f8fafc'; }}
                  >
                    <Phone size={18} color="#f97316" />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '1rem' }}>+91 {num.slice(0,5)} {num.slice(5)}</div>
                      <div style={{ fontSize: '0.8rem', color: '#999' }}>Call Now</div>
                    </div>
                  </a>
                ))}
              </div>

              <a href="http://www.gaplogisticsltd.com" target="_blank" rel="noreferrer" style={{
                display: 'flex', alignItems: 'center', gap: '0.6rem',
                color: '#f97316', textDecoration: 'none', fontWeight: 600, fontSize: '1.05rem'
              }}>
                <Globe size={18} /> www.gaplogisticsltd.com →
              </a>
            </div>

            {/* Form */}
            <div style={{ background: '#fafafa', borderRadius: 24, padding: '2.5rem', border: '1px solid #f3f4f6' }}>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '1.1rem', color: '#111', marginBottom: '1.8rem' }}>Send an Inquiry</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                {[
                  { id: 'q-name', label: 'Full Name', placeholder: 'Your name' },
                  { id: 'q-company', label: 'Company', placeholder: 'Company name' },
                ].map(f => (
                  <div key={f.id}>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#999', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>{f.label}</label>
                    <input id={f.id} type="text" placeholder={f.placeholder} style={{
                      width: '100%', background: '#fff', border: '1.5px solid #e5e7eb', borderRadius: 10,
                      padding: '0.85rem 1rem', fontSize: '0.9rem', color: '#111', outline: 'none',
                      fontFamily: "'Outfit', sans-serif"
                    }}
                    onFocus={e => e.target.style.borderColor = '#f97316'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                    />
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#999', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>Service Required</label>
                <select id="q-service" style={{
                  width: '100%', background: '#fff', border: '1.5px solid #e5e7eb', borderRadius: 10,
                  padding: '0.85rem 1rem', fontSize: '0.9rem', color: '#111', outline: 'none',
                  fontFamily: "'Outfit', sans-serif", cursor: 'pointer'
                }}>
                  <option>Sea Freight</option>
                  <option>Air Freight</option>
                  <option>Custom Clearance</option>
                  <option>Land Transport</option>
                  <option>Project Cargo</option>
                  <option>Break Bulk</option>
                  <option>General Inquiry</option>
                </select>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#999', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>Message</label>
                <textarea id="q-msg" rows={4} placeholder="Tell us about your cargo requirements, origin, destination, volume..." style={{
                  width: '100%', background: '#fff', border: '1.5px solid #e5e7eb', borderRadius: 10,
                  padding: '0.85rem 1rem', fontSize: '0.9rem', color: '#111', outline: 'none',
                  fontFamily: "'Outfit', sans-serif", resize: 'vertical'
                }}
                onFocus={e => e.target.style.borderColor = '#f97316'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>

              <button
                onClick={handleQuoteForm}
                className="btn-glow"
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #f97316, #ef4444)',
                  color: '#fff', border: 'none', borderRadius: 12,
                  padding: '1rem', fontFamily: "'Outfit', sans-serif",
                  fontWeight: 600, fontSize: '1.05rem', letterSpacing: 1,
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  boxShadow: '0 10px 30px rgba(249,115,22,0.35)'
                }}
              >
                <Mail size={18} /> Send via Gmail — Opens Directly
              </button>
              <p style={{ textAlign: 'center', fontSize: '0.95rem', color: '#bbb', marginTop: '0.75rem' }}>
                Clicking above will open your Gmail with a pre-filled message ready to send.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════ FOOTER ════════════════════════ */}
      <footer style={{ background: '#060e1a', padding: '3.5rem 0 2rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '3rem' }}>
            
            <div>
              <div style={{ marginBottom: '1rem' }}>
                <img
                  src="/logo.png"
                  alt="GAP Logistics Pvt Ltd"
                  style={{ height: 108, width: "auto", objectFit: "contain" }}
                />
              </div>
              <p style={{ fontSize: '0.95rem', color: '#64748b', lineHeight: 1.7, maxWidth: 260 }}>Connecting global trade since 2008. Your trusted international freight forwarding partner from Mumbai to the world.</p>
              <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {['🇬🇧','🇺🇸','🇮🇹','🇨🇳','🇦🇪'].map((f,i) => <span key={i} style={{ fontSize: '1.1rem' }}>{f}</span>)}
              </div>
            </div>

            {[
              { title: 'Navigation', links: [['About', '#about'], ['Services', '#services'], ['Why Us', '#why'], ['Contact', '#contact']] },
              { title: 'Services', links: [['Sea Freight', '#services'], ['Air Freight', '#services'], ['Custom Clearance', '#services'], ['Project Cargo', '#services']] },
              { title: 'Contact', links: [['📞 90045 35551', 'tel:+919004535551'], ['📞 98929 17555', 'tel:+919892917555'], ['✉️ Email Manish', '#'], ['🌐 gaplogisticsltd.com', 'http://www.gaplogisticsltd.com']] },
            ].map((col, i) => (
              <div key={i}>
                <h4 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#fff', fontSize: '0.95rem', letterSpacing: 2, textTransform: 'uppercase', marginBottom: '1.2rem' }}>{col.title}</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {col.links.map(([label, href], j) => (
                    <li key={j}>
                      <a href={href} style={{ color: '#64748b', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.2s' }}
                        onMouseOver={e => e.target.style.color = '#f97316'}
                        onMouseOut={e => e.target.style.color = '#64748b'}
                      >{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <p style={{ fontSize: '0.9rem', color: '#475569' }}>© 2025 GAP Logistics Pvt. Ltd. All rights reserved. | CHA License No. 11/822</p>
            <div style={{ background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)', color: '#f97316', fontSize: '0.95rem', padding: '0.4rem 0.9rem', borderRadius: 50, letterSpacing: 1 }}>
              Licensed · Trusted · Global
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GAP;