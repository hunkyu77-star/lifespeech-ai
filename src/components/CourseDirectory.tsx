import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  Calendar,
  Clock,
  Users2,
  CheckCircle2,
  ArrowRight,
  X,
  Send,
  Award,
  Phone,
  Mail,
  HelpCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LIFE_SPEECH_COURSES } from '../data/mockData';
import { CourseInfo, UserProfile } from '../types';

interface CourseDirectoryProps {
  currentUser: UserProfile;
  preselectedCourseTitle?: string | null;
}

export const CourseDirectory: React.FC<CourseDirectoryProps> = ({
  currentUser,
  preselectedCourseTitle,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [modalCourse, setModalCourse] = useState<CourseInfo | null>(null);

  // Form State
  const [applicantName, setApplicantName] = useState<string>(currentUser.name);
  const [phone, setPhone] = useState<string>('010-1234-5678');
  const [email, setEmail] = useState<string>(currentUser.email);
  const [preferredSchedule, setPreferredSchedule] = useState<string>('평일 저녁 (19:00 이후)');
  const [memo, setMemo] = useState<string>(currentUser.challenge);
  const [attachAiDiagnosis, setAttachAiDiagnosis] = useState<boolean>(true);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Open modal if preselected course exists
  React.useEffect(() => {
    if (preselectedCourseTitle) {
      const found = LIFE_SPEECH_COURSES.find((c) =>
        c.title.toLowerCase().includes(preselectedCourseTitle.toLowerCase())
      );
      if (found) {
        setModalCourse(found);
      } else {
        setModalCourse(LIFE_SPEECH_COURSES[0]);
      }
    }
  }, [preselectedCourseTitle]);

  const categories = [
    { id: 'all', label: '전체 과정' },
    { id: 'course-voice', label: '보이스 교정' },
    { id: 'course-interview', label: '취업·이직 면접' },
    { id: 'course-presentation', label: '발표·PT·IR' },
    { id: 'course-observation', label: '1:1 밀착관찰 VIP' },
    { id: 'course-relationship', label: '관계대화 NVC' },
    { id: 'course-corporate', label: '기업·공공 출강' },
  ];

  const filteredCourses =
    selectedCategory === 'all'
      ? LIFE_SPEECH_COURSES
      : LIFE_SPEECH_COURSES.filter((c) => c.id === selectedCategory);

  const handleSubmitConsultation = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({ particleCount: 100, spread: 70 });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      {/* 1. Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-xl border border-slate-800 space-y-4">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
            Life Speech Offline & Live Coaching
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            강민정 소장의 온·오프라인 1:1 맞춤 교육과정
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            AI 진단을 통한 5분 자율훈련과 함께, 필요할 때 라이프스피치 학원의 1:1 심층 관찰 코칭으로 더욱 정교한 변화를 완성하세요.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-2 border-t border-slate-800">
          <span className="flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-400" /> Since 2014 누적 2,000회+ 코칭
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 맞춤형 1:1 밀착 관찰 피드백
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" /> AI 진단 리포트 사전 연계 상담
          </span>
        </div>
      </div>

      {/* 2. Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs font-bold">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* 3. Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 font-bold text-[10px] border border-amber-200">
                  {course.badge}
                </span>
                <span className="text-[11px] font-semibold text-slate-500">{course.duration}</span>
              </div>

              <h3 className="text-lg font-extrabold text-slate-900 leading-snug">{course.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{course.description}</p>

              {/* Target Audience */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-700 space-y-1">
                <span className="font-bold text-[11px] text-slate-900 block">추천 대상:</span>
                <ul className="space-y-0.5 text-slate-600 text-[11px]">
                  {course.targetAudience.map((target, idx) => (
                    <li key={idx}>• {target}</li>
                  ))}
                </ul>
              </div>

              {/* Curriculum Highlights */}
              <div className="space-y-1.5 text-xs">
                <span className="font-bold text-slate-900 text-[11px] block">핵심 커리큘럼:</span>
                <ul className="space-y-1 text-slate-600 text-[11px]">
                  {course.features.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] text-slate-600 block">지도 교수진</span>
                <span className="text-xs font-extrabold text-slate-900">{course.instructor}</span>
              </div>

              <button
                id={`book-course-btn-${course.id}`}
                onClick={() => {
                  setModalCourse(course);
                  setIsSubmitted(false);
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-colors"
              >
                <span>1:1 상담 신청</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 4. Consultation Booking Modal */}
      {modalCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">1:1 Consultation Booking</span>
                <h3 className="text-xl font-extrabold text-slate-900">{modalCourse.title}</h3>
                <p className="text-xs text-slate-700">라이프스피치 학원 전문 코치진이 24시간 내 유선 상담을 드립니다.</p>
              </div>
              <button
                onClick={() => setModalCourse(null)}
                className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isSubmitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-extrabold text-slate-900">상담 신청이 완료되었습니다!</h4>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
                    {applicantName} 님의 AI 진단 리포트 및 사전 정보를 바탕으로 강민정 소장 및 전문 코치진이 최적의 맞춤 교육 설계를 준비하여 연락드리겠습니다.
                  </p>
                </div>
                <button
                  onClick={() => setModalCourse(null)}
                  className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
                >
                  확인 및 닫기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitConsultation} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">신청자 성함</label>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">연락처</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="010-0000-0000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">이메일</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">희망 상담 시간대</label>
                  <select
                    value={preferredSchedule}
                    onChange={(e) => setPreferredSchedule(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  >
                    <option value="평일 오전 (10:00~12:00)">평일 오전 (10:00~12:00)</option>
                    <option value="평일 오후 (14:00~18:00)">평일 오후 (14:00~18:00)</option>
                    <option value="평일 저녁 (19:00 이후)">평일 저녁 (19:00 이후)</option>
                    <option value="주말 토요일 상담">주말 토요일 상담</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">현재 스피치 고민 및 요청사항</label>
                  <textarea
                    rows={3}
                    value={memo}
                    onChange={(e) => setMemo(e.target.value)}
                    placeholder="예: 긴장하면 말이 빨라져서 1:1 관찰 피드백과 발성 교정을 함께 받고 싶습니다."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>

                {/* Attach AI Diagnosis Toggle */}
                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="font-bold text-amber-950 block">나의 AI 90초 진단 리포트 함께 전송</span>
                    <p className="text-[11px] text-slate-600">코치진이 진단 결과를 사전 분석하여 상담 시 맞춤 솔루션을 준비합니다.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={attachAiDiagnosis}
                    onChange={(e) => setAttachAiDiagnosis(e.target.checked)}
                    className="w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setModalCourse(null)}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>상담 신청서 제출</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
