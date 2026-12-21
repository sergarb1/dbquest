import { useState } from 'react';
import { TopHeader } from './components/TopHeader';
import { BottomNav } from './components/BottomNav';
import { CheatsheetDrawer } from './components/CheatsheetDrawer';
import { ProjectsView } from './components/levels/ProjectsView';
import { RoadmapView } from './components/levels/RoadmapView';
import { Level1Player, type PlayerProps } from './components/levels/Level1Player';
import { Level2Player } from './components/levels/Level2Player';
import { Level3Player } from './components/levels/Level3Player';
import { Level4Player } from './components/levels/Level4Player';
import { Level5Player } from './components/levels/Level5Player';
import { Level6Player } from './components/levels/Level6Player';
import { Level7Player } from './components/levels/Level7Player';
import { SandboxBuilder } from './views/SandboxBuilder';
import { MistakesView } from './views/MistakesView';
import { CheatsheetView } from './views/CheatsheetView';
import { challengeIndex } from './data/projects';
import { useProgress } from './hooks/useProgress';
import type { ProjectId, TabId } from './types/dbquest';

const playerByLevel: Record<number, React.ComponentType<PlayerProps>> = {
  1: Level1Player,
  2: Level2Player,
  3: Level3Player,
  4: Level4Player,
  5: Level5Player,
  6: Level6Player,
  7: Level7Player,
};

interface RetryTarget {
  projectId: ProjectId;
  levelId: number;
  challengeId: string;
}

/**
 * Shell de la app: proyectos → roadmap de un proyecto → player + overlays.
 */
export default function App() {
  const { setLastProject } = useProgress();
  const [tab, setTab] = useState<TabId>('mapa');
  const [activeProject, setActiveProject] = useState<ProjectId | null>(null);
  const [playingLevel, setPlayingLevel] = useState<number | null>(null);
  const [retry, setRetry] = useState<RetryTarget | null>(null);
  const [cheatsheetLevel, setCheatsheetLevel] = useState<number | null>(null);

  const Player = retry
    ? playerByLevel[retry.levelId]
    : playingLevel !== null
      ? playerByLevel[playingLevel]
      : null;

  const playerProject = retry?.projectId ?? activeProject;

  function exitPlayer() {
    setPlayingLevel(null);
    setRetry(null);
  }

  function openProject(projectId: ProjectId) {
    setActiveProject(projectId);
    setLastProject(projectId);
    setPlayingLevel(null);
    setRetry(null);
  }

  function openChallenge(challengeId: string) {
    const entry = challengeIndex[challengeId];
    if (!entry) return;
    setActiveProject(entry.project);
    setLastProject(entry.project);
    setRetry({
      projectId: entry.project,
      levelId: entry.levelId,
      challengeId,
    });
    setPlayingLevel(null);
  }

  const activeLevel = retry ? retry.levelId : playingLevel;

  return (
    <div className="relative mx-auto min-h-screen w-full max-w-md border-x border-borde bg-fondo shadow-2xl dark:bg-fondo">
      <TopHeader />

      <main className="min-h-[calc(100dvh-140px)]">
        {Player && activeLevel !== null && playerProject ? (
          <Player
            key={`${playerProject}-${activeLevel}-${retry?.challengeId ?? 'run'}`}
            projectId={playerProject}
            onlyId={retry?.challengeId}
            onExit={exitPlayer}
            onOpenCheatsheet={() => setCheatsheetLevel(activeLevel)}
          />
        ) : tab === 'mapa' ? (
          activeProject ? (
            <RoadmapView
              projectId={activeProject}
              onBack={() => {
                setActiveProject(null);
                setRetry(null);
              }}
              onStartLevel={(lvl) => setPlayingLevel(lvl)}
            />
          ) : (
            <ProjectsView onOpenProject={openProject} />
          )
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
          setActiveProject(null);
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
