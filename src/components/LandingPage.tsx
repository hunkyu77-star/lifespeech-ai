import React from 'react';
import {
  Mic,
  Users2,
  TrendingUp,
  Award,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Volume2,
  MessageSquare,
  HeartHandshake,
  Smile,
  Zap,
  Play,
  Calendar,
  Layers,
  ChevronRight,
  Clock,
  BookOpen,
} from 'lucide-react';
import { COACHING_RUBRICS, SAMPLE_USER } from '../data/mockData';

interface LandingPageProps {
  onStartDiagnosis: () => void;
  onStartRoleplay: () => void;
  onStartConsultation: () => void;
  onViewGrowth: () => void;
  onOpenOnboarding: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartDiagnosis,
  onStartRoleplay,
  onStartConsultation,
  onViewGrowth,
  onOpenOnboarding,
}) => {
  const [activeCompetencyTab, setActiveCompetencyTab] = React.useState<number>(0);

  const stats = [
    { label: '교육 역사', value: 'Since 2014', sub: '12년간 축적된 코칭 노하우' },
    { label: '누적 코칭 횟수', value: '2,000회+', sub: '개인·기업·공공기관 교육' },
    { label: '기업교육 재의뢰율', value: '93%', sub: '현장 실효성 높은 만족도' },
    { label: '평균 교육 만족도', value: '92%', sub: '사람 중심 스피치 피드백' },
  ];

  const differentiators = [
    {
      icon: Clock,
      title: '하루 5분 실전 스피치 훈련',
      desc: '부담 없는 5분 단위 맞춤 미션으로 바쁜 일상 속에서도 자연스럽게 말하기 습관을 형성합니다.',
    },
    {
      icon: Layers,
      title: '음성·영상·언어·관계 맥락 통합진단',
      desc: '단순 발음과 속도 측정을 넘어 메시지 구조와 비언어 인상, 상대방과의 관계 공감력까지 5대 역량을 통합 분석합니다.',
    },
    {
      icon: Users2,
      title: '한국 조직문화 & 관계 중심 역할훈련',
      desc: '임원 면접, 상사 보고, 불만 고객 응대, 비폭력 대화 등 한국 사회의 실전 대화 상황을 생생한 AI 페르소나와 훈련합니다.',
    },
    {
      icon: TrendingUp,
      title: 'Before / After 성장 리포트',
      desc: '1일차 최초 영상과 최근 영상을 나란히 비교하여 나의 표정, 시선, 두괄식 화법이 어떻게 달라졌는지 직관적으로 확인합니다.',
    },
    {
      icon: HeartHandshake,
      title: 'AI 자율훈련과 강민정 소장 코칭 연결',
      desc: 'AI를 통한 매일의 자율 연습과 함께, 필요할 때 라이프스피치 학원 전문 코치진의 1:1 심층 관찰 코칭으로 즉시 연계됩니다.',
    },
    {
      icon: Sparkles,
      title: '비판 대신 1순위 핵심 개선과제 우선 제시',
      desc: '한 번에 많은 문제를 지적하지 않고, 가장 먼저 변화를 만들어낼 1개 과제와 3가지 강점을 따뜻하게 격려합니다.',
    },
  ];

  const targetAudiences = [
    {
      tag: '취업·이직',
      title: '취업면접 준비생',
      desc: '“말이 빨라지고 횡설수설하는 습관을 고치고, 1분 두괄식 자기소개로 면접관의 시선을 사로잡고 싶어요.”',
      action: '면접 집중 훈련',
    },
    {
      tag: '비즈니스·PT',
      title: '직장인 & 창업가',
      desc: '“기획 보고와 IR 피칭 때 핵심을 명확하게 전달하고, 돌발 질문에도 흔들리지 않는 신뢰감을 갖고 싶습니다.”',
      action: 'PT·발표 훈련',
    },
    {
      tag: '리더십·소통',
      title: '관리자 & 팀장',
      desc: '“팀원들과의 피드백 면담, 세대 간 소통에서 상처 주지 않고 건설적인 영향력을 발휘하고 싶습니다.”',
      action: '조직소통 훈련',
    },
    {
      tag: '고객·영업',
      title: '영업 & 고객응대인',
      desc: '“까다로운 고객의 불만에도 당황하지 않고 경청과 공감으로 신뢰를 회복하는 실전 응대력을 기르고 싶어요.”',
      action: '고객응대 훈련',
    },
    {
      tag: '관계·마음',
      title: '관계대화 일반인',
      desc: '“가족, 친구, 연인에게 서운한 마음을 감정적으로 쏟아내지 않고 따뜻하고 솔직하게 표현하고 싶습니다.”',
      action: '관계대화 훈련',
    },
    {
      tag: 'B2B 단체',
      title: '기업 & 대학 교육담당자',
      desc: '“임직원과 학생들의 커뮤니케이션 역량을 체계적으로 진단하고 만족도 높은 실전 스피치 워크숍을 진행하고 싶습니다.”',
      action: '맞춤 출강 상담',
    },
  ];

  return (
    <div className="space-y-16 lg:space-y-24 pb-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-12 lg:pt-20 pb-16 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white rounded-b-[2.5rem] shadow-2xl border-b border-slate-700">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>라이프스피치 강민정 소장의 사람 중심 스피치 솔루션</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight sm:leading-tight">
                말의 기술을 넘어, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400">
                  관계를 바꾸는 AI 코치
                </span>
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                <strong className="text-white font-semibold">90초 동안 말해 보세요.</strong> 목소리의 에너지와 빠르기, 두괄식 메시지 구조, 따뜻한 비언어 인상과 관계 공감력까지 AI가 5대 역량을 통합 진단해 드립니다.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <button
                  id="hero-start-diagnosis-btn"
                  onClick={onStartDiagnosis}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
                >
                  <Mic className="w-5 h-5" />
                  <span>90초 무료진단 시작하기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  id="hero-start-roleplay-btn"
                  onClick={onStartRoleplay}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-600 flex items-center justify-center gap-2 transition-colors"
                >
                  <Users2 className="w-5 h-5 text-amber-400" />
                  <span>AI 상황별 역할훈련</span>
                </button>

                <button
                  id="hero-start-consultation-btn"
                  onClick={onStartConsultation}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-transparent hover:bg-slate-800/50 text-slate-300 hover:text-white text-sm font-medium transition-colors"
                >
                  <span>전문가 1:1 상담</span>
                </button>
              </div>

              {/* Trust Badge */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 비판 없는 따뜻한 피드백
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 1순위 핵심 개선과제 1개 제시
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> 안전한 영상 파기 옵션
                </span>
              </div>
            </div>

            {/* Right Interactive Card: Before/After Preview */}
            <div className="lg:col-span-5">
              <div className="bg-slate-800/90 rounded-2xl p-6 border border-slate-700 shadow-2xl backdrop-blur-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span className="text-xs font-semibold text-slate-300 ml-2">실제 Before / After 진단 예시</span>
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-medium">
                    김라이프 (취업면접)
                  </span>
                </div>

                {/* Score Comparison */}
                <div className="grid grid-cols-2 gap-3 bg-slate-900/80 p-3.5 rounded-xl border border-slate-700/60">
                  <div>
                    <span className="text-[11px] text-slate-400">1일차 종합 점수</span>
                    <p className="text-2xl font-bold text-slate-300">60<span className="text-xs text-slate-400 font-normal"> / 100점</span></p>
                    <span className="text-[10px] text-rose-400">말 빠름 · 서론 장황</span>
                  </div>
                  <div className="border-l border-slate-700 pl-3">
                    <span className="text-[11px] text-amber-400 font-medium">7일차 종합 점수</span>
                    <p className="text-2xl font-bold text-amber-400">74<span className="text-xs text-amber-400/70 font-normal"> (+14점)</span></p>
                    <span className="text-[10px] text-emerald-400">두괄식 안착 · 여유로운 쉼</span>
                  </div>
                </div>

                {/* Sentence Diff */}
                <div className="space-y-2.5 text-xs">
                  <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-900/40 text-slate-300">
                    <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block mb-1">
                      Before (아쉬운 발화)
                    </span>
                    <p className="italic text-slate-400 leading-relaxed">
                      “제가 학교에서 여러 활동을 했는데 그중에서 팀 프로젝트도 있었고 많은 사람과 함께하면서 다양한 경험을 했습니다.”
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-800/40 text-slate-200">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                      AI 추천 After (강민정 소장식 개선)
                    </span>
                    <p className="font-medium text-emerald-300 leading-relaxed">
                      “저의 가장 큰 강점은 협업 조정 능력입니다. 대학 팀 프로젝트에서 역할 갈등을 조정해 과제를 기한 내 완성했습니다.”
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs">
                  <span className="text-slate-400 text-[11px]">오늘의 5분 훈련: 두괄식 오프닝 5회</span>
                  <button
                    id="hero-sample-report-view-btn"
                    onClick={onViewGrowth}
                    className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
                  >
                    <span>성장 그래프 보기</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Credentials (첨부 소개자료 기준) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-600" />
                <span>라이프스피치가 증명해 온 사람 중심 스피치 교육</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">첨부 소개자료 및 실제 교육 통계 기준 (Since 2014)</p>
            </div>
            <div className="text-xs text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
              정부·공공기관·대기업·대학 출강 기관
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((item, idx) => (
              <div key={idx} className="text-center sm:text-left space-y-1">
                <span className="text-xs font-medium text-slate-700 block">{item.label}</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-amber-700">
                  {item.value}
                </p>
                <span className="text-[11px] text-slate-700 block">{item.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 5 Core Competency Model (강민정 소장 5대 역량 체계) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-amber-800 tracking-wider uppercase bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            5-Dimension Competency Framework
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            단순한 발음 평가가 아닌, 5가지 통합 역량을 진단합니다
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            목소리만 좋아진다고 말이 통하지는 않습니다. 보이스, 메시지, 공감, 비언어, 상황 대응까지 인간 커뮤니케이션의 모든 요소를 종합 진단합니다.
          </p>
        </div>

        {/* Interactive 5 Competency Tabs */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Tab Headers */}
          <div className="grid grid-cols-2 sm:grid-cols-5 border-b border-slate-200 bg-slate-50/70">
            {COACHING_RUBRICS.map((rubric, idx) => {
              const isActive = activeCompetencyTab === idx;
              return (
                <button
                  key={rubric.id}
                  id={`rubric-tab-${idx}`}
                  onClick={() => setActiveCompetencyTab(idx)}
                  className={`py-3.5 px-3 text-xs sm:text-sm font-bold text-center transition-colors border-b-2 ${
                    isActive
                      ? 'border-amber-600 text-slate-900 bg-white shadow-sm'
                      : 'border-transparent text-slate-700 hover:text-slate-950 hover:bg-slate-100/50'
                  }`}
                >
                  <span className="block text-[11px] font-medium text-slate-700">0{idx + 1}</span>
                  <span>{rubric.competencyName}</span>
                </button>
              );
            })}
          </div>

          {/* Active Tab Detail Content */}
          <div className="p-6 sm:p-8 space-y-6">
            {(() => {
              const current = COACHING_RUBRICS[activeCompetencyTab];
              return (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <span className="text-xs font-bold text-amber-700">역량 정의</span>
                      <h3 className="text-xl font-extrabold text-slate-900 mt-1">{current.competencyName}</h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">{current.definition}</p>
                    </div>

                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-bold text-slate-700">1~5단계 행동 기준</span>
                      <div className="space-y-1.5">
                        {Object.entries(current.behaviorLevels).map(([levelKey, text], lIdx) => (
                          <div
                            key={levelKey}
                            className={`p-2.5 rounded-lg text-xs flex items-start gap-2.5 ${
                              lIdx === 3 || lIdx === 4
                                ? 'bg-amber-50/60 border border-amber-200/60 text-slate-800'
                                : 'bg-slate-50 border border-slate-100 text-slate-600'
                            }`}
                          >
                            <span className="font-bold text-amber-700 shrink-0">Level {lIdx + 1}</span>
                            <span className="leading-normal">{text}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    {/* Good vs Improve Example */}
                    <div className="p-4 rounded-xl bg-slate-900 text-white space-y-3 shadow-md">
                      <span className="text-xs font-bold text-amber-400 block">실전 예시 비교</span>
                      <div className="text-xs space-y-2">
                        <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
                          <span className="text-[10px] text-emerald-400 font-bold block mb-1">좋은 사례 (Good)</span>
                          <p className="text-slate-200 italic">{current.goodExample}</p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
                          <span className="text-[10px] text-rose-400 font-bold block mb-1">개선이 필요한 사례 (Improve)</span>
                          <p className="text-slate-400 italic">{current.improveExample}</p>
                        </div>
                      </div>
                    </div>

                    {/* Director Kang Quote */}
                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200/80 space-y-2">
                      <div className="flex items-center gap-2">
                        <HeartHandshake className="w-4 h-4 text-amber-700" />
                        <span className="text-xs font-bold text-amber-900">강민정 소장의 코칭 한마디</span>
                      </div>
                      <p className="text-xs text-amber-950 font-medium leading-relaxed italic">
                        {current.directorCoachingQuote}
                      </p>
                      <div className="pt-2 flex items-center justify-between border-t border-amber-200 text-[11px] text-amber-800">
                        <span>추천 훈련: {current.recommendedTraining}</span>
                        <span className="font-bold">{current.relatedCourse}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* 4. Why LifeSpeech AI (차별화 요소) */}
      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 rounded-3xl max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
            Service Differentiation
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            라이프스피치 AI가 특별한 6가지 이유
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            야나두의 짧은 훈련과 높은 동기부여 방식을 접목하되, 한국 사회와 관계의 맥락을 깊이 이해하는 따뜻한 스피치 코칭을 구현합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((diff, idx) => {
            const Icon = diff.icon;
            return (
              <div
                key={idx}
                className="bg-slate-800/70 hover:bg-slate-800 rounded-xl p-6 border border-slate-700/80 transition-all hover:border-amber-500/40 space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">{diff.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{diff.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Target Audience (핵심 사용자별 맞춤 솔루션) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-amber-800 tracking-wider uppercase bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            For Your Communication Goals
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            누구에게나 가장 알맞은 맞춤형 스피치 솔루션
          </h2>
          <p className="text-sm text-slate-700">
            취업면접부터 프레젠테이션, 조직 내 소통, 고객응대, 관계대화까지 나만의 상황에 맞춰 훈련하세요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {targetAudiences.map((aud, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-bold text-[11px] border border-slate-200">
                  {aud.tag}
                </span>
                <h3 className="text-lg font-bold text-slate-900">{aud.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed italic bg-slate-50 p-3 rounded-lg border border-slate-100">
                  {aud.desc}
                </p>
              </div>

              <button
                id={`target-aud-action-${idx}`}
                onClick={onStartDiagnosis}
                className="w-full py-2.5 rounded-lg bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-800 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <span>{aud.action} 시작하기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-600 via-amber-700 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center lg:text-left max-w-2xl">
            <span className="text-xs font-bold text-amber-200 uppercase tracking-wider">
              Ready to Transform Your Speech?
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              지금 90초 진단으로 나만의 스피치 강점을 확인하세요
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
              완벽하게 준비되지 않아도 괜찮습니다. 지금의 편안한 목소리와 생각으로 시작해 보세요.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <button
              id="cta-free-diag-btn"
              onClick={onStartDiagnosis}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-amber-50 text-slate-950 font-extrabold text-sm shadow-lg shadow-black/20 flex items-center justify-center gap-2 transition-transform hover:scale-105"
            >
              <Mic className="w-4 h-4 text-amber-700" />
              <span>90초 무료진단 바로가기</span>
            </button>
            <button
              id="cta-consult-btn"
              onClick={onStartConsultation}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-white font-semibold text-sm border border-slate-700 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>전문가 상담 신청</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
