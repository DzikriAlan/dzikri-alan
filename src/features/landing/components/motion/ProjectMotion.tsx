import { aiSearchScenes, aiSearchTheme } from "./aiSearch";
import { Stage, type Scene, type Theme } from "./kit";
import { productScenes } from "./screens";

const PROJECTS: Record<string, { theme: Theme; scenes: Record<Scene, React.ReactNode> }> = { ...productScenes, "ai-search": { theme: aiSearchTheme, scenes: aiSearchScenes } };

interface ProjectMotionProps {
  readonly slug: string;
  readonly scene: Scene;
  readonly still: string;
}

export default function ProjectMotion({ slug, scene, still }: ProjectMotionProps) {
  const { theme, scenes } = PROJECTS[slug];
  return (
    <Stage theme={theme} label={slug.replace(/-/g, " ")} still={still}>
      {scenes[scene]}
    </Stage>
  );
}
