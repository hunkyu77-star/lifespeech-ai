import React, { useState } from 'react';
import {
  X,
  Sparkles,
  CheckCircle2,
  Mic,
  Video,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Clock,
  Target,
  Heart,
  HelpCircle,
} from 'lucide-react';
import { TrainingGoal, UserProfile } from '../types';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
  onCompleteAndDiagnose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onSaveProfile,
  onCompleteAndDiagnose,
}) => {
  const [step, setStep] = useState<number>(1);
  const [trainingGoal, setTrainingGoal] = useState<TrainingGoal>(currentUser.trainingGoal);
  const [goalDetail, setGoalDetail] = useState<string>(currentUser.goalDetail);
  const [challenge, setChallenge] = useState<string>(currentUser.challenge);
  const [desiredOutcome, setDesiredOutcome] = useState<string>(currentUser.desiredOutcome);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<number>(currentUser.dailyGoalMinutes);
  const [consentAudio, setConsentAudio] = useState<boolean>(currentUser.consentAudio);
  const [consentVideo, setConsentVideo] = useState<boolean>(currentUser.consentVideo);
  const [consentAiTraining, setConsentAiTraining] = useState<boolean>(currentUser.consentAiTraining); // Default OFF
  const [saveDataOption, setSaveDataOption] = useState<'save_for_growth' | 'delete_after_analysis'>(
    currentUser.saveDataOption
  );

  if (!isOpen) return null;

  const goalOptions: { id: TrainingGoal; label: string; icon: string; desc: string }[] = [
    { id: 'interview', label: '취업·이직 면접', icon: '🎯', desc: '1분 자기소개, 직무 역량 어필, 압박 질문 대처' },
    { id: 'presentation', label: '발표·PT·IR', icon: '📊', desc: '기획 보고, 청중 사로잡기, 데모데이 피칭' },
    { id: 'sales', label: '설득·영업·협상', icon: '🤝', desc: '고객 제안, 가격 협상, 가치 설득' },
    { id: 'customer_service', label: '고객응대·CS', icon: '🎧', desc: '불만 고객 진정, 친절하고 명확한 안내' },
    { id: 'workplace', label: '조직소통·리더십', icon: '💼', desc: '상사 보고, 부서 간 협업, 팀원 코칭' },
    { id: 'relationship', label: '관계대화·감정표현', icon: '🌿', desc: '비폭력 대화, 가족/지인과의 갈등 해소' },
    { id: 'camera_speech', label: '카메라·미디어 스피치', icon: '📹', desc: '유튜브, 온라인 강의, 화상회의 시선 처리' },
  ];

  const handleFinish = () => {
    const updated: UserProfile = {
      ...currentUser,
      trainingGoal,
      goalDetail: goalDetail.trim() || '목표 상세 설정',
      challenge: challenge.trim() || '긴장 시 말 빠름 교정',
      desiredOutcome: desiredOutcome.trim() || '신뢰감 있는 두괄식 스피치 완성',
      dailyGoalMinutes,
      consentAudio,
      consentVideo,
      consentAiTraining,
      saveDataOption,
    };
    onSaveProfile(updated);
    onClose();
    onCompleteAndDiagnose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-800 flex items-center justify-center font-bold text-sm">
              {step}/4
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">맞춤 스피치 코칭 설정</h3>
              <p className="text-xs text-slate-700">강민정 소장식 사람 중심 5분 스피치 루틴</p>
            </div>
          </div>
          <button
            id="onboarding-close-btn"
            onClick={onClose}
            className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-1.5">
          <div
            className="bg-amber-600 h-1.5 transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          {/* Step 1: Goal */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Step 1. 훈련 목표</span>
                <h4 className="text-xl font-bold text-slate-900">어떤 상황의 스피치를 집중적으로 훈련하고 싶으신가요?</h4>
                <p className="text-xs text-slate-700">선택하신 목표에 맞추어 AI 진단 주제와 롤플레잉 시나리오가 자동으로 추천됩니다.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {goalOptions.map((opt) => {
                  const isSelected = trainingGoal === opt.id;
                  return (
                    <div
                      key={opt.id}
                      onClick={() => setTrainingGoal(opt.id)}
                      className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                        isSelected
                          ? 'border-amber-600 bg-amber-50/50 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-2xl">{opt.icon}</span>
                      <div className="space-y-0.5 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-slate-900">{opt.label}</span>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-700" />}
                        </div>
                        <p className="text-[11px] text-slate-700 leading-tight">{opt.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Challenges & Situation */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Step 2. 현재 상황 및 고민</span>
                <h4 className="text-xl font-bold text-slate-900">구체적으로 어떤 점이 가장 어려우신가요?</h4>
                <p className="text-xs text-slate-700">솔직하게 적어주실수록 더 따뜻하고 실효성 있는 맞춤 코칭을 제공할 수 있습니다.</p>
              </div>

              <div className="space-y-4 pt-1">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    준비 중인 구체적 상황 (예: 다음 주 직무 면접, IR 데모데이, 팀장 승진 보고 등)
                  </label>
                  <input
                    type="text"
                    value={goalDetail}
                    onChange={(e) => setGoalDetail(e.target.value)}
                    placeholder="예: 3월 상반기 대기업 마케팅 직무 1차 실무 면접"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    현재 가장 큰 고민 / 어려운 점
                  </label>
                  <textarea
                    rows={2}
                    value={challenge}
                    onChange={(e) => setChallenge(e.target.value)}
                    placeholder="예: 긴장하면 말이 빨라지고 결론 없이 횡설수설하다가 말끝을 흐립니다."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    이번 훈련을 통해 이루고 싶은 가장 큰 변화
                  </label>
                  <input
                    type="text"
                    value={desiredOutcome}
                    onChange={(e) => setDesiredOutcome(e.target.value)}
                    placeholder="예: 첫 15초 안에 핵심을 당당하고 차분하게 선언하는 스피치 완성"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Daily Practice Duration */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Step 3. 데일리 습관 설계</span>
                <h4 className="text-xl font-bold text-slate-900">하루에 몇 분 동안 스피치를 연습하시겠습니까?</h4>
                <p className="text-xs text-slate-700">야나두처럼 짧고 반복적인 훈련이 장기적인 말하기 뇌근육을 만듭니다.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { minutes: 5, label: '하루 5분', badge: '강력 추천', desc: '1회 90초 진단 + 1개 핵심 미션 실천' },
                  { minutes: 15, label: '하루 15분', badge: '실전 속성', desc: '진단 + AI 역할훈련 1세트 완료' },
                  { minutes: 30, label: '하루 30분', badge: '집중 마스터', desc: '다각도 모의훈련 + 1:1 복습' },
                ].map((item) => {
                  const isSelected = dailyGoalMinutes === item.minutes;
                  return (
                    <div
                      key={item.minutes}
                      onClick={() => setDailyGoalMinutes(item.minutes)}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all text-center space-y-2 ${
                        isSelected
                          ? 'border-amber-600 bg-amber-50/60 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                        {item.badge}
                      </span>
                      <p className="text-xl font-extrabold text-slate-900">{item.label}</p>
                      <p className="text-xs text-slate-700 leading-tight">{item.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-950 space-y-1">
                  <span className="font-bold">강민정 소장의 습관 팁</span>
                  <p>
                    스피치는 지식이 아니라 감각입니다. 한 번에 2시간을 몰아서 연습하는 것보다, 하루 5분씩 내 목소리를 직접 녹음하고 귀로 들어보는 것이 10배 더 빠릅니다.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Privacy & AI Ethics Consent */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Step 4. 권한 및 개인정보 보호 동의</span>
                <h4 className="text-xl font-bold text-slate-900">사용자의 음성과 영상을 철저히 보호합니다</h4>
                <p className="text-xs text-slate-700">라이프스피치 AI는 사용자의 권리를 최우선으로 존중하며 윤리 원칙을 준수합니다.</p>
              </div>

              <div className="space-y-3 pt-1 text-xs">
                {/* Audio/Video Consent */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800 flex items-center gap-2">
                      <Mic className="w-4 h-4 text-amber-600" />
                      <span>음성 및 카메라 스피치 진단 동의 (필수)</span>
                    </span>
                    <input
                      type="checkbox"
                      checked={consentAudio && consentVideo}
                      onChange={(e) => {
                        setConsentAudio(e.target.checked);
                        setConsentVideo(e.target.checked);
                      }}
                      className="w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500"
                    />
                  </div>
                  <p className="text-slate-500 text-[11px] leading-relaxed">
                    90초 동안의 목소리(빠르기, 음량, 명료도)와 비언어(시선, 표정)를 실시간 분석하기 위해 기기의 마이크와 카메라 스트림을 사용합니다.
                  </p>
                </div>

                {/* AI Training Consent (Separated, Default OFF) */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>AI 모델 품질 개선을 위한 익명 학습 동의 (선택, 기본 OFF)</span>
                    </span>
                    <input
                      type="checkbox"
                      checked={consentAiTraining}
                      onChange={(e) => setConsentAiTraining(e.target.checked)}
                      className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                    />
                  </div>
                  <p className="text-slate-500 text-[11px] leading-relaxed">
                    동의하지 않으셔도 모든 진단 서비스를 정상 이용하실 수 있습니다. 동의 시에도 모든 개인 식별 정보는 완벽히 비식별화됩니다.
                  </p>
                </div>

                {/* Data Retention Mode */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <span className="font-bold text-slate-800 block">데이터 보관 방식 선택</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSaveDataOption('save_for_growth')}
                      className={`p-2.5 rounded-lg border text-left transition-all ${
                        saveDataOption === 'save_for_growth'
                          ? 'border-amber-500 bg-amber-50 text-amber-950 font-bold'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      <span className="text-[11px] block">성장 비교용 저장 모드</span>
                      <span className="text-[10px] text-slate-500 font-normal">Before/After 영상 비교 및 성장 추이 리포트 제공</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSaveDataOption('delete_after_analysis')}
                      className={`p-2.5 rounded-lg border text-left transition-all ${
                        saveDataOption === 'delete_after_analysis'
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      <span className="text-[11px] block">분석 즉시 파기 모드</span>
                      <span className="text-[10px] text-slate-500 font-normal">진단 결과 화면 확인 후 원본 영상/음성 즉각 삭제</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          {step > 1 ? (
            <button
              id="onboarding-prev-btn"
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200 flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>이전</span>
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              id="onboarding-next-btn"
              onClick={() => setStep(step + 1)}
              className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
            >
              <span>다음 단계</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              id="onboarding-finish-btn"
              onClick={handleFinish}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-amber-600/20"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>설정 완료하고 90초 진단 시작</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
