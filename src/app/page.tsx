'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Cpu, 
  Shield, 
  Code, 
  Terminal, 
  Layers, 
  ArrowRight,
  ChevronRight
} from 'lucide-react';

export default function LandingPage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <main style={{ minHeight: '100vh' }}>
      {/* Navbar */}
      <nav className="glass" style={{ 
        position: 'fixed', 
        top: '20px', 
        left: '50%', 
        transform: 'translateX(-50%)', 
        width: '90%', 
        maxWidth: '1200px', 
        zIndex: 1000,
        padding: '12px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Image 
            src="/logo.png" 
            alt="Antigravity Logo" 
            width={32} 
            height={32} 
            style={{ borderRadius: '6px' }}
          />
          <span style={{ fontWeight: 800, fontSize: '1.2rem', fontFamily: 'Outfit' }}>Antigravity</span>
        </div>
        
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }} className="nav-links">
          <a href="#features" style={{ fontSize: '0.9rem', opacity: 0.8 }}>Features</a>
          <a href="#technology" style={{ fontSize: '0.9rem', opacity: 0.8 }}>Technology</a>
          <button className="glow-button" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="section-container" style={{ paddingTop: '160px', textAlign: 'center' }}>
        <motion.div {...fadeInUp}>
          <span style={{ 
            background: 'rgba(139, 92, 246, 0.1)', 
            color: 'var(--primary)', 
            padding: '6px 16px', 
            borderRadius: '20px', 
            fontSize: '0.85rem', 
            fontWeight: 600,
            border: '1px solid rgba(139, 92, 246, 0.2)'
          }}>
            Introducing Antigravity v1.0
          </span>
          <h1 className="gradient-text" style={{ 
            fontSize: 'clamp(2.5rem, 8vw, 5rem)', 
            margin: '24px 0',
            lineHeight: 1.1
          }}>
            Code Without<br />The Weight of Legacy
          </h1>
          <p style={{ 
            fontSize: 'clamp(1rem, 2vw, 1.25rem)', 
            maxWidth: '700px', 
            margin: '0 auto 40px', 
            opacity: 0.7,
            lineHeight: 1.6
          }}>
            Antigravity is the world's first truly agentic AI coding assistant. 
            It doesn't just suggest code—it understands your entire architecture, 
            executes tests, and manages deployments autonomously.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="glow-button" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              Start Coding Now <ArrowRight size={18} />
            </button>
            <button className="glass" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '8px', color: 'white', fontWeight: 600 }}>
              <Terminal size={18} /> View Documentation
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{ marginTop: '60px', position: 'relative' }}
        >
          <div style={{ 
            position: 'absolute', 
            top: '50%', 
            left: '50%', 
            transform: 'translate(-50%, -50%)',
            width: '80%',
            height: '80%',
            background: 'var(--primary-glow)',
            filter: 'blur(100px)',
            zIndex: -1
          }} />
          <Image 
            src="/hero.png" 
            alt="Antigravity Interface" 
            width={1000} 
            height={600} 
            className="glass float"
            style={{ 
              width: '100%', 
              height: 'auto', 
              boxShadow: '0 40px 100px rgba(0,0,0,0.5)',
              border: '1px solid rgba(255,255,255,0.1)'
            }}
          />
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-container" style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '48px' }}>Engineered for Power</h2>
        <motion.div 
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '24px' 
          }}
        >
          {[
            { 
              icon: <Cpu size={24} />, 
              title: "Neural Context", 
              desc: "Deep-tree analysis of your entire codebase, not just the current file." 
            },
            { 
              icon: <Shield size={24} />, 
              title: "Autonomous Debugging", 
              desc: "Identifies bugs and creates regression tests before you even notice them." 
            },
            { 
              icon: <Terminal size={24} />, 
              title: "Self-Healing CI/CD", 
              desc: "Automatically fixes build failures and optimizes deployment pipelines." 
            },
            { 
              icon: <Layers size={24} />, 
              title: "Multi-Agent Swarms", 
              desc: "Deploy multiple specialized agents to work on frontend, backend, and infra simultaneously." 
            },
            { 
              icon: <Code size={24} />, 
              title: "Refactor Gravity", 
              desc: "Aggressively simplifies complex logic while preserving functional integrity." 
            },
            { 
              icon: <Zap size={24} />, 
              title: "Instant Integration", 
              desc: "Works with VS Code, JetBrains, and directly in your terminal." 
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              variants={fadeInUp}
              className="glass"
              style={{ padding: '32px', textAlign: 'left', cursor: 'pointer', transition: 'all 0.3s ease' }}
              whileHover={{ scale: 1.05, borderColor: 'var(--primary)' }}
            >
              <div style={{ 
                width: '48px', 
                height: '48px', 
                background: 'rgba(139, 92, 246, 0.1)', 
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)',
                marginBottom: '20px'
              }}>
                {feature.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{feature.title}</h3>
              <p style={{ opacity: 0.6, fontSize: '0.95rem', lineHeight: 1.6 }}>{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="section-container">
        <div className="glass" style={{ 
          padding: '60px 40px', 
          textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
          border: '1px solid var(--primary-glow)'
        }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '24px' }}>Ready to defy gravity?</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 32px', opacity: 0.7 }}>
            Join thousands of developers building the future with Antigravity. 
            Free to start, powerful enough to scale.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <button className="glow-button">Create Free Account</button>
            <button className="glass" style={{ color: 'white', padding: '12px 24px' }}>Contact Sales</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="section-container" style={{ borderTop: '1px solid var(--glass-border)', marginTop: '40px', opacity: 0.6, fontSize: '0.85rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={16} /> <strong>Antigravity AI</strong>
          </div>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="#">Twitter</a>
            <a href="#">Discord</a>
            <a href="#">Changelog</a>
            <a href="#">Privacy</a>
          </div>
          <div>© 2026 Antigravity Inc. All rights reserved.</div>
        </div>
      </footer>

      <style jsx global>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
        }
      `}</style>
    </main>
  );
}
