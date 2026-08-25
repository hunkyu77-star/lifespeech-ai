import React, { useState } from 'react';
import {
  Sparkles,
  RotateCcw,
  Volume2,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Award,
  Calendar,
  Share2,
  Download,
  Flame,
  ShieldCheck,
  AlertCircle,
  Play,
  Clock,
  HeartHandshake,
  Check,
} from 'lucide-react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import confetti from 'canvas-confetti';
import { DiagnosisSession, UserProfile } from '../types';

interface DiagnosisResultViewProps {
  result: DiagnosisSession;
  currentUser: UserProfile;
  onReRecord: () => void;
  onStartRoleplay: () => void;
  onBookConsultation: (courseTitle?: string) => void;
}

export const DiagnosisResultView: React.FC<DiagnosisResultViewProps> = ({
  result,
  currentUser,
  onReRecord,
  onStartRoleplay,
  onBookConsultation,
}) => {
  const [isPlayingTts, setIsPlayingTts] = useState<boolean>(false);
  const [isMissionCompleted, setIsMissionCompleted] = useState<boolean>(false);
  const [missionTimer, setMissionTimer] = useState<number>(300); // 5 mins in seconds
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [isSaved, setIsSaved] = useState<boolean>(false);

  // Radar Chart Data for 5 Competencies
  const radarData = [
    { subject: '보이스 전달력', score: result.scores.voice, fullMark: 100 },
    { subject: '메시지 구조력', score: result.scores.message, fullMark: 100 },
    { subject: '관계 공감력', score: result.scores.empathy, fullMark: 100 },
    { subject: '비언어 인상력', score: result.scores.impression, fullMark: 100 },
    { subject: '상황 대응력', score: result.scores.response, fullMark: 100 },
  ];

  // Web Speech Synthesis for After Sentence
  const playAfterSentenceAudio = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(result.afterSentence);
      utterance.lang = 'ko-KR';
      utterance.rate = 0.95; // Slightly composed pace
      utterance.pitch = 1.0;

      utterance.onstart = () => setIsPlayingTts(true);
      utterance.onend = () => setIsPlayingTts(false);
      utterance.onerror = () => setIsPlayingTts(false);

      window.speechSynthesis.speak(utterance);
    } else {
      alert('브라우저 음성 재생을 지원하지 않는 환경입니다.');
    }
  };

  // 5 Min Mission Timer
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && missionTimer > 0) {
      interval = setInterval(() => {
        setMissionTimer((prev) => prev - 1);
      }, 1000);
    } else if (missionTimer === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      setIsMissionCompleted(true);
      confetti({ particleCount: 80, spread: 60 });
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, missionTimer]);

  const handleCompleteMission = () => {
    setIsMissionCompleted(true);
    setIsTimerRunning(false);
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
  };

  const handleSaveReport = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      {/* 1. Header Banner & Mock/Real Notice */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-3xl bg-white border border-slate-200 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Diagnosis Report</span>
            {result.isMock ? (
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-[11px] border border-amber-300">
                체험용 분석 결과 (Demo Mode)
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px] border border-emerald-200 flex items-center gap-1">
                <Check className="w-3 h-3" />
                <span>AI 정밀 분석 완료</span>
              </span>
            )}
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {currentUser.name} 님의 스피치 5대 역량 진단 리포트
          </h2>
          <p className="text-xs text-slate-700">
            주제: <span className="font-semibold text-slate-800">“{result.topicTitle}”</span> · 발화시간 {result.durationSeconds}초
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            id="result-re-record-btn"
            onClick={onReRecord}
            className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 border border-slate-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>다시 진단하기</span>
          </button>

          <button
            id="result-save-btn"
            onClick={handleSaveReport}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 ${
              isSaved
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isSaved ? '저장 완료!' : '리포트 저장'}</span>
          </button>
        </div>
      </div>

      {/* 2. Top Metric Cards (Score + Radar Chart Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Overall Score Summary (5 cols) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xl border border-slate-700">
          <div className="space-y-3">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Overall Communication Index</span>
            <div className="flex items-baseline gap-3">
              <span className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
                {result.totalScore}
              </span>
              <span className="text-slate-400 text-base font-semibold">/ 100점</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed pt-1">
              {result.totalScore >= 80
                ? '탁월한 소통 역량입니다! 상대방에게 안정적인 신뢰감과 깊은 공감을 전달하고 있습니다.'
                : result.totalScore >= 70
                ? '기본기가 탄탄하며 관계 공감력이 뛰어납니다. 두괄식 결론 선언만 보완하면 상위 5% 스피커로 도약합니다.'
                : '진정성과 열정이 돋보입니다. 1초 쉼(Pause)과 핵심 결론 우선 선언으로 전달력을 극대화할 수 있습니다.'}
            </p>
          </div>

          {/* 5 Core Competency Mini Bars */}
          <div className="space-y-2.5 pt-4 border-t border-slate-700/80">
            <span className="text-[11px] font-bold text-slate-400 block">5대 역량 세부 점수</span>
            {[
              { label: '보이스 전달력', score: result.scores.voice, color: 'from-amber-400 to-amber-500' },
              { label: '메시지 구조력', score: result.scores.message, color: 'from-orange-400 to-orange-500' },
              { label: '관계 공감력', score: result.scores.empathy, color: 'from-emerald-400 to-emerald-500' },
              { label: '비언어 인상력', score: result.scores.impression, color: 'from-teal-400 to-teal-500' },
              { label: '상황 대응력', score: result.scores.response, color: 'from-sky-400 to-sky-500' },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-medium">{item.label}</span>
                  <span className="font-bold text-white font-mono">{item.score}점</span>
                </div>
                <div className="h-1.5 w-full bg-slate-700/70 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-500`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Director Kang Persona Badge */}
          <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold shrink-0">
              강
            </div>
            <div className="space-y-0.5">
              <span className="font-bold text-white text-[11px]">강민정 소장의 사람 중심 코칭 원칙</span>
              <p className="text-[10px] text-slate-400">“점수는 현재의 좌표일 뿐입니다. 중요한 것은 내일의 작은 변화입니다.”</p>
            </div>
          </div>
        </div>

        {/* Right: Radar Chart Visualization (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Competency Radar</span>
              <h3 className="text-base font-bold text-slate-900">5대 커뮤니케이션 역량 밸런스 맵</h3>
            </div>
            <span className="text-xs text-slate-700 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
              100점 만점 기준
            </span>
          </div>

          {/* Recharts Radar Chart */}
          <div className="w-full h-72 sm:h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: '#334155', fontSize: 11, fontWeight: 600 }}
                />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" />
                <Radar
                  name="역량 점수"
                  dataKey="score"
                  stroke="#d97706"
                  fill="#f59e0b"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Sub-Metrics Badges */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center text-xs">
            <div className="p-2 bg-slate-50 rounded-xl">
              <span className="text-[10px] text-slate-700 block">말하기 속도</span>
              <span className="font-bold text-slate-900">{result.voiceMetrics?.speakingSpeedWpm || 126} WPM</span>
              <span className="text-[10px] text-emerald-800 font-medium block">({result.voiceMetrics?.speedEvaluation || '안정적'})</span>
            </div>
            <div className="p-2 bg-slate-50 rounded-xl">
              <span className="text-[10px] text-slate-700 block">카메라 시선 유지</span>
              <span className="font-bold text-slate-900">{result.visualMetrics?.cameraEyeContactPercent || 78}%</span>
              <span className="text-[10px] text-amber-800 font-medium block">양호</span>
            </div>
            <div className="p-2 bg-slate-50 rounded-xl">
              <span className="text-[10px] text-slate-700 block">두괄식 구조화</span>
              <span className="font-bold text-slate-900">{result.messageMetrics?.logicalStructure || 'PREP'}</span>
              <span className="text-[10px] text-emerald-800 font-medium block">
                {result.messageMetrics?.conclusionFirst ? '결론 우선 적용' : '보완 필요'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Strengths (3) vs Priority Action (1) Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 3 Key Strengths (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Top 3 Strengths</span>
              <h3 className="text-base font-extrabold text-slate-900">사용자님의 3가지 돋보이는 강점</h3>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            {result.strengths.map((st, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-3 text-xs"
              >
                <span className="w-5 h-5 rounded-full bg-emerald-200/80 text-emerald-800 font-bold flex items-center justify-center shrink-0 mt-0.5 text-[11px]">
                  {idx + 1}
                </span>
                <p className="text-emerald-950 font-medium leading-relaxed">{st}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 1 Priority Improvement Action (6 cols) */}
        <div className="lg:col-span-6 bg-amber-50/90 rounded-3xl p-6 sm:p-7 border-2 border-amber-300 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Priority Mission</span>
              <h3 className="text-base font-extrabold text-amber-950">가장 먼저 개선할 1순위 핵심 과제</h3>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-amber-200/80 shadow-xs space-y-2">
            <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
              {result.priorityAction}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {result.improvementTip}
            </p>
          </div>

          {/* Evidence Quote from Speech */}
          <div className="p-3 rounded-xl bg-amber-100/70 border border-amber-200 text-xs text-amber-950 space-y-1">
            <span className="font-bold text-[11px] block">발화문에서 관찰된 근거:</span>
            <p className="italic text-slate-700">“{result.evidenceQuote}”</p>
          </div>
        </div>
      </div>

      {/* 4. Before vs After Sentence Comparison with Korean TTS */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-800">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Sentence Transformation</span>
            <h3 className="text-lg font-extrabold text-white">Before & After 문장 비교 코칭</h3>
            <p className="text-xs text-slate-400">
              실제 발화하신 문장을 두괄식과 신뢰감 있는 어조로 교정한 After 문장을 소리내어 들어보세요.
            </p>
          </div>

          <button
            id="play-tts-after-btn"
            onClick={playAfterSentenceAudio}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-md ${
              isPlayingTts
                ? 'bg-amber-400 text-slate-950 animate-pulse'
                : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
            }`}
          >
            <Volume2 className="w-4 h-4" />
            <span>{isPlayingTts ? '소리내어 읽는 중...' : 'After 모범 문장 듣기'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Before Box */}
          <div className="p-5 rounded-2xl bg-rose-950/30 border border-rose-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                Before (아쉬운 발화)
              </span>
              <span className="text-[10px] text-rose-300 bg-rose-900/40 px-2 py-0.5 rounded">서론 장황 / 미괄식</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed italic bg-slate-950/60 p-3.5 rounded-xl border border-rose-900/30">
              “{result.beforeSentence}”
            </p>
            <span className="text-[11px] text-slate-400 block pt-1">
              ⚠️ 핵심 역량이 마지막까지 언급되지 않아 집중도가 분산됩니다.
            </span>
          </div>

          {/* After Box */}
          <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-700/50 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                AI 추천 After (강민정 소장식 두괄식)
              </span>
              <span className="text-[10px] text-emerald-300 bg-emerald-900/40 px-2 py-0.5 rounded font-bold">
                강력 추천
              </span>
            </div>
            <p className="text-xs text-emerald-200 font-semibold leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-emerald-700/40">
              “{result.afterSentence}”
            </p>
            <span className="text-[11px] text-emerald-400 block pt-1">
              ✨ 3초 안에 핵심 역량을 선언하고 구체적인 문제 해결 사례를 제시했습니다.
            </span>
          </div>
        </div>
      </div>

      {/* 5. Today's 5-Minute Micro Practice Mission */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-600" />
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Daily 5-Min Habit</span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">오늘 수행할 5분 맞춤 훈련</h3>
            <p className="text-xs text-slate-700">하루 5분 반복 훈련으로 말하기 습관을 뇌근육에 체화합니다.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-[10px] text-slate-700 block">타이머</span>
              <span className="font-mono text-base font-bold text-slate-900">
                {Math.floor(missionTimer / 60)}:{missionTimer % 60 < 10 ? '0' : ''}{missionTimer % 60}
              </span>
            </div>
            <button
              id="mission-timer-toggle-btn"
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors border border-slate-200"
            >
              {isTimerRunning ? '일시정지' : '타이머 시작'}
            </button>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-amber-800 px-2 py-0.5 rounded bg-amber-100">
              오늘의 미션
            </span>
            <h4 className="text-base font-bold text-slate-900">{result.daily5MinMission.title}</h4>
            <p className="text-xs text-slate-600 leading-relaxed">{result.daily5MinMission.description}</p>
          </div>

          <button
            id="complete-mission-action-btn"
            onClick={handleCompleteMission}
            disabled={isMissionCompleted}
            className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shrink-0 ${
              isMissionCompleted
                ? 'bg-emerald-600 text-white cursor-default'
                : 'bg-amber-600 hover:bg-amber-700 text-white shadow-sm'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isMissionCompleted ? '오늘 미션 완료 (+50 XP)' : '5분 훈련 완료 체크'}</span>
          </button>
        </div>
      </div>

      {/* 6. Next Steps & Expert Coaching Connection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Next Training Recommendation */}
        <div className="p-6 rounded-3xl bg-slate-900 text-white flex flex-col justify-between space-y-4 shadow-md">
          <div className="space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Next Step</span>
            <h4 className="text-base font-bold text-white">추천 다음 훈련: AI 실전 역할훈련</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              방금 진단받은 1순위 개선과제를 실제 AI 면접관/상사와의 대화에 즉시 적용해 보세요.
            </p>
          </div>
          <button
            id="jump-to-roleplay-btn"
            onClick={onStartRoleplay}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs shadow-md flex items-center justify-center gap-1.5 transition-transform hover:scale-[1.02]"
          >
            <span>AI 역할훈련으로 바로 실전 연습하기</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 1:1 Expert Coaching Application */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-amber-50 to-amber-100/60 border border-amber-200 flex flex-col justify-between space-y-4 shadow-sm">
          <div className="space-y-2">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Director Coaching</span>
            <h4 className="text-base font-bold text-amber-950">강민정 소장 1:1 심층 코칭 연결</h4>
            <p className="text-xs text-slate-700 leading-relaxed">
              더 깊이 있는 비언어 교정과 1:1 밀착 관찰 피드백이 필요하시다면 라이프스피치 학원 전문 상담을 신청하세요.
            </p>
          </div>
          <button
            id="result-expert-consult-btn"
            onClick={() => onBookConsultation('1:1 보이스 정밀 진단 & 체인지')}
            className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-1.5 transition-colors"
          >
            <Calendar className="w-4 h-4 text-amber-400" />
            <span>전문가 1:1 상담 신청하기</span>
          </button>
        </div>
      </div>
    </div>
  );
};
