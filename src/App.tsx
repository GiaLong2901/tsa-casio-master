import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { FloatingCasioWidget } from './components/calculator';
import { TopBar } from './components/learning/TopBar';
import { LearningPath } from './components/learning/LearningPath';
import { LessonView } from './components/learning/LessonView';
import { ExamRunner, MockExamArena } from './components/exam';
import { AuthModal, GuestBanner, ProfileView, type ProfileTab } from './components/auth';
import { useProgressStore } from './store/useProgressStore';
import { useAuthStore } from './store/useAuthStore';
import type { ChapterBossTest, Lesson } from './types/curriculum';

type AppView = 'path' | 'lesson' | 'boss-test' | 'mock-arena' | 'profile';

export const App: React.FC = () => {
  const [view, setView] = useState<AppView>('path');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [activeBossTest, setActiveBossTest] = useState<ChapterBossTest | null>(null);
  const [profileTab, setProfileTab] = useState<ProfileTab>('overview');

  const currentUser = useAuthStore((s) => s.currentUser);
  const restoring = useAuthStore((s) => s.restoring);

  // Whenever the signed-in account changes (login / logout / switch), go back to the roadmap.
  const currentUserId = currentUser?.id ?? null;
  useEffect(() => {
    setView('path');
    setActiveLesson(null);
    setActiveBossTest(null);
  }, [currentUserId]);

  const {
    isFloatingCalcOpen,
    toggleFloatingCalc,
    completeChapterTest,
  } = useProgressStore();

  // Only show the global floating widget on the Roadmap ('path').
  // Both LessonView and ExamRunner/MockExamArena provide their own integrated Casio fx-580VN X.
  const showFloatingCalc = isFloatingCalcOpen && view === 'path';

  const handleOpenLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setView('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBossTest = (test: ChapterBossTest) => {
    setActiveBossTest(test);
    setView('boss-test');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnToPath = () => {
    setActiveLesson(null);
    setActiveBossTest(null);
    setView('path');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProfile = (tab: ProfileTab) => {
    setProfileTab(tab);
    setView('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (nav: 'path' | 'mock-arena') => {
    if (nav === 'path') handleReturnToPath();
    else {
      setView('mock-arena');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (restoring) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F9FA]">
        <Loader2 className="h-8 w-8 animate-spin text-[#58CC02]" />
      </div>
    );
  }

  // Nobody signed in (first visit or after logout): show the login / register / guest gate.
  if (!currentUser) {
    return <AuthModal gate />;
  }

  return (
    <div className="min-h-screen bg-[#F7F9FA] text-[#3C3C3C]">
      {view === 'lesson' && activeLesson ? (
        <LessonView lesson={activeLesson} onExit={handleReturnToPath} />
      ) : view === 'boss-test' && activeBossTest ? (
        <ExamRunner
          mode="boss-test"
          id={activeBossTest.id}
          title={activeBossTest.title}
          subtitle={activeBossTest.subtitle}
          durationMinutes={activeBossTest.durationMinutes}
          passThresholdPercent={activeBossTest.passThresholdPercent}
          xpReward={activeBossTest.xpReward}
          badgeTitle={activeBossTest.badgeTitle}
          questions={activeBossTest.questions}
          onExit={handleReturnToPath}
          onComplete={({ score, totalQuestions, passed, timeSpentSec }) => {
            completeChapterTest(
              activeBossTest.id,
              score,
              totalQuestions,
              passed,
              activeBossTest.xpReward,
              timeSpentSec
            );
          }}
        />
      ) : view === 'mock-arena' ? (
        <>
          <TopBar activeNav="mock-arena" onSelectNav={handleNav} onOpenProfile={handleOpenProfile} />
          <GuestBanner />
          <MockExamArena onBackToPath={handleReturnToPath} />
        </>
      ) : view === 'profile' ? (
        <>
          <TopBar activeNav="profile" onSelectNav={handleNav} onOpenProfile={handleOpenProfile} />
          <GuestBanner />
          <ProfileView key={profileTab} initialTab={profileTab} onBack={handleReturnToPath} />
        </>
      ) : (
        <>
          <TopBar activeNav="path" onSelectNav={handleNav} onOpenProfile={handleOpenProfile} />
          <GuestBanner />
          <LearningPath
            onSelectLesson={handleOpenLesson}
            onSelectBossTest={handleOpenBossTest}
            onOpenMockArena={() => handleNav('mock-arena')}
          />
        </>
      )}

      <FloatingCasioWidget
        isOpen={showFloatingCalc}
        onClose={() => toggleFloatingCalc(false)}
      />

      {/* Login / register modal opened from the top bar or the guest banner */}
      <AuthModal />
    </div>
  );
};

export default App;
