import React, { useEffect, useRef } from 'react';
import { audioEngine } from '../audio/AudioEngine';
import { getLoopDuration, getLoopPosition } from '../audio/LoopMath';
import { theme } from '../app/theme';
import { GenrePill } from '../components/GenrePill';
import { GuitarStage } from '../components/GuitarStage';
import { Header } from '../components/Header';
import { ScrubberBar } from '../components/ScrubberBar';
import { UpNextList } from '../components/UpNextList';
import { useOrientation } from '../hooks/useOrientation';
import { usePlaybackSync } from '../hooks/usePlaybackSync';
import { useResponsiveStage } from '../hooks/useResponsiveStage';
import { usePlayerStore } from '../state/playerStore';
import { RotatePromptScreen } from './RotatePromptScreen';

interface Props {
  onBack: () => void;
}

export const PlayerScreen: React.FC<Props> = ({ onBack }) => {
  const { activeTrack, playing, currentTime, setPlaying, setCurrentTime, setActiveTrack, queue } =
    usePlayerStore();
  const orientation = useOrientation();
  const stageSize = useResponsiveStage();
  const syncState = usePlaybackSync(activeTrack, playing, currentTime);
  const rafRef = useRef<number>(0);
  const isMobile = stageSize.width < 768;

  useEffect(() => {
    audioEngine.load(activeTrack.audioUrl);
    setCurrentTime(0);
  }, [activeTrack, setCurrentTime]);

  useEffect(() => {
    const start = performance.now();
    const loopDuration = getLoopDuration(activeTrack.bpm, activeTrack.beatsPerBar, activeTrack.barsPerLoop);

    const tick = () => {
      if (activeTrack.audioUrl) {
        setCurrentTime(audioEngine.currentTime);
      } else {
        const elapsed = (performance.now() - start) / 1000;
        setCurrentTime(loopDuration > 0 ? elapsed % loopDuration : 0);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    if (playing) {
      if (activeTrack.audioUrl) {
        audioEngine.play();
      }
      rafRef.current = requestAnimationFrame(tick);
    } else {
      audioEngine.pause();
      cancelAnimationFrame(rafRef.current);
    }

    return () => cancelAnimationFrame(rafRef.current);
  }, [activeTrack, playing, setCurrentTime]);

  if (isMobile && orientation === 'portrait') {
    return <RotatePromptScreen />;
  }

  const loopDuration = getLoopDuration(activeTrack.bpm, activeTrack.beatsPerBar, activeTrack.barsPerLoop);
  const loopPos = getLoopPosition(currentTime, loopDuration);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: theme.colors.bg,
        fontFamily: theme.typography.fontFamily,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Header title={activeTrack.title} showBack onBack={onBack} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: `4px ${theme.spacing.lg}` }}>
        <span style={{ color: theme.colors.textMuted, fontSize: 13 }}>{activeTrack.artist}</span>
        <GenrePill genre={activeTrack.genre} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', padding: `${theme.spacing.md} ${theme.spacing.md}` }}>
        <div>
          <GuitarStage track={activeTrack} syncState={syncState} stageWidth={stageSize.width} />
          <ScrubberBar track={activeTrack} syncState={syncState} width={stageSize.width} />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 24, padding: theme.spacing.md }}>
        <button
          onClick={() => setPlaying(!playing)}
          style={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            background: theme.colors.accent,
            border: 'none',
            cursor: 'pointer',
            color: '#fff',
            fontSize: 22,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {playing ? '⏸' : '▶'}
        </button>
      </div>

      <div style={{ textAlign: 'center', padding: '0 16px 8px' }}>
        <span style={{ color: theme.colors.text, fontSize: 32, fontWeight: 800 }}>
          {activeTrack.chart[syncState.activeSegmentIndex].chord}
        </span>
        <span style={{ color: theme.colors.textMuted, fontSize: 13, marginLeft: 8 }}>
          Bar {syncState.currentBar + 1} of {activeTrack.barsPerLoop}
        </span>
      </div>

      <div style={{ textAlign: 'center', color: theme.colors.textMuted, fontSize: 12, marginBottom: 8 }}>
        {activeTrack.key} · {activeTrack.bpm} BPM · {activeTrack.timeSignature}
        {' · Loop: '}
        {loopPos.toFixed(1)}s / {loopDuration.toFixed(1)}s
      </div>

      <UpNextList
        queue={queue}
        activeId={activeTrack.id}
        onSelect={(track) => {
          setActiveTrack(track);
          setPlaying(false);
        }}
      />
    </div>
  );
};
