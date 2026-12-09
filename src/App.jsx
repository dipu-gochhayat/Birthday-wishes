import React, { useState } from 'react';
import PasswordGate from './components/PasswordGate';
import CurtainStage from './components/CurtainStage';
import RibbonHero from './components/RibbonHero';
import PolaroidBoard from './components/PolaroidBoard';
import ScrapbookSection from './components/ScrapbookSection';
import PhotoUniverse3D from './components/PhotoUniverse3D';
import IPhoneChatSection from './components/IPhoneChatSection';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [musicTrigger, setMusicTrigger] = useState(0);

  const handleUnlock = () => {
    setUnlocked(true);
    setMusicTrigger((t) => t + 1);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const scrollToRibbon = () => {
    const el = document.getElementById('ribbon-hero');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!unlocked) {
    return <PasswordGate onUnlock={handleUnlock} />;
  }

  return (
    <main className="relative w-full min-h-screen overflow-x-hidden">
      {/* Stage 1: Red Curtains + 19 Fire Dissolve -> 20 + Balloons + Hearts + Firecrackers */}
      <CurtainStage onScrollNext={scrollToRibbon} />

      {/* Stage 2: Happy Birthday Sweety + Curved Photo Loop-de-Loop */}
      <RibbonHero />

      {/* Stage 3: Draggable Polaroid Pinboard + Interactive Butterflies */}
      <PolaroidBoard />

      {/* Stage 4: Interactive Navy & Gold Floral Memory Book */}
      <ScrapbookSection />

      {/* Stage 5: 3D Space Photo Universe */}
      <PhotoUniverse3D />

      {/* Stage 6: iPhone iMessage Typing Finale */}
      <IPhoneChatSection />

      {/* Persistent Floating Music Player Pill (Looping Hey Shona) */}
      <MusicPlayer autoStartTrigger={musicTrigger} />
    </main>
  );
}
