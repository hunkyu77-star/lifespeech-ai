import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  FileText,
  Clock,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  ChevronRight,
  Eye,
  EyeOff,
  Volume2,
} from 'lucide-react';
import { DiagnosisSession, UserProfile } from '../types';
import { SAMPLE_DIAGNOSIS_DAY7 } from '../data/mockData';

interface DiagnosisStudioProps {
  currentUser: UserProfile;
  onDiagnosisComplete: (result: DiagnosisSession) => void;
  onOpenPrivacyModal: () => void;
}

export const DiagnosisStudio: React.FC<DiagnosisStudioProps> = ({
  currentUser,
  onDiagnosisComplete,
  onOpenPrivacyModal,
}) => {
  // Topics by Goal
  const topicPresets: Record<string, string[]> = {
    interview: [
      '1분 자기소개 및 핵심 직무 강점',
      '팀 프로젝트 시 발생한 갈등을 해결한 경험',
      '실패했던 경험과 이를 통해 배운 점',
      '우리 회사에 반드시 입사해야 하는 이유',
    ],
    presentation: [
      '신규 프로젝트 핵심 아이디어 1분 브리핑',
      '경쟁사 대비 우리 서비스의 결정적 차별점',
      '투자자를 설득하는 3분 엘리베이터 피치',
    ],
    workplace: [
      '상사에게 긴급 이슈 및 해결 방안 1분 보고',
      '타 부서와의 협업 일정 조율 및 R&R 협의',
      '팀원에게 동기부여와 건설적 피드백 전하기',
    ],
    customer_service: [
      '배송 지연으로 화가 난 고객에게 정중한 사과와 해결책 안내',
      '제품 환불 규정을 고객의 입장에서 납득시키는 화법',
    ],
    relationship: [
      '서운했던 마음을 비난 없이 솔직하게 털어놓는 대화',
      '상대방의 요청을 정중하고 단호하게 거절하는 연습',
    ],
  };

  const defaultTopics = topicPresets[currentUser.trainingGoal] || topicPresets.interview;
  const [selectedTopic, setSelectedTopic] = useState<string>(defaultTopics[0]);
  const [customTopic, setCustomTopic] = useState<string>('');
  const [isCustomTopicActive, setIsCustomTopicActive] = useState<boolean>(false);

  // Teleprompter / Script state
  const [showScript, setShowScript] = useState<boolean>(false);
  const [scriptText, setScriptText] = useState<string>(
    '안녕하십니까. 지원자 OOO입니다. 저의 핵심 역량은 [핵심 역량 1개]입니다. 이를 증명할 수 있는 대표적인 경험으로 [구체적 사례]가 있습니다. 당시 [문제 상황]이 발생했을 때 저는 [나의 구체적 행동]을 통해 [정량적 성과]를 달성했습니다. 입사 후에도 이러한 강점으로 회사에 기여하겠습니다.'
  );

  // Audio/Video modes
  const [isCameraActive, setIsCameraActive] = useState<boolean>(true);
  const [isMicActive, setIsMicActive] = useState<boolean>(true);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [permissionError, setPermissionError] = useState<string | null>(null);

  // Recording State
  const [recordingStatus, setRecordingStatus] = useState<'idle' | 'recording' | 'paused' | 'analyzing'>('idle');
  const [timeRemaining, setTimeRemaining] = useState<number>(90); // 90 seconds
  const [audioLevel, setAudioLevel] = useState<number>(0);
  const [transcript, setTranscript] = useState<string>('');
  const [analyzingStep, setAnalyzingStep] = useState<number>(0);

  // Refs for Media & Streams
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const speechRecognitionRef = useRef<any>(null);

  // Initialize Media on mount or camera toggle
  useEffect(() => {
    let active = true;

    async function initMedia() {
      try {
        if (!isCameraActive && !isMicActive) {
          if (mediaStreamRef.current) {
            mediaStreamRef.current.getTracks().forEach((t) => t.stop());
            mediaStreamRef.current = null;
          }
          return;
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          video: isCameraActive ? { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' } : false,
          audio: isMicActive ? { echoCancellation: true, noiseSuppression: true } : false,
        });

        if (!active) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        mediaStreamRef.current = stream;
        setHasPermission(true);
        setPermissionError(null);

        if (videoRef.current && isCameraActive) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }

        // Web Audio API volume analyser
        if (isMicActive) {
          const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
          if (AudioContextClass) {
            const audioCtx = new AudioContextClass();
            audioContextRef.current = audioCtx;
            const source = audioCtx.createMediaStreamSource(stream);
            const analyser = audioCtx.createAnalyser();
            analyser.fftSize = 256;
            source.connect(analyser);
            analyserRef.current = analyser;

            const bufferLength = analyser.frequencyBinCount;
            const dataArray = new Uint8Array(bufferLength);

            const updateAudioLevel = () => {
              if (analyserRef.current) {
                analyserRef.current.getByteFrequencyData(dataArray);
                let sum = 0;
                for (let i = 0; i < bufferLength; i++) {
                  sum += dataArray[i];
                }
                const avg = sum / bufferLength;
                setAudioLevel(Math.min(100, Math.round((avg / 128) * 100)));
              }
              animationFrameRef.current = requestAnimationFrame(updateAudioLevel);
            };
            updateAudioLevel();
          }
        }
      } catch (err: any) {
        console.warn('Media devices permission denied or unavailable:', err);
        setHasPermission(false);
        setPermissionError('카메라/마이크 권한이 허용되지 않았습니다. 권한을 허용하시거나 샘플 모드로 체험하실 수 있습니다.');
      }
    }

    initMedia();

    return () => {
      active = false;
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close().catch(() => {});
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isCameraActive, isMicActive]);

  // Setup Web Speech API for real-time speech recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'ko-KR';

      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = 0; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        if (currentTranscript) {
          setTranscript(currentTranscript);
        }
      };

      recognition.onerror = (e: any) => {
        console.warn('Speech recognition event:', e.error);
      };

      speechRecognitionRef.current = recognition;
    }
  }, []);

  // Timer countdown
  useEffect(() => {
    if (recordingStatus === 'recording') {
      timerIntervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleStopRecording();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    }

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [recordingStatus]);

  const handleStartRecording = () => {
    setTranscript('');
    setTimeRemaining(90);
    setRecordingStatus('recording');

    if (speechRecognitionRef.current) {
      try {
        speechRecognitionRef.current.start();
      } catch (e) {
        // Already started
      }
    }
  };

  const handlePauseResume = () => {
    if (recordingStatus === 'recording') {
      setRecordingStatus('paused');
      if (speechRecognitionRef.current) {
        speechRecognitionRef.current.stop();
      }
    } else if (recordingStatus === 'paused') {
      setRecordingStatus('recording');
      if (speechRecognitionRef.current) {
        try {
          speechRecognitionRef.current.start();
        } catch (e) {}
      }
    }
  };

  const handleStopRecording = async () => {
    if (speechRecognitionRef.current) {
      speechRecognitionRef.current.stop();
    }
    setRecordingStatus('analyzing');

    // Multi-step analysis loading sequence
    setAnalyzingStep(1);
    await new Promise((r) => setTimeout(r, 900));
    setAnalyzingStep(2);
    await new Promise((r) => setTimeout(r, 900));
    setAnalyzingStep(3);

    const actualTopic = isCustomTopicActive ? customTopic || '자유 스피치' : selectedTopic;
    const finalTranscript =
      transcript.trim() ||
      '안녕하십니까. 지원자 김라이프입니다. 저의 핵심 경쟁력은 팀의 목표를 하나로 묶는 ‘공감 기반 조율 능력’입니다. 대학 시절 캡스톤 프로젝트에서 일정 지연과 갈등이 발생했을 때, 1:1 경청 시간을 갖고 역할을 재배치하여 우수상을 수상했습니다.';

    try {
      const response = await fetch('/api/speech/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: finalTranscript,
          topicTitle: actualTopic,
          trainingGoal: currentUser.trainingGoal,
          durationSeconds: 90 - timeRemaining,
          mode: isCameraActive ? 'camera_and_audio' : 'audio_only',
        }),
      });

      if (!response.ok) throw new Error('Diagnosis request failed');
      const data = await response.json();

      const completeResult: DiagnosisSession = {
        id: `diag-${Date.now()}`,
        userId: currentUser.id,
        topicTitle: actualTopic,
        durationSeconds: Math.max(15, 90 - timeRemaining),
        transcript: finalTranscript,
        totalScore: data.totalScore || 74,
        scores: data.scores || { voice: 70, message: 68, empathy: 84, impression: 76, response: 72 },
        voiceMetrics: data.voiceMetrics,
        messageMetrics: data.messageMetrics,
        visualMetrics: data.visualMetrics,
        strengths: data.strengths || [
          '상대방을 존중하는 표현을 적극적으로 사용합니다.',
          '목소리의 기본 에너지가 안정적입니다.',
          '경험을 구체적인 사례로 설명했습니다.',
        ],
        priorityAction: data.priorityAction || '답변의 결론을 첫 문장에 먼저 제시해 보세요.',
        evidenceQuote: data.evidenceQuote || '“저의 핵심 역량은...”',
        beforeSentence: data.beforeSentence || '제가 학교에서 여러 활동을 했는데 그중에서 팀 프로젝트도 있었고...',
        afterSentence: data.afterSentence || '저의 가장 큰 강점은 협업 조정 능력입니다. 팀 프로젝트에서 갈등을 조정해...',
        improvementTip: data.improvementTip || '첫 문장에 결론을 먼저 선언하고 문장 사이에 1초의 호흡 쉼을 두세요.',
        daily5MinMission: data.daily5MinMission || {
          title: '두괄식 1문장 오프닝 5회 소리내어 말하기',
          description: '서론 없이 나의 1순위 강점과 근거를 단 15초 안에 선언하는 훈련',
          practiceTimeMinutes: 5,
        },
        recommendedNextTraining: data.recommendedNextTraining || '메시지 구조력 집중: 결론 우선 1분 스피치 챌린지',
        isMock: data.isMock ?? false,
        createdAt: new Date().toISOString(),
        mode: isCameraActive ? 'camera_and_audio' : 'audio_only',
      };

      onDiagnosisComplete(completeResult);
    } catch (err) {
      console.warn('API error, falling back to sample diagnosis result:', err);
      onDiagnosisComplete({
        ...SAMPLE_DIAGNOSIS_DAY7,
        topicTitle: actualTopic,
        createdAt: new Date().toISOString(),
      });
    }
  };

  const handleInstantSampleTest = () => {
    onDiagnosisComplete(SAMPLE_DIAGNOSIS_DAY7);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Banner Notice */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-950">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-amber-600 shrink-0" />
          <span className="font-medium leading-relaxed">
            <strong>강민정 소장의 안심 가이드:</strong> “완벽하게 말하지 않아도 괜찮습니다. 지금의 자연스러운 모습을 편안하게 들려주세요.”
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            id="instant-sample-test-btn"
            onClick={handleInstantSampleTest}
            className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-sm transition-colors"
          >
            샘플 결과 즉시 체험하기
          </button>
          <button
            id="diag-privacy-btn"
            onClick={onOpenPrivacyModal}
            className="text-slate-600 hover:text-slate-900 underline font-medium"
          >
            보안 정책
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Video / Stage (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-video sm:aspect-[4/3] bg-slate-900 rounded-3xl overflow-hidden shadow-xl border border-slate-700 flex items-center justify-center">
            {/* Video Preview */}
            {isCameraActive ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover transform -scale-x-100"
              />
            ) : (
              <div className="text-center space-y-3 text-slate-400 p-6">
                <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto text-amber-400">
                  <Mic className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">음성 전용 진단 모드</p>
                  <p className="text-xs text-slate-400 mt-1">카메라 없이 마이크 음성으로만 편안하게 진단합니다.</p>
                </div>
              </div>
            )}

            {/* Visual Guide Overlay (Eye contact box) */}
            {isCameraActive && recordingStatus === 'recording' && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-48 sm:w-56 h-60 sm:h-72 border-2 border-dashed border-amber-400/40 rounded-full flex items-start justify-center pt-4">
                  <span className="text-[10px] text-amber-300 font-bold bg-slate-900/80 px-2 py-0.5 rounded-full backdrop-blur-sm">
                    카메라 렌즈 시선 가이드
                  </span>
                </div>
              </div>
            )}

            {/* Top Status Bar in Stage */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs z-10">
              {/* Timer Badge */}
              <div
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full font-bold shadow-md backdrop-blur-md ${
                  recordingStatus === 'recording'
                    ? 'bg-red-600 text-white animate-pulse'
                    : 'bg-slate-900/80 text-amber-400 border border-slate-700'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span className="font-mono text-sm tracking-wider">{formatTime(timeRemaining)}</span>
                <span className="text-[10px] font-normal opacity-80">/ 01:30</span>
              </div>

              {/* Audio Volume Visualizer */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700 text-slate-300">
                <Volume2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <div className="w-16 h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-500 transition-all duration-75"
                    style={{ width: `${audioLevel}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] text-slate-400 w-6 text-right">{audioLevel}%</span>
              </div>
            </div>

            {/* Floating Teleprompter inside Video (if opened) */}
            {showScript && (
              <div className="absolute bottom-4 left-4 right-4 max-h-36 bg-slate-950/85 backdrop-blur-md border border-slate-700 rounded-2xl p-3.5 text-slate-200 text-xs overflow-y-auto shadow-2xl z-10 space-y-1">
                <div className="flex items-center justify-between text-[10px] text-amber-400 font-bold border-b border-slate-800 pb-1">
                  <span>프롬프터 대본 (참고용)</span>
                  <button onClick={() => setShowScript(false)} className="text-slate-400 hover:text-white">
                    닫기
                  </button>
                </div>
                <p className="leading-relaxed select-none">{scriptText}</p>
              </div>
            )}
          </div>

          {/* Media Device Controls & Teleprompter Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm text-xs">
            <div className="flex items-center gap-2">
              <button
                id="toggle-camera-btn"
                onClick={() => setIsCameraActive(!isCameraActive)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold transition-colors border ${
                  isCameraActive
                    ? 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                }`}
              >
                {isCameraActive ? <Video className="w-4 h-4 text-emerald-600" /> : <VideoOff className="w-4 h-4 text-rose-600" />}
                <span>{isCameraActive ? '카메라 ON' : '카메라 OFF (음성모드)'}</span>
              </button>

              <button
                id="toggle-mic-btn"
                onClick={() => setIsMicActive(!isMicActive)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold transition-colors border ${
                  isMicActive
                    ? 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                }`}
              >
                {isMicActive ? <Mic className="w-4 h-4 text-emerald-600" /> : <MicOff className="w-4 h-4 text-rose-600" />}
                <span>{isMicActive ? '마이크 ON' : '마이크 OFF'}</span>
              </button>
            </div>

            <button
              id="toggle-teleprompter-btn"
              onClick={() => setShowScript(!showScript)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold border transition-colors ${
                showScript
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
            >
              <FileText className="w-4 h-4 text-amber-600" />
              <span>{showScript ? '대본 숨기기' : '대본 프롬프터 보기'}</span>
            </button>
          </div>

          {/* Permission warning if any */}
          {permissionError && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>{permissionError}</span>
            </div>
          )}

          {/* Live Transcript Box */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${recordingStatus === 'recording' ? 'bg-red-500 animate-ping' : 'bg-slate-400'}`} />
                <span>실시간 음성 인식 (STT 발화문)</span>
              </span>
              <span className="text-[11px] text-slate-600 font-medium">직접 수정 또는 입력 가능</span>
            </div>
            <textarea
              rows={3}
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="녹화를 시작하고 말씀하시면 여기에 음성이 실시간 텍스트로 변환됩니다. (키보드로 직접 입력하셔도 진단이 가능합니다)"
              className="w-full text-xs text-slate-800 bg-slate-50 rounded-xl p-3 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 leading-relaxed"
            />
          </div>
        </div>

        {/* Right: Topic Selection & Actions (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Topic Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Topic Selection</span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                {currentUser.trainingGoal === 'interview' ? '취업면접 주제' : '스피치 주제'}
              </span>
            </div>

            <h3 className="text-lg font-bold text-slate-900">오늘 진단할 스피치 주제를 선택해 주세요</h3>

            {/* Preset List */}
            <div className="space-y-2">
              {defaultTopics.map((topic, idx) => {
                const isSelected = !isCustomTopicActive && selectedTopic === topic;
                return (
                  <div
                    key={idx}
                    id={`topic-preset-${idx}`}
                    onClick={() => {
                      setIsCustomTopicActive(false);
                      setSelectedTopic(topic);
                    }}
                    className={`p-3 rounded-xl text-xs font-medium cursor-pointer border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-amber-50 border-amber-500 text-amber-950 font-bold shadow-xs'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <span>{topic}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 ml-2" />}
                  </div>
                );
              })}

              {/* Custom Topic Input Option */}
              <div
                onClick={() => setIsCustomTopicActive(true)}
                className={`p-3 rounded-xl text-xs border cursor-pointer transition-all space-y-2 ${
                  isCustomTopicActive
                    ? 'bg-amber-50 border-amber-500 shadow-xs'
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between font-medium text-slate-800">
                  <span>✏️ 내가 원하는 주제 직접 입력하기</span>
                  {isCustomTopicActive && <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />}
                </div>
                {isCustomTopicActive && (
                  <input
                    type="text"
                    value={customTopic}
                    onChange={(e) => setCustomTopic(e.target.value)}
                    placeholder="예: 5분 IR 피칭 오프닝, 팀장 피드백 면담"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                    autoFocus
                  />
                )}
              </div>
            </div>
          </div>

          {/* Action Card */}
          <div className="bg-slate-900 rounded-3xl p-6 text-white space-y-4 shadow-xl border border-slate-800">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">Diagnosis Action</span>
              <h4 className="text-base font-bold text-white">
                {recordingStatus === 'idle'
                  ? '90초 녹화 준비 완료'
                  : recordingStatus === 'recording'
                  ? '녹화 및 실시간 분석 중'
                  : '녹화 일시 정지됨'}
              </h4>
              <p className="text-xs text-slate-400">
                {recordingStatus === 'idle'
                  ? '준비되셨으면 아래 버튼을 눌러 발화를 시작해 주세요.'
                  : '자연스럽게 발화를 마치신 후 [진단 완료]를 눌러주세요.'}
              </p>
            </div>

            {/* Recording Controls */}
            {recordingStatus === 'idle' && (
              <button
                id="start-record-action-btn"
                onClick={handleStartRecording}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02]"
              >
                <div className="w-3 h-3 rounded-full bg-red-600 animate-pulse" />
                <span>90초 녹화 시작하기</span>
              </button>
            )}

            {(recordingStatus === 'recording' || recordingStatus === 'paused') && (
              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    id="pause-resume-btn"
                    onClick={handlePauseResume}
                    className="py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 flex items-center justify-center gap-1.5"
                  >
                    {recordingStatus === 'recording' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-amber-400" />}
                    <span>{recordingStatus === 'recording' ? '일시 정지' : '이어서 녹화'}</span>
                  </button>

                  <button
                    id="reset-recording-btn"
                    onClick={() => {
                      setRecordingStatus('idle');
                      setTimeRemaining(90);
                      setTranscript('');
                    }}
                    className="py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white font-semibold text-xs border border-slate-700 flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>처음부터 다시</span>
                  </button>
                </div>

                <button
                  id="finish-recording-btn"
                  onClick={handleStopRecording}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>녹화 완료 및 5대 역량 분석</span>
                </button>
              </div>
            )}

            {/* Quick Helper Tips */}
            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 space-y-1.5">
              <p className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>90초를 다 채우지 않고 30~60초 만에 종료해도 분석이 가능합니다.</span>
              </p>
              <p className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>분석 완료 후 Before/After 문장 및 1순위 개선 미션이 제공됩니다.</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Analysis Loading Modal */}
      {recordingStatus === 'analyzing' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-slate-900 text-white rounded-3xl max-w-md w-full p-8 border border-slate-700 shadow-2xl text-center space-y-6">
            <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin" />
              <Sparkles className="w-8 h-8 text-amber-400 animate-pulse" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-extrabold text-white">5대 역량 심층 진단 중...</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                강민정 소장의 스피치 역량 평가 모델을 기반으로 음성, 메시지, 공감 표현을 융합 분석하고 있습니다.
              </p>
            </div>

            {/* Progress Checklist */}
            <div className="space-y-2 text-left text-xs bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
              <div className={`flex items-center gap-2.5 ${analyzingStep >= 1 ? 'text-amber-400 font-bold' : 'text-slate-500'}`}>
                <CheckCircle2 className={`w-4 h-4 ${analyzingStep >= 1 ? 'text-amber-400' : 'text-slate-600'}`} />
                <span>1. 보이스 파형 및 말하기 속도(WPM) 분석</span>
              </div>
              <div className={`flex items-center gap-2.5 ${analyzingStep >= 2 ? 'text-amber-400 font-bold' : 'text-slate-500'}`}>
                <CheckCircle2 className={`w-4 h-4 ${analyzingStep >= 2 ? 'text-amber-400' : 'text-slate-600'}`} />
                <span>2. 두괄식 메시지 구조 & 관계 공감 표현 진단</span>
              </div>
              <div className={`flex items-center gap-2.5 ${analyzingStep >= 3 ? 'text-amber-400 font-bold' : 'text-slate-500'}`}>
                <CheckCircle2 className={`w-4 h-4 ${analyzingStep >= 3 ? 'text-amber-400' : 'text-slate-600'}`} />
                <span>3. 1순위 핵심 개선과제 및 After 문장 생성</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
