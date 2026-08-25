import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '15mb' }));

// Lazy initialization of Gemini SDK
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not set. Operating in fallback mock mode.');
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'LifeSpeech AI Backend',
    hasApiKey: !!process.env.GEMINI_API_KEY,
    timestamp: new Date().toISOString(),
  });
});

// 1. 90초 AI 음성·영상 통합진단 API
app.post('/api/speech/diagnose', async (req, res) => {
  try {
    const {
      transcript = '',
      topicTitle = '스피치 진단',
      trainingGoal = 'interview',
      durationSeconds = 60,
      mode = 'camera_and_audio',
    } = req.body;

    const ai = getGeminiClient();

    // Fallback if no API key or empty transcript
    if (!ai || !transcript || transcript.trim().length < 5) {
      return res.json({
        isMock: true,
        notice: '체험용 분석 결과입니다 (AI API 미연결 또는 테스트 모드).',
        totalScore: 74,
        scores: {
          voice: 70,
          message: 68,
          empathy: 84,
          impression: 76,
          response: 72,
        },
        voiceMetrics: {
          speakingSpeedWpm: 126,
          speedEvaluation: '안정적',
          articulationScore: 78,
          volumeStability: 82,
          pitchVariation: '자연스러움',
          pauseCount: 6,
          fillerWordsCount: 2,
          fillerWords: ['어...', '그 결과'],
          vocalEnergy: '적정',
        },
        messageMetrics: {
          conclusionFirst: true,
          coreMessageClarity: 78,
          avgSentenceLengthChars: 42,
          logicalStructure: 'PREP',
          repetitiveWords: [],
          empathyPhraseCount: 4,
          confidenceIndex: 78,
          phrasingTone: '건설적',
        },
        visualMetrics: {
          cameraEyeContactPercent: 78,
          facialWarmthScore: 82,
          headMovement: '안정적',
          postureScore: 80,
          handGestures: '자연스러움',
          overallScreenImpression: '카메라 렌즈를 안정적으로 응시하며 따뜻하고 신뢰감 있는 인상',
        },
        strengths: [
          '상대방을 존중하고 상황을 배려하는 표현을 적극적으로 사용합니다.',
          '목소리의 기본 에너지가 안정적이고 호흡 구간(Pause)이 적절합니다.',
          '경험을 추상적이지 않고 구체적인 사례로 설명했습니다.',
        ],
        priorityAction: '답변의 결론을 첫 문장에 3초 안에 먼저 제시해 보세요.',
        evidenceQuote: transcript.slice(0, 60) || '“제가 학교에서 여러 활동을 했는데...”',
        beforeSentence:
          transcript.slice(0, 80) ||
          '제가 학교에서 여러 활동을 했는데 그중에서 팀 프로젝트도 있었고 많은 사람과 함께하면서 다양한 경험을 했습니다.',
        afterSentence:
          '저의 가장 큰 강점은 협업 조정 능력입니다. 대학 팀 프로젝트에서 역할 갈등을 조정해 과제를 기한 내 완성했습니다.',
        improvementTip:
          '첫 문장에 결론(핵심 역량)을 먼저 말하고, 문장 사이에 1초의 호흡 여유를 두면 청중이 내용을 훨씬 편안하게 이해할 수 있습니다.',
        daily5MinMission: {
          title: '두괄식 1문장 오프닝 5회 소리내어 말하기',
          description: '서론 없이 나의 1순위 강점과 근거를 단 15초 안에 선언하는 훈련',
          practiceTimeMinutes: 5,
        },
        recommendedNextTraining: '메시지 구조력 집중: 결론 우선 1분 스피치 챌린지',
      });
    }

    const systemPrompt = `당신은 '라이프스피치 학원 강민정 소장'의 사람 중심 스피치 교육 철학(“삶과 언어에 긍정적 변화를 꿈꾸는 곳”)을 계승한 따뜻하고 전문적인 AI 커뮤니케이션 수석 코치입니다.
사용자의 발화 내용을 분석하여 5대 핵심 역량(보이스 전달력, 메시지 구조력, 관계 공감력, 비언어 인상력, 상황 대응력)을 100점 만점 기준으로 객관적이면서도 따뜻하게 진단합니다.

[코칭 원칙]
1. 비판이나 단정적인 평가 금지 (“발표력이 부족합니다” X -> “말의 핵심은 잘 전달되었습니다. 문장 사이에 1초 여유를 두면 더욱 편안하게 전달됩니다” O)
2. 한 번에 너무 많은 문제를 지적하지 말고, 사용자가 당장 오늘 실행할 수 있는 '가장 중요한 개선과제 1개'를 우선 제시할 것.
3. 3가지 명확한 강점을 짚어 자신감을 고취시킬 것.
4. 사용자의 실제 발화 문장 중 개선이 필요한 'Before 문장'을 짚고, 이를 두괄식/공감형으로 고친 'After 문장'을 반드시 제시할 것.
5. 오늘 바로 할 수 있는 5분 맞춤 훈련 미션을 제시할 것.`;

    const userPrompt = `사용자 발화 주제: "${topicTitle}" (목표: ${trainingGoal}, 소요시간: 약 ${durationSeconds}초, 모드: ${mode})
사용자 실제 발화문:
"""
${transcript}
"""

위 발화문을 꼼꼼히 분석하여 JSON 형식으로 진단 결과를 생성해 주세요.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            totalScore: { type: Type.INTEGER, description: '5대 역량 종합 점수 (0~100)' },
            scores: {
              type: Type.OBJECT,
              properties: {
                voice: { type: Type.INTEGER, description: '보이스 전달력 (0~100)' },
                message: { type: Type.INTEGER, description: '메시지 구조력 (0~100)' },
                empathy: { type: Type.INTEGER, description: '관계 공감력 (0~100)' },
                impression: { type: Type.INTEGER, description: '비언어 인상력 (0~100)' },
                response: { type: Type.INTEGER, description: '상황 대응력 (0~100)' },
              },
              required: ['voice', 'message', 'empathy', 'impression', 'response'],
            },
            voiceMetrics: {
              type: Type.OBJECT,
              properties: {
                speakingSpeedWpm: { type: Type.INTEGER, description: '추정 분당 단어수 (100~160)' },
                speedEvaluation: { type: Type.STRING, description: '느림, 안정적, 약간 빠름, 매우 빠름 중 하나' },
                articulationScore: { type: Type.INTEGER, description: '발음 명료도 (0~100)' },
                volumeStability: { type: Type.INTEGER, description: '음량 안정성 (0~100)' },
                pitchVariation: { type: Type.STRING, description: '단조로움, 자연스러움, 풍부함 중 하나' },
                pauseCount: { type: Type.INTEGER, description: '문장 사이 쉼 횟수' },
                fillerWordsCount: { type: Type.INTEGER, description: '불필요한 추임새 횟수' },
                fillerWords: { type: Type.ARRAY, items: { type: Type.STRING } },
                vocalEnergy: { type: Type.STRING, description: '낮음, 적정, 열정적 중 하나' },
              },
              required: ['speakingSpeedWpm', 'speedEvaluation', 'articulationScore', 'pitchVariation', 'fillerWordsCount', 'vocalEnergy'],
            },
            messageMetrics: {
              type: Type.OBJECT,
              properties: {
                conclusionFirst: { type: Type.BOOLEAN, description: '두괄식 결론 제시 여부' },
                coreMessageClarity: { type: Type.INTEGER, description: '핵심 메시지 명확도 (0~100)' },
                avgSentenceLengthChars: { type: Type.INTEGER, description: '평균 문장 길이' },
                logicalStructure: { type: Type.STRING, description: 'PREP, OBC, 자유서술 중 하나' },
                repetitiveWords: { type: Type.ARRAY, items: { type: Type.STRING } },
                empathyPhraseCount: { type: Type.INTEGER, description: '공감/존중 표현 수' },
                confidenceIndex: { type: Type.INTEGER, description: '자신감 표현 지수 (0~100)' },
                phrasingTone: { type: Type.STRING, description: '건설적, 방어적, 모호함, 공격적 중 하나' },
              },
              required: ['conclusionFirst', 'coreMessageClarity', 'logicalStructure', 'confidenceIndex', 'phrasingTone'],
            },
            visualMetrics: {
              type: Type.OBJECT,
              properties: {
                cameraEyeContactPercent: { type: Type.INTEGER, description: '추정 시선 유지율 (%)' },
                facialWarmthScore: { type: Type.INTEGER, description: '표정 따뜻함/미소 지수 (0~100)' },
                headMovement: { type: Type.STRING, description: '안정적, 과도함, 경직됨 중 하나' },
                postureScore: { type: Type.INTEGER, description: '상체 자세 바름도 (0~100)' },
                handGestures: { type: Type.STRING, description: '자연스러움, 부족함, 산만함 중 하나' },
                overallScreenImpression: { type: Type.STRING, description: '전체 화면 인상 평가' },
              },
              required: ['cameraEyeContactPercent', 'facialWarmthScore', 'headMovement', 'postureScore', 'overallScreenImpression'],
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '사용자의 잘한 점 3가지 (따뜻하고 구체적인 문장)',
            },
            priorityAction: { type: Type.STRING, description: '가장 먼저 개선할 핵심 과제 1개' },
            evidenceQuote: { type: Type.STRING, description: '발화문에서 확인된 구체적인 근거 구절' },
            beforeSentence: { type: Type.STRING, description: '사용자의 아쉬웠던 Before 발화 문장' },
            afterSentence: { type: Type.STRING, description: '강민정 소장식 추천 After 개선 문장' },
            improvementTip: { type: Type.STRING, description: '구체적이고 실천 가능한 개선 방법' },
            daily5MinMission: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: '오늘의 5분 훈련 제목' },
                description: { type: Type.STRING, description: '구체적 훈련 방법' },
                practiceTimeMinutes: { type: Type.INTEGER, description: '소요 시간 (보통 5분)' },
              },
              required: ['title', 'description', 'practiceTimeMinutes'],
            },
            recommendedNextTraining: { type: Type.STRING, description: '다음 추천 훈련 코스명' },
          },
          required: [
            'totalScore',
            'scores',
            'voiceMetrics',
            'messageMetrics',
            'visualMetrics',
            'strengths',
            'priorityAction',
            'evidenceQuote',
            'beforeSentence',
            'afterSentence',
            'improvementTip',
            'daily5MinMission',
            'recommendedNextTraining',
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({
      ...parsed,
      isMock: false,
    });
  } catch (err: any) {
    console.error('Error in /api/speech/diagnose:', err);
    res.status(500).json({ error: 'Diagnosis failed', details: err.message });
  }
});

// 2. AI 역할훈련 실시간 대화 API
app.post('/api/roleplay/chat', async (req, res) => {
  try {
    const {
      personaId,
      personaName,
      difficulty = 'realistic',
      userMessage,
      history = [],
    } = req.body;

    const ai = getGeminiClient();

    if (!ai) {
      // Mock conversation fallback
      const mockResponses: Record<string, string> = {
        job_interviewer:
          '답변 잘 들었습니다. 말씀해주신 프로젝트에서 예상치 못한 문제가 발생했을 때 팀원 간의 소통을 어떻게 이끌어내셨는지 1가지 구체적 사례로 덧붙여 주시겠습니까?',
        exec_interviewer:
          '흥미로운 시각이군요. 그렇다면 본인이 생각하는 우리 회사의 핵심 비전과 본인의 인생 가치관이 어떻게 일치하는지 말씀해 보세요.',
        presentation_audience:
          '제안해주신 아이디어의 취지는 공감됩니다. 다만 실제 현장 적용 시 예상되는 가장 큰 장애물과 대안은 무엇인가요?',
        work_boss:
          '요점은 알겠어요. 그럼 다음 주 월요일까지 우리가 즉시 착수해야 할 핵심 액션 플랜 2가지만 요약해 주겠어요?',
        unhappy_customer:
          '설명은 들었는데, 그래서 오늘 내로 이 문제 확실히 해결해 주시는 건가요? 제 피해는 어떻게 보상하실 건가요?',
        relationship_partner:
          '그렇게 솔직하게 이야기해 줘서 고마워. 사실 나도 오해했던 부분이 있었던 것 같아. 앞으로는 어떻게 하면 좋을까?',
      };

      return res.json({
        reply:
          mockResponses[personaId] ||
          '답변 잘 들었습니다. 상대방의 입장을 배려하면서, 말씀하신 내용의 핵심 근거를 조금 더 구체적으로 들려주시겠습니까?',
        isMock: true,
      });
    }

    const systemInstruction = `당신은 라이프스피치 AI의 상황별 실전 역할훈련 파트너입니다.
현재 맡은 역할: [${personaName} (${personaId})]
난이도: [${difficulty}] (beginner: 친절/호의적, realistic: 실제 현장감/논리적 반론, pressure: 날카로운 압박/돌발 질문)

[행동 지침]
1. 실제 한국 비즈니스/사회 환경에서의 대화 상대방처럼 생생하고 자연스럽게 1인칭으로 말하세요.
2. 답변 길이는 2~3문장 내외로 간결하고 몰입감 있게 유지하세요.
3. 사용자의 직전 답변을 듣고, 자연스러운 추가 질문(꼬리질문)이나 현실적인 반론을 제시해 핑퐁 대화를 유도하세요.
4. 절대 메타 설명(예: "저는 AI입니다" 등)을 붙이지 말고 해당 역할에 완전히 몰입하세요.`;

    const chatHistory = history.map((h: any) => ({
      role: h.sender === 'user' ? 'user' : 'model',
      parts: [{ text: h.text }],
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: [
        ...chatHistory,
        { role: 'user', parts: [{ text: userMessage }] },
      ],
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    res.json({
      reply: response.text || '말씀 감사합니다. 다음 내용을 이어서 설명해 주시겠습니까?',
      isMock: false,
    });
  } catch (err: any) {
    console.error('Error in /api/roleplay/chat:', err);
    res.status(500).json({ error: 'Roleplay chat failed', details: err.message });
  }
});

// 3. AI 역할훈련 최종 평가 API
app.post('/api/roleplay/evaluate', async (req, res) => {
  try {
    const { personaName, difficulty, history = [] } = req.body;
    const ai = getGeminiClient();

    if (!ai || history.length === 0) {
      return res.json({
        isMock: true,
        evaluation: {
          questionUnderstanding: 85,
          logicalCoherence: 78,
          coreClarity: 80,
          empathyListening: 88,
          persuasiveness: 76,
          contextSuitability: 82,
          strengths: [
            '상대방의 질문 의도를 정확하게 파악하고 침착하게 응답했습니다.',
            '공감과 존중의 태도를 일관되게 유지했습니다.',
          ],
          improvementPoint: '답변 서두에 핵심 결론을 1문장으로 선언하면 설득력이 더욱 배가됩니다.',
          recommendedAfterAnswer:
            '“네, 지적해주신 리스크를 충분히 이해합니다. 저희는 이를 방지하기 위해 2단계 검증 절차를 도입하여 안전성을 99% 확보하겠습니다.”',
          coachComment:
            '상황에 흔들리지 않고 따뜻한 어조로 대화를 이어간 점이 매우 훌륭합니다. 결론 우선 화법만 더해지면 완벽합니다!',
        },
      });
    }

    const conversationText = history
      .map((m: any) => `${m.sender === 'user' ? '사용자' : personaName}: ${m.text}`)
      .join('\n');

    const prompt = `다음은 사용자가 '${personaName}'(난이도: ${difficulty})와 나눈 롤플레잉 대화 기록입니다:
"""
${conversationText}
"""

강민정 소장의 사람 중심 스피치 관점에서 이 역할훈련을 평가하고 JSON으로 반환해 주세요.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction:
          '당신은 스피치 코칭 평가관입니다. 질문 이해도, 논리성, 핵심 전달력, 공감과 경청, 설득력, 상황 적합성(각 100점 만점)을 채점하고 모범 After 답변과 따뜻한 코칭 코멘트를 제공하세요.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questionUnderstanding: { type: Type.INTEGER },
            logicalCoherence: { type: Type.INTEGER },
            coreClarity: { type: Type.INTEGER },
            empathyListening: { type: Type.INTEGER },
            persuasiveness: { type: Type.INTEGER },
            contextSuitability: { type: Type.INTEGER },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvementPoint: { type: Type.STRING },
            recommendedAfterAnswer: { type: Type.STRING },
            coachComment: { type: Type.STRING },
          },
          required: [
            'questionUnderstanding',
            'logicalCoherence',
            'coreClarity',
            'empathyListening',
            'persuasiveness',
            'contextSuitability',
            'strengths',
            'improvementPoint',
            'recommendedAfterAnswer',
            'coachComment',
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json({
      isMock: false,
      evaluation: parsed,
    });
  } catch (err: any) {
    console.error('Error in /api/roleplay/evaluate:', err);
    res.status(500).json({ error: 'Evaluation failed', details: err.message });
  }
});

// 4. Gemini Live API 확장 정보 API (임시 토큰 및 아키텍처 지원)
app.get('/api/live/architecture-info', (req, res) => {
  res.json({
    status: 'ready_for_extension',
    model: 'gemini-3.1-flash-live-preview',
    supportedModalities: ['AUDIO', 'VIDEO'],
    sampleRate: {
      inputMic: 16000,
      outputPlayback: 24000,
    },
    systemInstructionTemplate:
      'You are Kang Min-jeong AI Voice Speech Coach. Provide low-latency real-time voice guidance with warmth.',
    websocketEndpoint: '/live-stream',
    note: 'Gemini Live API WebSocket 모듈 준비 완료. 클라이언트 Web Audio API 16kHz PCM 스트림 및 24kHz 오디오 재생 지원 구조.',
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LifeSpeech AI Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
