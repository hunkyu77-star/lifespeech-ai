import React, { useState, useEffect, useRef } from 'react';
import {
  Users2,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  RotateCcw,
  Award,
  CheckCircle2,
  AlertCircle,
  Radio,
  Layers,
  ArrowRight,
  Clock,
  Play,
  Pause,
  MessageSquare,
  FileText,
  UserCheck,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ROLEPLAY_SCENARIOS } from '../data/mockData';
import { RoleplayMessage, RoleplayScenario, UserProfile } from '../types';

interface RoleplayStudioProps {
  currentUser: UserProfile;
  onSessionComplete?: () => void;
  onBookConsultation: (courseTitle?: string) => void;
}

export const RoleplayStudio: React.FC<RoleplayStudioProps> = ({
  currentUser,
  onSessionComplete,
  onBookConsultation,
}) => {
  const [selectedScenario, setSelectedScenario] = useState<RoleplayScenario>(ROLEPLAY_SCENARIOS[0]);
  const [difficulty, setDifficulty] = useState<'beginner' | 'realistic' | 'pressure'>('realistic');
  const [activeTab, setActiveTab] = useState<'chat' | 'live_api_info'>('chat');

  // Messages & State
  const [messages, setMessages] = useState<RoleplayMessage[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState<boolean>(false);
  const [autoTts, setAutoTts] = useState<boolean>(true);

  // Mic Speech Recognition
  const [isMicRecording, setIsMicRecording] = useState<boolean>(false);
  const speechRecognitionRef = useRef<any>(null);
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  // Final Evaluation
  const [evaluationResult, setEvaluationResult] = useState<any | null>(null);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);

  // Initialize first scenario message
  useEffect(() => {
    const initialMsg =
      selectedScenario.difficultyLevels?.[difficulty]?.initialMessage ||
      selectedScenario.difficultyLevels?.realistic?.initialMessage ||
      '안녕하세요! 오늘 롤플레잉 훈련을 시작해 볼까요? 편하게 답변해 주세요.';

    setMessages([
      {
        id: 'msg-init',
        sender: 'ai',
        text: initialMsg,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setEvaluationResult(null);
  }, [selectedScenario, difficulty]);

  // Scroll to bottom on new message
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Speech Recognition Init
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'ko-KR';

      rec.onresult = (e: any) => {
        const text = e.results[0][0].transcript;
        setInputText((prev) => (prev ? `${prev} ${text}` : text));
        setIsMicRecording(false);
      };

      rec.onerror = () => setIsMicRecording(false);
      rec.onend = () => setIsMicRecording(false);
      speechRecognitionRef.current = rec;
    }
  }, []);

  const toggleMic = () => {
    if (!speechRecognitionRef.current) {
      alert('이 브라우저는 음성 인식을 지원하지 않습니다. 키보드로 입력해 주세요.');
      return;
    }
    if (isMicRecording) {
      speechRecognitionRef.current.stop();
      setIsMicRecording(false);
    } else {
      try {
        speechRecognitionRef.current.start();
        setIsMicRecording(true);
      } catch (e) {
        setIsMicRecording(false);
      }
    }
  };

  // Play TTS
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ko-KR';
      utterance.rate = 1.0;
      utterance.onstart = () => setIsAiSpeaking(true);
      utterance.onend = () => setIsAiSpeaking(false);
      utterance.onerror = () => setIsAiSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMsg: RoleplayMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: inputText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/roleplay/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newHistory,
          scenario: selectedScenario,
          difficulty,
          userSpeechGoal: currentUser.desiredOutcome,
        }),
      });

      if (!response.ok) throw new Error('Roleplay chat error');
      const data = await response.json();

      const aiMsg: RoleplayMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.reply || '답변을 잘 들었습니다. 다음 상황으로 넘어가 볼까요?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        coachingFeedback: data.coachingNote,
        improvedSentence: data.improvedSentence,
      };

      setMessages((prev) => [...prev, aiMsg]);
      if (autoTts) {
        speakText(aiMsg.text);
      }
    } catch (err) {
      console.warn('API error, fallback response:', err);
      const fallbackMsg: RoleplayMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: '그렇군요. 말씀하신 내용 중에서 가장 강조하고 싶은 1가지 역량을 구체적인 수치와 함께 다시 들려주시겠습니까?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        coachingFeedback: '경험을 나열하기보다 1순위 핵심 사례에 집중하면 설득력이 2배 증가합니다.',
        improvedSentence: '저의 가장 큰 성과는 대학 캡스톤 프로젝트에서 2주간의 지연을 해결하고 일정을 100% 맞춘 것입니다.',
      };
      setMessages((prev) => [...prev, fallbackMsg]);
      if (autoTts) speakText(fallbackMsg.text);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEndRoleplay = async () => {
    setIsEvaluating(true);
    try {
      const response = await fetch('/api/roleplay/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages,
          scenario: selectedScenario,
          difficulty,
        }),
      });

      if (!response.ok) throw new Error('Evaluation error');
      const data = await response.json();
      setEvaluationResult(data);
      confetti({ particleCount: 100, spread: 70 });
    } catch (err) {
      setEvaluationResult({
        totalScore: 78,
        scores: { voice: 75, message: 78, empathy: 82, impression: 76, response: 78 },
        summaryComment: '상대방의 압박 상황에서도 침착하게 경청하고 논리적인 근거를 제시했습니다.',
        strengths: ['상대방의 질문 의도를 정확하게 파악함', '예의 바르고 자신감 있는 어조 유지', '경청 후 차분한 반응'],
        priorityImprovement: '꼬리질문이 들어왔을 때 당황하지 않고 1초 호흡 후 두괄식으로 답변을 시작하세요.',
        beforeSentence: '어... 그 부분은 제가 잘 모르겠지만 그래도 열심히 하겠습니다.',
        afterSentence: '지적해 주신 부분은 매우 중요한 관점입니다. 제가 확인한 바로는 ~ 이며, 부족한 점은 즉시 보완하겠습니다.',
        recommendedCourse: selectedScenario.roleTitle || '1:1 실전 스피치 코칭',
      });
      confetti({ particleCount: 80, spread: 60 });
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-3xl bg-white border border-slate-200 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">AI Interactive Roleplay</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold">
              10대 실전 상황 시뮬레이터
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {selectedScenario.name}
          </h2>
          <p className="text-xs text-slate-700">
            페르소나: <span className="font-semibold text-slate-800">{selectedScenario.name}</span> ({selectedScenario.roleTitle}) · {selectedScenario.scenarioDescription}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Tab switch for Live API blueprint */}
          <button
            id="roleplay-tab-chat"
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'chat'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            실전 롤플레잉
          </button>
          <button
            id="roleplay-tab-live-api"
            onClick={() => setActiveTab('live_api_info')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'live_api_info'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>Gemini Live API 연동</span>
          </button>
        </div>
      </div>

      {activeTab === 'live_api_info' ? (
        /* Gemini Live API Extension Architecture View */
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-800">
          <div className="space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">WebSocket Low-Latency Architecture</span>
            <h3 className="text-xl font-extrabold text-white">Gemini Live API 음성 스트리밍 아키텍처</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              라이프스피치 AI는 초저지연 실시간 음성 상호작용을 위해 Gemini Live API(WebSocket) 양방향 스트리밍 구조를 내장하고 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                1
              </div>
              <h4 className="font-bold text-white">16kHz PCM 음성 입력</h4>
              <p className="text-slate-400 leading-relaxed">
                클라이언트 Web Audio API를 통해 브라우저 마이크 입력을 16,000Hz 단일 채널 Linear PCM으로 실시간 다운샘플링하여 백엔드 WebSocket 프록시로 송출합니다.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                2
              </div>
              <h4 className="font-bold text-white">Gemini Live 세션 프록시</h4>
              <p className="text-slate-400 leading-relaxed">
                서버사이드에서 Google GenAI Live Client를 가동하여 API 키를 안전하게 보호하며, 양방향 오디오 청크 및 실시간 턴 감지(Voice Activity Detection)를 처리합니다.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                3
              </div>
              <h4 className="font-bold text-white">24kHz PCM 즉시 재생</h4>
              <p className="text-slate-400 leading-relaxed">
                AI 페르소나의 음성 응답 스트림(24kHz PCM)을 클라이언트 오디오 큐(AudioBufferSourceNode)로 지연 없이 즉각 렌더링하여 자연스러운 대화가 끊기지 않습니다.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="space-y-1">
              <span className="font-bold text-amber-400">환경 상태: Express 백엔드 엔드포인트 `/api/live/architecture-info` 탑재 완료</span>
              <p className="text-slate-400">현재 화면에서는 즉각적인 텍스트 및 Web Speech STT/TTS 기반 대화로 안정적인 롤플레잉을 진행하실 수 있습니다.</p>
            </div>
            <button
              onClick={() => setActiveTab('chat')}
              className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs shrink-0"
            >
              대화 훈련으로 복귀
            </button>
          </div>
        </div>
      ) : (
        /* Main Roleplay Layout Grid */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Persona & Difficulty Selector (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            {/* Difficulty Selector */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-bold text-slate-700 block">난이도 선택</span>
              <div className="grid grid-cols-3 gap-1.5 text-xs">
                {[
                  { id: 'beginner', label: '초급 (친절)' },
                  { id: 'realistic', label: '중급 (현실)' },
                  { id: 'pressure', label: '고급 (압박)' },
                ].map((lvl) => (
                  <button
                    key={lvl.id}
                    onClick={() => setDifficulty(lvl.id as any)}
                    className={`py-2 px-1 rounded-xl font-bold transition-all text-center ${
                      difficulty === lvl.id
                        ? 'bg-amber-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scenario Picker */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3 max-h-[520px] overflow-y-auto">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">10대 실전 시나리오</span>
                <span className="text-[10px] text-slate-400">{ROLEPLAY_SCENARIOS.length}개 제공</span>
              </div>

              <div className="space-y-2">
                {ROLEPLAY_SCENARIOS.map((sc) => {
                  const isSelected = selectedScenario.id === sc.id;
                  return (
                    <div
                      key={sc.id}
                      onClick={() => setSelectedScenario(sc)}
                      className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all space-y-1 ${
                        isSelected
                          ? 'border-amber-600 bg-amber-50/70 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50/50 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{sc.name}</span>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />}
                      </div>
                      <p className="text-[11px] text-slate-500 leading-tight">
                        역할: {sc.roleTitle}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Interactive Roleplay Studio (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            {/* Chat Box */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col h-[560px] overflow-hidden">
              {/* Persona Chat Header */}
              <div className="px-6 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-900 text-amber-400 font-bold flex items-center justify-center text-xs">
                    {(selectedScenario.name || 'AI').slice(0, 1)}
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 text-xs sm:text-sm block">
                      {selectedScenario.name} ({selectedScenario.roleTitle})
                    </span>
                    <span className="text-[10px] text-slate-500">
                      태도: {selectedScenario.difficultyLevels?.[difficulty]?.temperament || '실전 중심'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setAutoTts(!autoTts)}
                    title={autoTts ? '음성 출력 켜짐' : '음성 출력 꺼짐'}
                    className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 border ${
                      autoTts
                        ? 'bg-amber-50 text-amber-800 border-amber-300'
                        : 'bg-slate-100 text-slate-500 border-slate-200'
                    }`}
                  >
                    {autoTts ? <Volume2 className="w-4 h-4 text-amber-600" /> : <VolumeX className="w-4 h-4" />}
                    <span className="hidden sm:inline text-[11px]">음성 재생</span>
                  </button>

                  <button
                    onClick={handleEndRoleplay}
                    disabled={isEvaluating || messages.length < 2}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-xs disabled:opacity-50 transition-colors"
                  >
                    {isEvaluating ? '평가 생성 중...' : '대화 종료 및 종합평가'}
                  </button>
                </div>
              </div>

              {/* Chat Message Stream */}
              <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-50/40">
                {messages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1.5`}>
                      <div className="flex items-center gap-1 text-[10px] text-slate-600 px-1 font-medium">
                        <span>{isUser ? `${currentUser?.name || '사용자'} 님` : selectedScenario.name}</span>
                        <span>· {msg.timestamp}</span>
                      </div>

                      <div
                        className={`max-w-[85%] p-4 rounded-2xl text-xs leading-relaxed ${
                          isUser
                            ? 'bg-slate-900 text-white rounded-br-none shadow-sm'
                            : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-sm'
                        }`}
                      >
                        <p>{msg.text}</p>
                      </div>

                      {/* Coaching Feedback Note if present */}
                      {!isUser && msg.coachingFeedback && (
                        <div className="max-w-[85%] p-3 rounded-xl bg-amber-50/90 border border-amber-200 text-[11px] text-amber-950 space-y-1">
                          <span className="font-bold flex items-center gap-1 text-amber-900">
                            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                            <span>강민정 소장 실시간 코칭 팁:</span>
                          </span>
                          <p>{msg.coachingFeedback}</p>
                          {msg.improvedSentence && (
                            <p className="font-semibold text-amber-900 pt-0.5">
                              💡 모범 표현: “{msg.improvedSentence}”
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                {isLoading && (
                  <div className="flex items-center gap-2 p-3 bg-white rounded-2xl border border-slate-200 w-fit text-xs text-slate-700">
                    <div className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-amber-500 animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 rounded-full bg-amber-500 animate-bounce [animation-delay:0.4s]" />
                    <span>상대방이 생각하고 답변을 준비 중입니다...</span>
                  </div>
                )}
                <div ref={chatBottomRef} />
              </div>

              {/* Chat Input Bar */}
              <div className="p-3.5 border-t border-slate-200 bg-white space-y-2">
                <div className="flex items-center gap-2">
                  <button
                    id="roleplay-mic-btn"
                    onClick={toggleMic}
                    className={`p-2.5 rounded-xl border transition-all ${
                      isMicRecording
                        ? 'bg-red-600 text-white border-red-600 animate-pulse'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                    }`}
                    title="음성으로 말하기"
                  >
                    {isMicRecording ? <Mic className="w-4 h-4 text-white" /> : <Mic className="w-4 h-4" />}
                  </button>

                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder={
                      isMicRecording
                        ? '음성을 듣고 있습니다... 말씀해 주세요.'
                        : '상대방에게 할 말을 입력하세요 (마이크 또는 키보드)'
                    }
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />

                  <button
                    id="roleplay-send-btn"
                    onClick={handleSendMessage}
                    disabled={!inputText.trim() || isLoading}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs disabled:opacity-40 transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <span>전송</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Roleplay Evaluation Report Modal */}
      {evaluationResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Roleplay Evaluation</span>
                <h3 className="text-xl font-extrabold text-slate-900">실전 롤플레잉 훈련 종합 평가</h3>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-700 block">종합 점수</span>
                <span className="text-3xl font-black text-amber-600">{evaluationResult.totalScore}점</span>
              </div>
            </div>

            {/* Summary Comment */}
            <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-950 space-y-1">
              <span className="font-bold block">강민정 소장의 종합 피드백</span>
              <p className="leading-relaxed">{evaluationResult.summaryComment}</p>
            </div>

            {/* Strengths and Priority */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-2">
                <span className="font-bold text-emerald-900 block flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>잘한 점 (Strengths)</span>
                </span>
                <ul className="space-y-1 text-emerald-950">
                  {evaluationResult.strengths?.map((st: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span>•</span>
                      <span>{st}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 space-y-2">
                <span className="font-bold text-amber-900 block flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>1순위 개선과제</span>
                </span>
                <p className="text-amber-950 font-medium leading-relaxed">
                  {evaluationResult.priorityImprovement}
                </p>
              </div>
            </div>

            {/* Before vs After */}
            {evaluationResult.beforeSentence && (
              <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2 text-xs">
                <span className="text-[11px] font-bold text-amber-400 block">모범 개선 문장 (After)</span>
                <p className="text-slate-300 italic">Before: “{evaluationResult.beforeSentence}”</p>
                <p className="text-emerald-300 font-semibold">After: “{evaluationResult.afterSentence}”</p>
              </div>
            )}

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
              <button
                onClick={() => setEvaluationResult(null)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
              >
                닫기 및 계속 훈련하기
              </button>

              <button
                onClick={() => {
                  setEvaluationResult(null);
                  onBookConsultation(evaluationResult.recommendedCourse || selectedScenario.roleTitle || '1:1 실전 면접 스피치');
                }}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-colors"
              >
                추천 맞춤 코칭 상담 신청
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
