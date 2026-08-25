/**
 * LifeSpeech AI (라이프스피치 AI) Types & Data Models
 * 사람 중심 스피치 교육 방법론 (강민정 소장) 기반 커뮤니케이션 역량 모델
 */

export type TrainingGoal =
  | 'interview' // 취업/이직 면접
  | 'presentation' // 발표/PT/IR
  | 'sales' // 설득/영업
  | 'customer_service' // 고객응대/CS
  | 'workplace' // 조직소통/리더십
  | 'relationship' // 관계대화/감정표현
  | 'camera_speech'; // 카메라/미디어 스피치

export type RoleplayPersonaId =
  | 'job_interviewer'
  | 'exec_interviewer'
  | 'presentation_audience'
  | 'ir_investor'
  | 'work_boss'
  | 'work_colleague'
  | 'unhappy_customer'
  | 'sales_client'
  | 'negotiation_partner'
  | 'relationship_partner';

export type DifficultyLevel = 'beginner' | 'realistic' | 'pressure';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'professional' | 'leader' | 'general' | 'admin';
  trainingGoal: TrainingGoal;
  goalDetail: string;
  challenge: string;
  desiredOutcome: string;
  dailyGoalMinutes: number;
  consentAudio: boolean;
  consentVideo: boolean;
  consentAiTraining: boolean;
  saveDataOption: 'save_for_growth' | 'delete_after_analysis';
  createdAt: string;
}

export interface CompetencyScores {
  voice: number; // 보이스 전달력 (속도, 명료도, 음량, 억양, 쉼, 에너지)
  message: number; // 메시지 구조력 (결론 우선, 핵심 명확성, 논리성)
  empathy: number; // 관계 공감력 (공감, 존중, 수용적 태도, 심리적 안정감)
  impression: number; // 비언어 인상력 (시선, 표정, 고개, 자세, 손동작)
  response: number; // 상황 대응력 (순발력, 유연성, 침착함)
}

export interface VoiceMetrics {
  speakingSpeedWpm: number; // 분당 단어수 (110~130 적정)
  speedEvaluation: '느림' | '안정적' | '약간 빠름' | '매우 빠름';
  articulationScore: number; // 명료도 (100점 만점)
  volumeStability: number; // 음량 안정성
  pitchVariation: '단조로움' | '자연스러움' | '풍부함';
  pauseCount: number; // 쉼 횟수 (적절한 호흡)
  fillerWordsCount: number; // 추임새 (어, 음, 이제, 사실 등)
  fillerWords: string[];
  vocalEnergy: '낮음' | '적정' | '열정적';
}

export interface MessageMetrics {
  conclusionFirst: boolean; // 결론 우선 (두괄식)
  coreMessageClarity: number; // 핵심 메시지 선명도
  avgSentenceLengthChars: number; // 평균 문장 길이
  logicalStructure: 'OBC' | 'PREP' | '자유서술';
  repetitiveWords: string[];
  empathyPhraseCount: number; // 공감/존중 표현 수
  confidenceIndex: number; // 자신감 표현 지수
  phrasingTone: '건설적' | '방어적' | '모호함' | '공격적';
}

export interface VisualMetrics {
  cameraEyeContactPercent: number; // 카메라 시선 유지율 (%)
  facialWarmthScore: number; // 표정 따뜻함/미소 지수
  headMovement: '안정적' | '과도함' | '경직됨';
  postureScore: number; // 상체 자세 바름도
  handGestures: '자연스러움' | '부족함' | '산만함';
  overallScreenImpression: string;
}

export interface DiagnosisSession {
  id: string;
  userId: string;
  topicTitle: string;
  durationSeconds: number;
  transcript: string;
  totalScore: number;
  scores: CompetencyScores;
  voiceMetrics: VoiceMetrics;
  messageMetrics: MessageMetrics;
  visualMetrics: VisualMetrics;
  strengths: string[]; // 잘한 점 3개
  priorityAction: string; // 가장 먼저 개선할 과제 1개
  evidenceQuote: string; // 발화문에서 확인된 구체적 근거
  beforeSentence: string;
  afterSentence: string;
  improvementTip: string; // 구체적 개선 방법
  daily5MinMission: {
    title: string;
    description: string;
    practiceTimeMinutes: number;
  };
  recommendedNextTraining: string;
  isMock: boolean;
  createdAt: string;
  videoBlobUrl?: string;
  mode: 'camera_and_audio' | 'audio_only' | 'sample_mode';
}

export interface RoleplayMessage {
  id: string;
  sender: 'ai' | 'user' | 'system';
  text: string;
  timestamp: string;
  feedbackNote?: string;
  coachingFeedback?: string;
  improvedSentence?: string;
}

export type CoachingRubric = CoachingRubricItem;
export type CourseInfo = SpeechCourse;

export interface RoleplayEvaluation {
  questionUnderstanding: number; // 질문 이해도
  logicalCoherence: number; // 답변의 논리성
  coreClarity: number; // 핵심 전달력
  empathyListening: number; // 공감과 경청
  persuasiveness: number; // 설득력
  contextSuitability: number; // 상황 적합성
  strengths: string[];
  improvementPoint: string;
  recommendedAfterAnswer: string;
  coachComment: string;
}

export interface RoleplayScenario {
  id: RoleplayPersonaId;
  name: string;
  roleTitle: string;
  category: string;
  avatarIcon: string;
  defaultPrompt: string;
  scenarioDescription: string;
  difficultyLevels: {
    beginner: {
      description: string;
      initialMessage: string;
      temperament: string;
    };
    realistic: {
      description: string;
      initialMessage: string;
      temperament: string;
    };
    pressure: {
      description: string;
      initialMessage: string;
      temperament: string;
    };
  };
}

export interface TrainingMission {
  id: string;
  userId: string;
  title: string;
  category: string;
  description: string;
  durationMinutes: number;
  completed: boolean;
  completedAt?: string;
  xpPoints: number;
}

export interface ConsultationRequest {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  userEmail: string;
  courseTitle: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface CoachingRubricItem {
  id: string;
  competency: keyof CompetencyScores;
  competencyName: string;
  definition: string;
  behaviorLevels: {
    level1: string;
    level2: string;
    level3: string;
    level4: string;
    level5: string;
  };
  goodExample: string;
  improveExample: string;
  recommendedTraining: string;
  directorCoachingQuote: string; // 강민정 소장 코칭 한마디
  relatedCourse: string;
}

export interface SpeechCourse {
  id: string;
  title: string;
  badge: string;
  description: string;
  targetAudience: string[];
  method: string;
  duration: string;
  features: string[];
  instructor: string;
}
