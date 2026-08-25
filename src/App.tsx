/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { OnboardingModal } from './components/OnboardingModal';
import { DiagnosisStudio } from './components/DiagnosisStudio';
import { DiagnosisResultView } from './components/DiagnosisResultView';
import { RoleplayStudio } from './components/RoleplayStudio';
import { GrowthDashboard } from './components/GrowthDashboard';
import { CourseDirectory } from './components/CourseDirectory';
import { AdminDashboard } from './components/AdminDashboard';
import { PrivacyEthicsModal } from './components/PrivacyEthicsModal';
import { SAMPLE_DIAGNOSIS_DAY7, SAMPLE_USER } from './data/mockData';
import { DiagnosisSession, UserProfile } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('landing');
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('lifespeech_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return SAMPLE_USER;
  });

  const [diagnosisResult, setDiagnosisResult] = useState<DiagnosisSession | null>(SAMPLE_DIAGNOSIS_DAY7);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState<boolean>(false);
  const [preselectedCourse, setPreselectedCourse] = useState<string | null>(null);

  // Save profile updates to localStorage
  const handleSaveProfile = (updated: UserProfile) => {
    setCurrentUser(updated);
    localStorage.setItem('lifespeech_user', JSON.stringify(updated));
  };

  const handleDiagnosisComplete = (result: DiagnosisSession) => {
    setDiagnosisResult(result);
    setCurrentTab('diagnosis_result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookConsultation = (courseTitle?: string) => {
    setPreselectedCourse(courseTitle || null);
    setCurrentTab('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900 selection:bg-amber-500/30">
      {/* Top Navigation */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        currentUser={currentUser}
        onOpenPrivacyModal={() => setIsPrivacyModalOpen(true)}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentTab === 'landing' && (
          <LandingPage
            onStartDiagnosis={() => {
              setCurrentTab('diagnosis');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartRoleplay={() => {
              setCurrentTab('roleplay');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartConsultation={() => handleBookConsultation('1:1 보이스 정밀 진단')}
            onViewGrowth={() => {
              setCurrentTab('growth');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenOnboarding={() => setIsOnboardingOpen(true)}
          />
        )}

        {currentTab === 'diagnosis' && (
          <DiagnosisStudio
            currentUser={currentUser}
            onDiagnosisComplete={handleDiagnosisComplete}
            onOpenPrivacyModal={() => setIsPrivacyModalOpen(true)}
          />
        )}

        {currentTab === 'diagnosis_result' && diagnosisResult && (
          <DiagnosisResultView
            result={diagnosisResult}
            currentUser={currentUser}
            onReRecord={() => {
              setCurrentTab('diagnosis');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartRoleplay={() => {
              setCurrentTab('roleplay');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBookConsultation={handleBookConsultation}
          />
        )}

        {currentTab === 'roleplay' && (
          <RoleplayStudio
            currentUser={currentUser}
            onSessionComplete={() => {
              setCurrentTab('growth');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBookConsultation={handleBookConsultation}
          />
        )}

        {currentTab === 'growth' && (
          <GrowthDashboard
            currentUser={currentUser}
            onStartDiagnosis={() => {
              setCurrentTab('diagnosis');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartRoleplay={() => {
              setCurrentTab('roleplay');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBookConsultation={handleBookConsultation}
          />
        )}

        {currentTab === 'courses' && (
          <CourseDirectory
            currentUser={currentUser}
            preselectedCourseTitle={preselectedCourse}
          />
        )}

        {currentTab === 'admin' && <AdminDashboard />}
      </main>

      {/* Footer */}
      <Footer
        onOpenPrivacyModal={() => setIsPrivacyModalOpen(true)}
        onSelectTab={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Onboarding Questionnaire Modal */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        currentUser={currentUser}
        onSaveProfile={handleSaveProfile}
        onCompleteAndDiagnose={() => {
          setCurrentTab('diagnosis');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Privacy & AI Ethics Charter Modal */}
      <PrivacyEthicsModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
      />
    </div>
  );
}
