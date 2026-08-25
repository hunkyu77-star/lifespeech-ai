import React, { useState } from 'react';
import {
  TrendingUp,
  Flame,
  Award,
  Play,
  Volume2,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  BookOpen,
  Plus,
  Trash2,
  ChevronRight,
  HelpCircle,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import { SAMPLE_GROWTH_HISTORY, SAMPLE_USER } from '../data/mockData';
import { UserProfile } from '../types';

interface GrowthDashboardProps {
  currentUser: UserProfile;
  onStartDiagnosis: () => void;
  onStartRoleplay: () => void;
  onBookConsultation: (courseTitle?: string) => void;
}

export const GrowthDashboard: React.FC<GrowthDashboardProps> = ({
  currentUser,
  onStartDiagnosis,
  onStartRoleplay,
  onBookConsultation,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'comparison' | 'notebook'>('comparison');
  const [playingVideo, setPlayingVideo] = useState<'day1' | 'day7' | null>(null);

  // Custom speech notebook state
  const [savedNotes, setSavedNotes] = useState<
    { id: string; date: string; title: string; sentence: string; tag: string }[]
  >([
    {
      id: 'note-1',
      date: '2026-03-01',
      title: '면접 1분 오프닝 두괄식 공식',
      sentence: '“저의 핵심 역량은 [직무 역량]이며, 대표 사례로 [문제 해결]을 통해 [정량 성과]를 만들었습니다.”',
      tag: '취업면접',
    },
    {
      id: 'note-2',
      date: '2026-03-04',
      title: '갈등 상황 비폭력 대화(NVC) 4단계',
      sentence: '“~한 상황을 보았을 때 제 마음에 ~한 염려가 들었습니다. 다음에는 ~해 주시길 부탁드립니다.”',
      tag: '관계대화',
    },
  ]);

  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteSentence, setNewNoteSentence] = useState('');

  const handleAddNote = () => {
    if (!newNoteTitle.trim() || !newNoteSentence.trim()) return;
    setSavedNotes([
      {
        id: `note-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        title: newNoteTitle.trim(),
        sentence: newNoteSentence.trim(),
        tag: '개인 훈련',
      },
      ...savedNotes,
    ]);
    setNewNoteTitle('');
    setNewNoteSentence('');
  };

  const handleDeleteNote = (id: string) => {
    setSavedNotes(savedNotes.filter((n) => n.id !== id));
  };

  const playSpeechAudio = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = 'ko-KR';
      utt.rate = 0.95;
      window.speechSynthesis.speak(utt);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      {/* 1. Header & Streak Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 text-white shadow-xl border border-slate-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Growth & Habit Tracker</span>
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[11px] font-bold border border-amber-500/30">
              Lv.2 스피치 러너
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            {currentUser.name} 님의 Before & After 성장 기록
          </h2>
          <p className="text-xs text-slate-300">
            총 7일간 매일 5분씩 훈련하여 종합 점수가 <strong className="text-amber-400 font-bold">14점 상승</strong>했습니다.
          </p>
        </div>

        {/* Streak Stats */}
        <div className="flex items-center gap-4 bg-slate-800/80 p-3 rounded-2xl border border-slate-700">
          <div className="flex items-center gap-2 pr-3 border-r border-slate-700">
            <div className="w-9 h-9 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">연속 훈련</span>
              <span className="text-sm font-extrabold text-white">7일째 달성</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">누적 경험치</span>
              <span className="text-sm font-extrabold text-amber-400">350 XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-bold">
        <button
          id="growth-tab-comparison"
          onClick={() => setActiveTab('comparison')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'comparison'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Before vs After 영상/문장 정밀 비교
        </button>
        <button
          id="growth-tab-overview"
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'overview'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          7일간 5대 역량 성장 추이 그래프
        </button>
        <button
          id="growth-tab-notebook"
          onClick={() => setActiveTab('notebook')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'notebook'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          나만의 스피치 노트 ({savedNotes.length})
        </button>
      </div>

      {/* 3. Tab 1: Before vs After Detailed Comparison */}
      {activeTab === 'comparison' && (
        <div className="space-y-6">
          {/* Comparison Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Day 1 (Before) */}
            <div className="bg-white rounded-3xl p-6 border-2 border-rose-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 font-bold text-xs">
                    1일차 최초 진단 (Before)
                  </span>
                  <span className="text-xs text-slate-700">2026.03.01</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-700">종합</span>
                  <span className="text-2xl font-black text-slate-700 ml-1">60점</span>
                </div>
              </div>

              {/* Video Player Mock */}
              <div className="aspect-video bg-slate-900 rounded-2xl relative overflow-hidden flex items-center justify-center border border-slate-700 group">
                <div className="text-center text-slate-400 space-y-2 p-4">
                  <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
                    <Play className="w-5 h-5 ml-0.5" />
                  </div>
                  <span className="text-xs text-slate-300 font-medium block">1일차 녹화 영상 (01:24)</span>
                  <span className="text-[10px] text-rose-400 block">시선 불안정 · 서론 장황</span>
                </div>
              </div>

              {/* Day 1 Metrics Grid */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div>
                  <span className="text-[10px] text-slate-700 block">말 빠르기</span>
                  <span className="font-bold text-rose-700">162 WPM</span>
                  <span className="text-[10px] text-rose-700 block">(매우 빠름)</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-700 block">시선 유지율</span>
                  <span className="font-bold text-rose-700">52%</span>
                  <span className="text-[10px] text-rose-700 block">(불안정)</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-700 block">두괄식 구조</span>
                  <span className="font-bold text-slate-700">미괄식</span>
                  <span className="text-[10px] text-rose-700 block">(결론 마지막)</span>
                </div>
              </div>

              {/* Spoken Text */}
              <div className="space-y-1 text-xs">
                <span className="font-bold text-slate-700 text-[11px] block">발화 스크립트:</span>
                <p className="p-3 bg-rose-50/50 rounded-xl border border-rose-100 text-slate-700 italic leading-relaxed">
                  “제가 학교에서 여러 활동을 했는데 그중에서 팀 프로젝트도 있었고 많은 사람과 함께하면서 다양한 경험을 했습니다...”
                </p>
              </div>
            </div>

            {/* Day 7 (After) */}
            <div className="bg-white rounded-3xl p-6 border-2 border-emerald-300 shadow-md space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>7일차 최신 진단 (After)</span>
                  </span>
                  <span className="text-xs text-slate-700">2026.03.07</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-700">종합</span>
                  <span className="text-2xl font-black text-amber-600 ml-1">74점 (+14)</span>
                </div>
              </div>

              {/* Video Player Mock */}
              <div className="aspect-video bg-slate-900 rounded-2xl relative overflow-hidden flex items-center justify-center border border-slate-700 group">
                <div className="text-center text-slate-400 space-y-2 p-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                    <Play className="w-5 h-5 ml-0.5" />
                  </div>
                  <span className="text-xs text-slate-200 font-medium block">7일차 녹화 영상 (01:15)</span>
                  <span className="text-[10px] text-emerald-400 font-bold block">안정적 시선 · 두괄식 1문장 완성</span>
                </div>
              </div>

              {/* Day 7 Metrics Grid */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs bg-emerald-50/50 p-3 rounded-xl border border-emerald-100">
                <div>
                  <span className="text-[10px] text-slate-700 block">말 빠르기</span>
                  <span className="font-bold text-emerald-800">128 WPM</span>
                  <span className="text-[10px] text-emerald-800 block">(-34 안정화)</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-700 block">시선 유지율</span>
                  <span className="font-bold text-emerald-800">78%</span>
                  <span className="text-[10px] text-emerald-800 block">(+26% 신뢰감)</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-700 block">두괄식 구조</span>
                  <span className="font-bold text-emerald-800">PREP 결론 우선</span>
                  <span className="text-[10px] text-emerald-800 block">(3초 선언)</span>
                </div>
              </div>

              {/* Spoken Text with Audio Play */}
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700 text-[11px]">개선된 발화 스크립트:</span>
                  <button
                    onClick={() =>
                      playSpeechAudio(
                        '저의 가장 큰 강점은 협업 조정 능력입니다. 대학 팀 프로젝트에서 역할 갈등을 조정해 과제를 기한 내 완성했습니다.'
                      )
                    }
                    className="text-amber-800 hover:text-amber-950 font-bold flex items-center gap-1 text-[11px]"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>음성 재생</span>
                  </button>
                </div>
                <p className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-200/80 text-emerald-950 font-semibold leading-relaxed">
                  “저의 가장 큰 강점은 협업 조정 능력입니다. 대학 팀 프로젝트에서 역할 갈등을 조정해 과제를 기한 내 완성했습니다.”
                </p>
              </div>
            </div>
          </div>

          {/* Director Kang Coach Review Card */}
          <div className="p-6 rounded-3xl bg-amber-50/80 border border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center">
                  강
                </span>
                <span className="text-xs font-bold text-amber-900">강민정 소장의 주간 총평</span>
              </div>
              <p className="text-xs text-amber-950 leading-relaxed font-medium">
                “김라이프 님, 1일차에 비해 말끝을 흐리지 않고 첫 문장에서 결론을 자신 있게 선언하는 힘이 눈에 띄게 좋아졌습니다. 이제 문장 사이 1초 쉼(Pause)을 조금만 더 주시면 완벽한 프레젠터가 되실 겁니다.”
              </p>
            </div>

            <button
              onClick={() => onBookConsultation('1:1 심층 코칭')}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shrink-0 transition-colors"
            >
              소장님 1:1 코칭 신청
            </button>
          </div>
        </div>
      )}

      {/* 4. Tab 2: 7-Day Growth Progression Charts */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Score Progression</span>
                <h3 className="text-base font-bold text-slate-900">7일간 종합 점수 및 5대 역량 추이</h3>
              </div>
              <span className="text-xs text-slate-700 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                100점 만점 기준
              </span>
            </div>

            {/* Recharts Area / Line Chart */}
            <div className="w-full h-80 pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={SAMPLE_GROWTH_HISTORY}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#d97706" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#d97706" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                  <YAxis domain={[50, 100]} stroke="#64748b" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Area
                    type="monotone"
                    dataKey="totalScore"
                    name="종합 점수"
                    stroke="#d97706"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorTotal)"
                  />
                  <Line type="monotone" dataKey="voice" name="보이스 전달력" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="message" name="메시지 구조력" stroke="#f97316" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="empathy" name="관계 공감력" stroke="#10b981" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="impression" name="비언어 인상력" stroke="#8b5cf6" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="response" name="상황 대응력" stroke="#06b6d4" strokeWidth={2} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Daily 5-Min Habit Progress Grid */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <span className="text-xs font-bold text-slate-700 block">7일간의 5분 미션 완수 내역</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {[
                { day: 'Day 1', task: '호흡 쉼(Pause) 10회', score: '60점', done: true },
                { day: 'Day 2', task: '두괄식 1문장 선언', score: '62점', done: true },
                { day: 'Day 3', task: '면접 1분 오프닝', score: '65점', done: true },
                { day: 'Day 4', task: '관계 공감 맞장구', score: '67점', done: true },
                { day: 'Day 5', task: '압박 질문 침착 대응', score: '70점', done: true },
                { day: 'Day 6', task: '시선 고정 30초', score: '72점', done: true },
                { day: 'Day 7', task: '실전 모의면접 90초', score: '74점', done: true },
              ].map((item, idx) => (
                <div key={idx} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5 text-center">
                  <span className="text-[10px] font-bold text-slate-500 block">{item.day}</span>
                  <p className="font-bold text-slate-900 text-[11px] leading-tight">{item.task}</p>
                  <span className="text-[11px] font-extrabold text-amber-600 block">{item.score}</span>
                  <div className="flex items-center justify-center text-emerald-600 text-[10px] font-bold gap-1 pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>완료</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. Tab 3: Speech Notebook */}
      {activeTab === 'notebook' && (
        <div className="space-y-6">
          {/* Add Note Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Add to Speech Notebook</span>
            <h3 className="text-base font-bold text-slate-900">나만의 스피치 문장 & 오답노트 저장</h3>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
              <div className="sm:col-span-4">
                <input
                  type="text"
                  value={newNoteTitle}
                  onChange={(e) => setNewNoteTitle(e.target.value)}
                  placeholder="제목 (예: PT 오프닝 훅 문장)"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div className="sm:col-span-6">
                <input
                  type="text"
                  value={newNoteSentence}
                  onChange={(e) => setNewNoteSentence(e.target.value)}
                  placeholder="스크랩할 모범 문장 / 연습 문장"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  onClick={handleAddNote}
                  className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>추가</span>
                </button>
              </div>
            </div>
          </div>

          {/* Notes List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedNotes.map((note) => (
              <div
                key={note.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 font-bold text-[10px] border border-amber-200">
                      {note.tag}
                    </span>
                    <span className="text-[10px] text-slate-400">{note.date}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{note.title}</h4>
                  <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed font-medium">
                    {note.sentence}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                  <button
                    onClick={() => playSpeechAudio(note.sentence)}
                    className="text-amber-800 hover:text-amber-950 font-bold flex items-center gap-1 text-[11px]"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>발화 연습 듣기</span>
                  </button>
                  <button
                    onClick={() => handleDeleteNote(note.id)}
                    className="text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
