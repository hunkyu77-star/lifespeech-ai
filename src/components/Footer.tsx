import React from 'react';
import { Sparkles, ShieldCheck, Heart, ExternalLink, Award } from 'lucide-react';

interface FooterProps {
  onOpenPrivacyModal: () => void;
  onSelectTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacyModal, onSelectTab }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">LifeSpeech AI</span>
            </div>
            <p className="text-xs text-amber-400/90 font-semibold tracking-wide">
              말의 기술을 넘어, 관계를 바꾸는 AI 코치
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              라이프스피치 강민정 소장의 사람 중심 스피치 교육 방법론을 바탕으로 음성, 언어, 비언어, 관계 맥락을 융합 진단하여 따뜻한 성장을 돕습니다.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-[11px] text-slate-300">
              <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Since 2014 | 2,000회+ 교육 | 만족도 92%</span>
            </div>
          </div>

          {/* Core Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wider">주요 서비스</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  id="footer-nav-diag"
                  onClick={() => onSelectTab('diagnosis')}
                  className="hover:text-amber-400 transition-colors"
                >
                  90초 AI 음성·영상 통합진단
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-roleplay"
                  onClick={() => onSelectTab('roleplay')}
                  className="hover:text-amber-400 transition-colors"
                >
                  10대 상황별 AI 실전 역할훈련
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-growth"
                  onClick={() => onSelectTab('growth')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Before & After 성장 대시보드
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-courses"
                  onClick={() => onSelectTab('courses')}
                  className="hover:text-amber-400 transition-colors"
                >
                  강민정 소장 1:1 맞춤 코칭 과정
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-admin"
                  onClick={() => onSelectTab('admin')}
                  className="hover:text-amber-400 transition-colors"
                >
                  관리자 포털 & RAG 기준 관리
                </button>
              </li>
            </ul>
          </div>

          {/* 5 Core Competencies */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wider">5대 핵심 역량 모델</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>1. 보이스 전달력 (호흡·속도·명료도)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>2. 메시지 구조력 (두괄식·논리성)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>3. 관계 공감력 (배려·비폭력 대화)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>4. 비언어 인상력 (시선·표정·자세)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>5. 상황 대응력 (순발력·유연성)</span>
              </li>
            </ul>
          </div>

          {/* Ethical AI & Privacy */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wider">개인정보 & AI 윤리 원칙</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              라이프스피치 AI는 사용자의 얼굴과 음성을 안전하게 보호합니다. AI 학습 활용은 기본값 OFF이며, 분석 후 원본 즉시 파기 모드를 제공합니다.
            </p>
            <div className="pt-1">
              <button
                id="footer-ethics-modal-btn"
                onClick={onOpenPrivacyModal}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>AI 윤리 헌장 및 데이터 보호 방침 전문</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex items-center gap-1 text-center sm:text-left">
            <span>© 2026 LifeSpeech Academy. All rights reserved. 교육 철학:</span>
            <span className="text-slate-400 italic">“삶과 언어에 긍정적 변화를 꿈꾸는 곳”</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-500">정부·공공기관·기업·대학 출강 교육기관</span>
            <button onClick={onOpenPrivacyModal} className="hover:text-slate-300 transition-colors">
              개인정보처리방침
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
