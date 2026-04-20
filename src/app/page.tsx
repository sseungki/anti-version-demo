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
          <a href="#features" style={{ fontSize: '0.9rem', opacity: 0.8 }}>기능</a>
          <a href="#technology" style={{ fontSize: '0.9rem', opacity: 0.8 }}>기술</a>
          <button className="glow-button" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
            시작하기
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
            안티그래비티 v1.0 출시
          </span>
          <h1 className="gradient-text" style={{ 
            fontSize: 'clamp(2.25rem, 7.2vw, 4.5rem)', 
            margin: '24px 0',
            lineHeight: 1.1
          }}>
            레거시의 무게를 던져버린<br />새로운 코딩의 시대
          </h1>
          <p style={{ 
            fontSize: 'clamp(0.9rem, 1.8vw, 1.125rem)', 
            maxWidth: '700px', 
            margin: '0 auto 40px', 
            opacity: 0.7,
            lineHeight: 1.6
          }}>
            안티그래비티는 세계 최초의 진정한 에이전트 기반 AI 코딩 어시스턴트입니다.<br />
            단순한 코드 제안을 넘어 전체 아키텍처를 이해하고, 테스트 실행부터 배포까지 자율적으로 관리합니다.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="glow-button" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              지금 코딩 시작하기 <ArrowRight size={18} />
            </button>
            <button className="glass" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '8px', color: 'white', fontWeight: 600 }}>
              <Terminal size={18} /> 문서 보기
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
        <h2 style={{ fontSize: '2.5rem', marginBottom: '48px' }}>강력한 성능을 위한 설계</h2>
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
              title: "뉴럴 컨텍스트", 
              desc: "현재 파일뿐만 아니라 전체 코드베이스의 딥트리 분석을 통한 깊은 문맥 이해." 
            },
            { 
              icon: <Shield size={24} />, 
              title: "자율 디버깅", 
              desc: "당신이 알아채기도 전에 버그를 식별하고 회귀 테스트를 생성하여 해결합니다." 
            },
            { 
              icon: <Terminal size={24} />, 
              title: "자가 치유 CI/CD", 
              desc: "빌드 실패를 자동으로 수정하고 배포 파이프라인을 실시간으로 최적화합니다." 
            },
            { 
              icon: <Layers size={24} />, 
              title: "멀티 에이전트 스웜", 
              desc: "프론트엔드, 백엔드, 인프라를 동시에 처리하는 특화된 에이전트 군단을 배포합니다." 
            },
            { 
              icon: <Code size={24} />, 
              title: "리팩터 그래비티", 
              desc: "기능적 무결성을 완벽하게 유지하면서 복잡한 로직을 공격적으로 단순화합니다." 
            },
            { 
              icon: <Zap size={24} />, 
              title: "즉각적인 통합", 
              desc: "VS Code, JetBrains 및 터미널 환경에서 아무런 설정 없이 즉시 작동합니다." 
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
          <h2 style={{ fontSize: '2.5rem', marginBottom: '24px' }}>중력을 거스를 준비가 되셨나요?</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 32px', opacity: 0.7 }}>
            수천 명의 개발자와 함께 안티그래비티로 미래를 건설하세요.<br />
            무료로 시작하고 무한히 확장하세요.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <button className="glow-button">무료 계정 생성</button>
            <button className="glass" style={{ color: 'white', padding: '12px 24px' }}>영업 문의</button>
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
            <a href="#">트위터</a>
            <a href="#">디스코드</a>
            <a href="#">변경사항</a>
            <a href="#">개인정보처리방침</a>
          </div>
          <div>© 2026 Antigravity Inc. 모든 권리 보유.</div>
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
