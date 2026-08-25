import React from 'react';
import { ShieldCheck, X, CheckCircle2, Lock, Heart, FileText, AlertTriangle } from 'lucide-react';

interface PrivacyEthicsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyEthicsModal: React.FC<PrivacyEthicsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">LifeSpeech AI 윤리 헌장 & 개인정보 보호</h3>
              <p className="text-xs text-slate-700">사람 중심 스피치 교육 철학에 기반한 4대 데이터 윤리 원칙</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 4 Core Principles */}
        <div className="space-y-4 text-xs">
          {/* Principle 1 */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-amber-600" />
              <h4 className="text-sm font-bold text-slate-900">1. 원본 데이터 즉각 파기 권리 보장</h4>
            </div>
            <p className="text-slate-600 leading-relaxed">
              사용자가 선택한 데이터 보관 옵션에 따라 ‘분석 즉시 파기 모드’에서는 AI 진단 결과가 생성되는 즉시 임시 음성 및 영상 원본 스트림을 서버에서 영구 삭제합니다.
            </p>
          </div>

          {/* Principle 2 */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <h4 className="text-sm font-bold text-slate-900">2. AI 학습 동의와 서비스 이용의 완전 분리</h4>
            </div>
            <p className="text-slate-600 leading-relaxed">
              AI 모델 개선을 위한 학습 데이터 활용은 ‘기본값 OFF(미동의)’로 설정되어 있으며, 동의하지 않더라도 90초 진단 및 AI 역할훈련 등 모든 핵심 기능을 100% 동일하게 이용하실 수 있습니다.
            </p>
          </div>

          {/* Principle 3 */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-500" />
              <h4 className="text-sm font-bold text-slate-900">3. 외모·출신·개성 차별 금지 및 사람 중심 가치</h4>
            </div>
            <p className="text-slate-600 leading-relaxed">
              라이프스피치 AI는 사용자의 고유한 목소리 톤이나 외모를 평가하거나 규격화하지 않습니다. 비판이나 점수화에 매몰되지 않고, 상대방과의 따뜻한 연결과 자신감 있는 표현력을 기르는 데 집중합니다.
            </p>
          </div>

          {/* Principle 4 */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <h4 className="text-sm font-bold text-slate-900">4. 교육 및 훈련 보조 목적의 한계 명시</h4>
            </div>
            <p className="text-slate-600 leading-relaxed">
              본 서비스의 진단과 코칭은 커뮤니케이션 역량 강화를 위한 교육적 보조 도구이며, 의학적 언어치료나 법적 채용 보증의 효력을 갖지 않습니다. 전문적인 밀착 피드백은 강민정 소장 및 학원 코치진의 1:1 관찰 코칭을 권장합니다.
            </p>
          </div>
        </div>

        {/* Footer Action */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs"
          >
            확인했습니다
          </button>
        </div>
      </div>
    </div>
  );
};
