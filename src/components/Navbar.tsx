import React from 'react';
import {
  Sparkles,
  Mic,
  Users2,
  TrendingUp,
  GraduationCap,
  Settings,
  ShieldCheck,
  Menu,
  X,
  PlayCircle,
  HelpCircle,
} from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  currentUser: UserProfile;
  onOpenPrivacyModal: () => void;
  onOpenOnboarding: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  currentUser,
  onOpenPrivacyModal,
  onOpenOnboarding,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'landing', label: '서비스 소개', icon: Sparkles },
    { id: 'diagnosis', label: '90초 AI 진단', icon: Mic, highlight: true },
    { id: 'roleplay', label: '실전 역할훈련', icon: Users2 },
    { id: 'growth', label: '성장 리포트', icon: TrendingUp },
    { id: 'courses', label: '교육과정·코칭', icon: GraduationCap },
    { id: 'admin', label: '관리자', icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            id="brand-logo-btn"
            onClick={() => {
              setCurrentTab('landing');
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-amber-700 flex items-center justify-center text-white shadow-md shadow-slate-900/10 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-slate-900">LifeSpeech</span>
                <span className="text-xs px-1.5 py-0.5 rounded-md bg-amber-500/10 text-amber-800 font-bold border border-amber-500/20">
                  AI
                </span>
              </div>
              <p className="text-[10px] text-slate-700 font-medium hidden sm:block">
                강민정 소장의 사람 중심 스피치 코칭
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => setCurrentTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-sm'
                      : item.highlight
                      ? 'text-amber-800 bg-amber-50 hover:bg-amber-100/80 border border-amber-200'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : item.highlight ? 'text-amber-700' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action & User */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              id="privacy-policy-btn"
              onClick={onOpenPrivacyModal}
              title="AI 윤리 및 개인정보 정책"
              className="p-2 text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-lg text-xs flex items-center gap-1 font-medium transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span className="hidden lg:inline text-slate-700">AI 윤리·보안</span>
            </button>

            <button
              id="quick-start-onboarding-btn"
              onClick={onOpenOnboarding}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 transition-colors border border-slate-200"
            >
              <HelpCircle className="w-3.5 h-3.5 text-slate-600" />
              <span>맞춤 설정</span>
            </button>

            <button
              id="nav-quick-diagnose-cta"
              onClick={() => setCurrentTab('diagnosis')}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white text-xs font-bold shadow-sm shadow-amber-600/20 hover:shadow transition-all"
            >
              <PlayCircle className="w-4 h-4" />
              <span>무료진단 시작</span>
            </button>

            {/* User chip */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="w-7 h-7 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-xs font-bold text-slate-700">
                {(currentUser?.name || '김').slice(0, 1)}
              </div>
              <span className="text-xs font-semibold text-slate-700 hidden lg:inline">{currentUser?.name || '김라이프'} 님</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-quick-diag-cta"
              onClick={() => setCurrentTab('diagnosis')}
              className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-bold"
            >
              진단
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="메뉴 열기"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-2 pb-6 space-y-2 shadow-xl">
          <div className="py-2 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs text-slate-700">
                {(currentUser?.name || '김').slice(0, 1)}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">{currentUser?.name || '김라이프'} 님</p>
                <p className="text-[10px] text-slate-500">{currentUser?.trainingGoal === 'interview' ? '취업면접 훈련 중' : '스피치 훈련'}</p>
              </div>
            </div>
            <button
              onClick={() => {
                onOpenOnboarding();
                setMobileMenuOpen(false);
              }}
              className="text-xs text-amber-700 font-semibold underline"
            >
              목표 변경
            </button>
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-amber-400' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenPrivacyModal();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-slate-600 bg-slate-50 rounded-lg"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>AI 윤리 및 개인정보 정책 확인</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
