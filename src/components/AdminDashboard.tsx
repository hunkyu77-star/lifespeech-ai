import React, { useState } from 'react';
import {
  Settings,
  Users2,
  BookOpen,
  ShieldCheck,
  Sparkles,
  Search,
  Edit3,
  Save,
  CheckCircle2,
  Trash2,
  Plus,
  ArrowRight,
  TrendingUp,
  FileText,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { COACHING_RUBRICS, ROLEPLAY_SCENARIOS, SAMPLE_USER } from '../data/mockData';
import { CoachingRubric, RoleplayScenario } from '../types';

export const AdminDashboard: React.FC = () => {
  const [activeAdminTab, setActiveAdminTab] = useState<'users' | 'rubrics' | 'scenarios' | 'privacy'>('rubrics');

  // Rubrics editable state
  const [rubrics, setRubrics] = useState<CoachingRubric[]>(COACHING_RUBRICS);
  const [selectedRubricIdx, setSelectedRubricIdx] = useState<number>(0);
  const [isRubricSaved, setIsRubricSaved] = useState<boolean>(false);

  // Scenarios editable state
  const [scenarios, setScenarios] = useState<RoleplayScenario[]>(ROLEPLAY_SCENARIOS);
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState<number>(0);
  const [isScenarioSaved, setIsScenarioSaved] = useState<boolean>(false);

  // Sample User list
  const [usersList, setUsersList] = useState([
    {
      id: SAMPLE_USER.id,
      name: SAMPLE_USER.name,
      email: SAMPLE_USER.email,
      goal: '취업·이직 면접',
      streak: 7,
      score: 74,
      sessionsCount: 14,
      saveMode: '성장 비교용 저장',
      consentAi: '미동의 (기본)',
    },
    {
      id: 'user-2',
      name: '박팀장',
      email: 'park_lead@example.com',
      goal: '조직소통·리더십',
      streak: 4,
      score: 82,
      sessionsCount: 8,
      saveMode: '즉시 파기 모드',
      consentAi: '동의',
    },
    {
      id: 'user-3',
      name: '이창업',
      email: 'lee_startup@example.com',
      goal: '발표·PT·IR',
      streak: 12,
      score: 88,
      sessionsCount: 22,
      saveMode: '성장 비교용 저장',
      consentAi: '미동의 (기본)',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const handleSaveRubric = () => {
    setIsRubricSaved(true);
    setTimeout(() => setIsRubricSaved(false), 2500);
  };

  const handleSaveScenario = () => {
    setIsScenarioSaved(true);
    setTimeout(() => setIsScenarioSaved(false), 2500);
  };

  const currentRubric = rubrics[selectedRubricIdx];
  const currentScenario = scenarios[selectedScenarioIdx];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 text-white shadow-xl border border-slate-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Administrator Portal</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[11px] font-semibold border border-slate-700">
              RAG 지식 베이스 & 코칭 관리
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            라이프스피치 교육 운영 및 프롬프트 관리 포털
          </h2>
          <p className="text-xs text-slate-300">
            강민정 소장의 사람 중심 스피치 루브릭, 롤플레잉 페르소나, 수강생 데이터 정책을 통합 관리합니다.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-slate-800 p-3 rounded-2xl border border-slate-700 text-xs">
          <div className="text-center px-2 border-r border-slate-700">
            <span className="text-slate-400 block text-[10px]">등록 수강생</span>
            <span className="font-extrabold text-white text-sm">3명</span>
          </div>
          <div className="text-center px-2">
            <span className="text-slate-400 block text-[10px]">AI 진단 완료</span>
            <span className="font-extrabold text-amber-400 text-sm">44회</span>
          </div>
        </div>
      </div>

      {/* 2. Admin Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-bold overflow-x-auto">
        <button
          id="admin-tab-rubrics"
          onClick={() => setActiveAdminTab('rubrics')}
          className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
            activeAdminTab === 'rubrics'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          5대 역량 코칭 루브릭 (RAG 프롬프트)
        </button>
        <button
          id="admin-tab-scenarios"
          onClick={() => setActiveAdminTab('scenarios')}
          className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
            activeAdminTab === 'scenarios'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          10대 롤플레잉 시나리오 프롬프트
        </button>
        <button
          id="admin-tab-users"
          onClick={() => setActiveAdminTab('users')}
          className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
            activeAdminTab === 'users'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          수강생 및 진단 이력 관리
        </button>
        <button
          id="admin-tab-privacy"
          onClick={() => setActiveAdminTab('privacy')}
          className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
            activeAdminTab === 'privacy'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          개인정보 파기 & 감사 로그
        </button>
      </div>

      {/* 3. Tab: 5-Competency Rubrics */}
      {activeAdminTab === 'rubrics' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Rubric Selector (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3">
            <span className="text-xs font-bold text-slate-700 block">5대 역량 항목 선택</span>
            <div className="space-y-2">
              {rubrics.map((r, idx) => {
                const isSelected = selectedRubricIdx === idx;
                return (
                  <div
                    key={r.id}
                    onClick={() => setSelectedRubricIdx(idx)}
                    className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all ${
                      isSelected
                        ? 'border-amber-600 bg-amber-50/70 font-bold text-amber-950 shadow-xs'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>0{idx + 1}. {r.competencyName}</span>
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rubric Editor (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Rubric Knowledge Base</span>
                <h3 className="text-lg font-bold text-slate-900">{currentRubric.competencyName} 평가 기준</h3>
              </div>

              <button
                onClick={handleSaveRubric}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  isRubricSaved
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm'
                }`}
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isRubricSaved ? '수정 사항 저장 완료!' : '기준 저장'}</span>
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">역량 정의 (Definition)</label>
                <textarea
                  rows={2}
                  value={currentRubric.definition}
                  onChange={(e) => {
                    const updated = [...rubrics];
                    updated[selectedRubricIdx].definition = e.target.value;
                    setRubrics(updated);
                  }}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>

              {/* Behavior Levels */}
              <div className="space-y-2">
                <label className="block font-bold text-slate-700">1~5단계 행동 지표</label>
                {Object.entries(currentRubric.behaviorLevels).map(([lvlKey, text]) => (
                  <div key={lvlKey} className="flex items-center gap-2">
                    <span className="w-16 font-bold text-amber-800 text-[11px] shrink-0">Level {lvlKey}</span>
                    <input
                      type="text"
                      value={text}
                      onChange={(e) => {
                        const updated = [...rubrics];
                        (updated[selectedRubricIdx].behaviorLevels as any)[lvlKey] = e.target.value;
                        setRubrics(updated);
                      }}
                      className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none"
                    />
                  </div>
                ))}
              </div>

              {/* Good & Improve Examples */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-emerald-800 mb-1">모범 사례 (Good Example)</label>
                  <textarea
                    rows={2}
                    value={currentRubric.goodExample}
                    onChange={(e) => {
                      const updated = [...rubrics];
                      updated[selectedRubricIdx].goodExample = e.target.value;
                      setRubrics(updated);
                    }}
                    className="w-full px-3 py-1.5 rounded-xl border border-emerald-300 text-xs bg-emerald-50/30 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-rose-800 mb-1">개선 필요 사례 (Improve Example)</label>
                  <textarea
                    rows={2}
                    value={currentRubric.improveExample}
                    onChange={(e) => {
                      const updated = [...rubrics];
                      updated[selectedRubricIdx].improveExample = e.target.value;
                      setRubrics(updated);
                    }}
                    className="w-full px-3 py-1.5 rounded-xl border border-rose-300 text-xs bg-rose-50/30 focus:outline-none"
                  />
                </div>
              </div>

              {/* Director Kang Quote */}
              <div>
                <label className="block font-bold text-amber-900 mb-1">강민정 소장의 코칭 한마디</label>
                <textarea
                  rows={2}
                  value={currentRubric.directorCoachingQuote}
                  onChange={(e) => {
                    const updated = [...rubrics];
                    updated[selectedRubricIdx].directorCoachingQuote = e.target.value;
                    setRubrics(updated);
                  }}
                  className="w-full px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50/40 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Tab: Scenarios */}
      {activeAdminTab === 'scenarios' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Scenario List (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3 max-h-[500px] overflow-y-auto">
            <span className="text-xs font-bold text-slate-700 block">10대 롤플레잉 시나리오</span>
            <div className="space-y-2">
              {scenarios.map((sc, idx) => {
                const isSelected = selectedScenarioIdx === idx;
                return (
                  <div
                    key={sc.id}
                    onClick={() => setSelectedScenarioIdx(idx)}
                    className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all ${
                      isSelected
                        ? 'border-amber-600 bg-amber-50/70 font-bold text-amber-950 shadow-xs'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{sc.name}</span>
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Scenario Editor (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Scenario Prompt</span>
                <h3 className="text-lg font-bold text-slate-900">{currentScenario.name}</h3>
              </div>

              <button
                onClick={handleSaveScenario}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  isScenarioSaved
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm'
                }`}
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isScenarioSaved ? '시나리오 저장 완료!' : '프롬프트 저장'}</span>
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">시나리오 이름</label>
                  <input
                    type="text"
                    value={currentScenario.name}
                    onChange={(e) => {
                      const updated = [...scenarios];
                      updated[selectedScenarioIdx].name = e.target.value;
                      setScenarios(updated);
                    }}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">페르소나 직책/역할</label>
                  <input
                    type="text"
                    value={currentScenario.roleTitle}
                    onChange={(e) => {
                      const updated = [...scenarios];
                      updated[selectedScenarioIdx].roleTitle = e.target.value;
                      setScenarios(updated);
                    }}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">상황 맥락 (Scenario Description)</label>
                <textarea
                  rows={2}
                  value={currentScenario.scenarioDescription}
                  onChange={(e) => {
                    const updated = [...scenarios];
                    updated[selectedScenarioIdx].scenarioDescription = e.target.value;
                    setScenarios(updated);
                  }}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">기본 시스템 프롬프트 (Default Prompt)</label>
                <textarea
                  rows={2}
                  value={currentScenario.defaultPrompt}
                  onChange={(e) => {
                    const updated = [...scenarios];
                    updated[selectedScenarioIdx].defaultPrompt = e.target.value;
                    setScenarios(updated);
                  }}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>

              {/* Difficulty Tone */}
              <div className="space-y-2">
                <label className="block font-bold text-slate-700">난이도별 페르소나 태도</label>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-16 font-bold text-slate-600 text-[11px]">초급</span>
                    <input
                      type="text"
                      value={currentScenario.difficultyLevels.beginner.temperament}
                      onChange={(e) => {
                        const updated = [...scenarios];
                        updated[selectedScenarioIdx].difficultyLevels.beginner.temperament = e.target.value;
                        setScenarios(updated);
                      }}
                      className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-16 font-bold text-slate-600 text-[11px]">중급</span>
                    <input
                      type="text"
                      value={currentScenario.difficultyLevels.realistic.temperament}
                      onChange={(e) => {
                        const updated = [...scenarios];
                        updated[selectedScenarioIdx].difficultyLevels.realistic.temperament = e.target.value;
                        setScenarios(updated);
                      }}
                      className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-16 font-bold text-slate-600 text-[11px]">고급</span>
                    <input
                      type="text"
                      value={currentScenario.difficultyLevels.pressure.temperament}
                      onChange={(e) => {
                        const updated = [...scenarios];
                        updated[selectedScenarioIdx].difficultyLevels.pressure.temperament = e.target.value;
                        setScenarios(updated);
                      }}
                      className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Tab: Users */}
      {activeAdminTab === 'users' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">등록 수강생 및 진단 통계</h3>
              <p className="text-xs text-slate-700">수강생의 훈련 스트릭 및 데이터 보관 정책 현황</p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-600 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="수강생 이름/이메일 검색"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-y border-slate-200 text-slate-700 font-bold">
                <tr>
                  <th className="p-3">수강생</th>
                  <th className="p-3">훈련 목표</th>
                  <th className="p-3">연속 스트릭</th>
                  <th className="p-3">최근 종합점수</th>
                  <th className="p-3">누적 진단</th>
                  <th className="p-3">데이터 모드</th>
                  <th className="p-3">AI 학습 동의</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {usersList.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/70">
                    <td className="p-3 font-bold text-slate-900">
                      <div>{u.name}</div>
                      <div className="text-[10px] text-slate-700 font-normal">{u.email}</div>
                    </td>
                    <td className="p-3 text-slate-700">{u.goal}</td>
                    <td className="p-3 text-amber-700 font-bold">{u.streak}일 연속</td>
                    <td className="p-3 text-slate-900 font-extrabold">{u.score}점</td>
                    <td className="p-3 text-slate-700">{u.sessionsCount}회</td>
                    <td className="p-3 text-slate-700">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-[11px]">{u.saveMode}</span>
                    </td>
                    <td className="p-3 text-slate-700">{u.consentAi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 6. Tab: Privacy & Audit */}
      {activeAdminTab === 'privacy' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Compliance & Audit</span>
            <h3 className="text-lg font-bold text-slate-900">개인정보 파기 및 컴플라이언스 로그</h3>
            <p className="text-xs text-slate-700">
              분석 즉시 파기 모드 선택 사용자 및 원본 음성/영상 데이터의 영구 파기 트랜잭션 기록입니다.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            {[
              { time: '2026-03-07 14:22:01', action: '임시 음성 버퍼(16kHz PCM) 분석 직후 영구 파기', status: 'COMPLIANT (파기완료)' },
              { time: '2026-03-07 13:05:44', action: '사용자 요청: 90초 비디오 프레임 메타데이터 삭제', status: 'COMPLIANT (파기완료)' },
              { time: '2026-03-06 18:40:12', action: '익명 비식별화 배치 작업 수행 (개인식별정보 100% 분리)', status: 'VERIFIED (인증)' },
            ].map((log, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-[10px] text-slate-700 block font-mono">{log.time}</span>
                  <p className="text-slate-800 font-medium">{log.action}</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
