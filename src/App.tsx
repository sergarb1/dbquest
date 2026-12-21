import { useState } from 'react';
import { TopHeader } from './components/TopHeader';
import { BottomNav } from './components/BottomNav';
import { CheatsheetDrawer } from './components/CheatsheetDrawer';
import { RoadmapView } from './components/levels/RoadmapView';
import { Level1Player, type PlayerProps } from './components/levels/Level1Player';
import { Level2Player } from './components/levels/Level2Player';
import { Level3Player } from './components/levels/Level3Player';
import { Level4Player } from './components/levels/Level4Player';
import { Level5Player } from './components/levels/Level5Player';
import { Level6Player } from './components/levels/Level6Player';
import { SandboxBuilder } from './views/SandboxBuilder';
import { MistakesView } from './views/MistakesView';
import { CheatsheetView } from './views/CheatsheetView';
import type { TabId } from './types/dbquest';

const playerByLevel: Record<number, React.ComponentType<PlayerProps>> = {
  1: Level1Player,
  2: Level2Player,
  3: Level3Player,
  4: Level4Player,
  5: Level5Player,
  6: Level6Player,
};

interface RetryTarget {
  levelId: number;
  challengeId: string;
}

/**
 * Shell de la app: pestañas inferiores + pantalla de nivel + overlays.
 */
export default function App() {
  const [tab, setTab] = useState<TabId>('mapa');
  const [playingLevel, setPlayingLevel] = useState<number | null>(null);
  const [retry, setRetry] = useState<RetryTarget | null>(null);
  const [cheatsheetLevel, setCheatsheetLevel] = useState<number | null>(null);

  const Player = retry
    ? playerByLevel[retry.levelId]
    : playingLevel !== null
      ? playerByLevel[playingLevel]
      : null;

  function exitPlayer() {
    setPlayingLevel(null);
    setRetry(null);
  }

  function openChallenge(levelId: number, challengeId: string) {
    setRetry({ levelId, challengeId });
    setPlayingLevel(null);
  }

  const activeLevel = retry ? retry.levelId : playingLevel;

  return (
    <div className="relative mx-auto min-h-screen w-full max-w-md border-x border-borde bg-fondo shadow-2xl dark:bg-fondo">
      <TopHeader />

      <main className="min-h-[calc(100dvh-140px)]">
        {Player && activeLevel !== null ? (
          <Player
            key={`${activeLevel}-${retry?.challengeId ?? 'run'}`}
            onlyId={retry?.challengeId}
            onExit={exitPlayer}
            onOpenCheatsheet={() => setCheatsheetLevel(activeLevel)}
          />
        ) : tab === 'mapa' ? (
          <RoadmapView onStartLevel={(lvl) => setPlayingLevel(lvl)} />
        ) : tab === 'crear' ? (
          <SandboxBuilder />
        ) : tab === 'fallos' ? (
          <MistakesView onOpenChallenge={openChallenge} />
        ) : (
          <CheatsheetView />
        )}
      </main>

      <BottomNav
        active={tab}
        onChange={(t) => {
          setTab(t);
          setPlayingLevel(null);
          setRetry(null);
        }}
      />

      {cheatsheetLevel !== null && (
        <CheatsheetDrawer
          levelId={cheatsheetLevel}
          onClose={() => setCheatsheetLevel(null)}
        />
      )}
    </div>
  );
}
