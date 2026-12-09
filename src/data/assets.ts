/**
 * Centralized local asset registry.
 * All 30 verified static media files are hosted under public/assets/ to avoid remote hotlinking.
 * Loading policy:
 * - Hero banner & primary profile avatar: loading="eager"
 * - All non-hero images (projects, experiments, hover cards, Memory Box photos): loading="lazy"
 * - All Memory Box audio tracks: deferred on-demand playback (preload="none", never auto-preloaded)
 */

export const ASSETS = {
  profile: {
    primary: "/assets/profile/profile.webp",
    secondary: "/assets/profile/profile2.webp",
    socialBanner: "/assets/profile/social-banner.gif",
  },
  projects: {
    unitedAirAi: "/assets/projects/voice-rag.webp",
    sigmaGpt: "/assets/projects/linkshub.webp",
    wanderlust: "/assets/projects/wanderlust.webp",
    agenticRagPdf: "/assets/projects/agentic-rag-pdf.webp",
    langGraph: "/assets/projects/langgraph-agents.webp",
    lumbarSpine: "/assets/projects/lumbar-spine-mri.webp",
    emotionClassification: "/assets/projects/emotion-classification.webp",
    kubernetesBasics: "/assets/projects/kubernetes-basics.webp",
    cicdDemo: "/assets/projects/cicd-demo.webp",
    jenkinsDemo: "/assets/projects/jenkins-demo.webp",
  },
  experiments: {
    memoryBox: "/assets/experiments/memory-box.webp",
    vendingMachine: "/assets/experiments/vending-machine.webp",
    notFound404: "/assets/experiments/404.webp",
  },
  photos: {
    graduationDay: "/assets/photos/graduationdaywithfriends.webp",
    photo3: "/assets/photos/photo3.webp",
    photo4: "/assets/photos/photo4.webp",
    photo5: "/assets/photos/photo5.webp",
    photo6: "/assets/photos/photo6.webp",
    photo8: "/assets/photos/photo8.webp",
    photo10: "/assets/photos/photo10.webp",
    photo12: "/assets/photos/photo12.webp",
    photo13: "/assets/photos/photo13.webp",
    photo14: "/assets/photos/photo14.webp",
    photo15: "/assets/photos/photo15.webp",
  },
  music: {
    mcsher: "/assets/music/mcsher.mp3",
    mountains: "/assets/music/mountains.mp3",
    billieJean: "/assets/music/billieJean.mp3",
    raghunath: "/assets/music/raghunath.mp3",
    blindingLights: "/assets/music/blindingLights.mp3",
    nightchanges: "/assets/music/nightchanges.mp3",
    loveme: "/assets/music/loveme.mp3",
    dtmf: "/assets/music/dtmf.mp3",
    football: "/assets/music/football.mp3",
    getLucky: "/assets/music/getLucky.mp3",
    spiderMan: "/assets/music/spiderMan.mp3",
  },
} as const;

export type AssetLoadingHint = "eager" | "lazy" | "on-demand";
