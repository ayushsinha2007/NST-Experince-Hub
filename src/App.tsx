import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AICreatorActivity } from './activities/AICreator/AICreatorActivity';
import { AIDetectiveActivity } from './activities/AIDetective/AIDetectiveActivity';
import { BrainTestActivity } from './activities/BrainTest/BrainTestActivity';
import { CodeCrackerActivity } from './activities/CodeCracker/CodeCrackerActivity';
import { OpticalIllusionsActivity } from './activities/OpticalIllusions/OpticalIllusionsActivity';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { VolunteerPanel } from './components/VolunteerPanel';
import { HomePage } from './pages/HomePage';
import type { ActivityId, UsageCounts } from './types/hub';
import {
  getOrCreateVisitorSessionToken,
  getUsageCounts,
  incrementUsageCount,
  resetAllSessionData,
} from './utils/storage';

export function App() {
  const [activeActivity, setActiveActivity] = useState<ActivityId | null>(null);
  const [sessionEpoch, setSessionEpoch] = useState(1);
  const [usageCounts, setUsageCounts] = useState<UsageCounts>(() => getUsageCounts());
  const [volunteerOpen, setVolunteerOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    getOrCreateVisitorSessionToken();
  }, []);

  // Track browser fullscreen state
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Discreet Shift+V shortcut for volunteers
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.shiftKey && event.key.toLowerCase() === 'v') {
        const tag = (event.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        event.preventDefault();
        setVolunteerOpen((prev) => !prev);
      } else if (event.key === 'Escape' && volunteerOpen) {
        setVolunteerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [volunteerOpen]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked in embedded previews; ignore gracefully
    }
  }, []);

  const handleGoHome = useCallback(() => {
    setActiveActivity(null);
    setSessionEpoch((e) => e + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLaunchActivity = useCallback((id: ActivityId) => {
    const updated = incrementUsageCount(id);
    setUsageCounts(updated);
    setActiveActivity(id);
    setSessionEpoch((e) => e + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRestartCurrent = useCallback(() => {
    if (!activeActivity) return;
    const updated = incrementUsageCount(activeActivity);
    setUsageCounts(updated);
    setSessionEpoch((e) => e + 1);
  }, [activeActivity]);

  const handleRestartTrackedInsideActivity = useCallback(() => {
    if (!activeActivity) return;
    const updated = incrementUsageCount(activeActivity);
    setUsageCounts(updated);
  }, [activeActivity]);

  const handleResetCurrentSession = useCallback(() => {
    setActiveActivity(null);
    setSessionEpoch((e) => e + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleResetAllData = useCallback(() => {
    const freshCounts = resetAllSessionData();
    setUsageCounts(freshCounts);
    setActiveActivity(null);
    setSessionEpoch((e) => e + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderActivity = () => {
    if (!activeActivity) {
      return <HomePage onSelectActivity={handleLaunchActivity} />;
    }

    const key = `${activeActivity}-${sessionEpoch}`;
    switch (activeActivity) {
      case 'ai-detective':
        return (
          <AIDetectiveActivity
            key={key}
            onHome={handleGoHome}
            onRestartTracked={handleRestartTrackedInsideActivity}
          />
        );
      case 'brain-test':
        return (
          <BrainTestActivity
            key={key}
            onHome={handleGoHome}
            onRestartTracked={handleRestartTrackedInsideActivity}
          />
        );
      case 'code-cracker':
        return (
          <CodeCrackerActivity
            key={key}
            onHome={handleGoHome}
            onRestartTracked={handleRestartTrackedInsideActivity}
          />
        );
      case 'ai-creator':
        return (
          <AICreatorActivity
            key={key}
            onHome={handleGoHome}
            onRestartTracked={handleRestartTrackedInsideActivity}
          />
        );
      case 'optical-illusions':
        return (
          <OpticalIllusionsActivity
            key={key}
            onHome={handleGoHome}
            onRestartTracked={handleRestartTrackedInsideActivity}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh flex-col bg-ivory text-navy">
        <Header
          activeActivity={activeActivity}
          onGoHome={handleGoHome}
          onSelectActivity={handleLaunchActivity}
          onOpenVolunteer={() => setVolunteerOpen(true)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />

        <main className="flex-1">{renderActivity()}</main>

        <Footer />

        <VolunteerPanel
          isOpen={volunteerOpen}
          onClose={() => setVolunteerOpen(false)}
          activeActivity={activeActivity}
          usageCounts={usageCounts}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onGoHome={handleGoHome}
          onLaunchActivity={handleLaunchActivity}
          onRestartCurrentActivity={handleRestartCurrent}
          onResetCurrentSession={handleResetCurrentSession}
          onResetAllData={handleResetAllData}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
