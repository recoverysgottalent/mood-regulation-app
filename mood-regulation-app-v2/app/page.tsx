"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Heart,
  Mic,
  Music,
  PenLine,
  RotateCcw,
  ShieldAlert,
  Smile,
  Frown,
  Meh,
  Sparkles,
  Video,
  Wind,
} from "lucide-react";

type EmotionId =
  | "anxious"
  | "sad"
  | "angry"
  | "overwhelmed"
  | "irritated"
  | "lonely"
  | "scared"
  | "numb";

type InterventionId =
  | "breathing"
  | "mantra"
  | "movement"
  | "journal"
  | "encouragement"
  | "music"
  | "video"
  | "podcast";

type Outcome = "better" | "same" | "worse";

type HistoryEntry = {
  emotion: EmotionId;
  intervention: InterventionId;
  contentId: number;
  outcome: Outcome;
  createdAt: string;
};

const emotions: { id: EmotionId; label: string; emoji: string; tone: string }[] = [
  { id: "anxious", label: "Anxious", emoji: "😰", tone: "bg-amber-50" },
  { id: "sad", label: "Sad", emoji: "😔", tone: "bg-blue-50" },
  { id: "angry", label: "Angry", emoji: "😠", tone: "bg-red-50" },
  { id: "overwhelmed", label: "Overwhelmed", emoji: "😵", tone: "bg-violet-50" },
  { id: "irritated", label: "Irritated", emoji: "😒", tone: "bg-orange-50" },
  { id: "lonely", label: "Lonely", emoji: "🥺", tone: "bg-sky-50" },
  { id: "scared", label: "Scared", emoji: "😟", tone: "bg-slate-50" },
  { id: "numb", label: "Numb", emoji: "😶", tone: "bg-zinc-50" },
];

const interventions: {
  id: InterventionId;
  label: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "breathing", label: "Breathing", desc: "A simple grounding exercise.", icon: Wind },
  { id: "mantra", label: "Mantra", desc: "A short phrase to steady your thoughts.", icon: Sparkles },
  { id: "movement", label: "Movement", desc: "A walk, pushups, stretching, or a reset.", icon: Heart },
  { id: "journal", label: "Journal", desc: "Put words to what you feel.", icon: PenLine },
  { id: "encouragement", label: "Encouragement", desc: "Supportive words and perspective.", icon: Sparkles },
  { id: "music", label: "Music", desc: "Something soothing or uplifting.", icon: Music },
  { id: "video", label: "Video", desc: "A short clip to regulate or distract.", icon: Video },
  { id: "podcast", label: "Podcast", desc: "A voice to settle your mind.", icon: Mic },
];

const primarySuggestions: InterventionId[] = ["breathing", "mantra", "movement", "journal", "encouragement"];

const contentLibrary = [
  {
    id: 1,
    type: "breathing" as InterventionId,
    title: "Box Breathing",
    target: ["anxious", "overwhelmed", "scared", "angry"] as EmotionId[],
    body: "Breathe in for 4, hold for 4, out for 4, hold for 4. Repeat 6 rounds. Relax your jaw and shoulders on each exhale.",
    duration: "2 min",
  },
  {
    id: 2,
    type: "journal" as InterventionId,
    title: "Name It, Don’t Fight It",
    target: ["sad", "angry", "irritated", "lonely", "numb"] as EmotionId[],
    body: "Write for 2 minutes: What happened? What am I feeling? What do I need right now? What is one kind next step?",
    duration: "3 min",
  },
  {
    id: 3,
    type: "encouragement" as InterventionId,
    title: "Gentle Reframe",
    target: ["sad", "anxious", "lonely", "overwhelmed"] as EmotionId[],
    body: "This feeling is real, but it is not the whole story. I do not need to solve my entire life right now. I only need one steady next step.",
    duration: "1 min",
  },
  {
    id: 4,
    type: "music" as InterventionId,
    title: "Calm Instrumental Reset",
    target: ["anxious", "sad", "lonely", "overwhelmed"] as EmotionId[],
    body: "Add your own Spotify or YouTube playlist URL here for a soothing reset track list.",
    duration: "10–20 min",
  },
  {
    id: 5,
    type: "video" as InterventionId,
    title: "Short Grounding Video",
    target: ["anxious", "scared", "overwhelmed"] as EmotionId[],
    body: "Replace with a real grounding or calming video embed. Ideal length: under 5 minutes.",
    duration: "3–5 min",
  },
  {
    id: 6,
    type: "podcast" as InterventionId,
    title: "Steady Voice Check-In",
    target: ["lonely", "sad", "numb", "anxious"] as EmotionId[],
    body: "Replace with a short podcast or audio clip that feels warm, reassuring, and slow.",
    duration: "5–10 min",
  },
  {
    id: 7,
    type: "music" as InterventionId,
    title: "Energy Shift Playlist",
    target: ["irritated", "numb", "sad"] as EmotionId[],
    body: "Use this slot for more uplifting music when the user needs activation rather than calming.",
    duration: "10–15 min",
  },
  {
    id: 8,
    type: "encouragement" as InterventionId,
    title: "Anger Slowdown Prompt",
    target: ["angry", "irritated"] as EmotionId[],
    body: "Before reacting, ask: What am I protecting right now? What outcome do I actually want? What response will help me respect myself later?",
    duration: "2 min",
  },
  {
    id: 9,
    type: "mantra" as InterventionId,
    title: "Steady and Safe",
    target: ["anxious", "scared", "overwhelmed"] as EmotionId[],
    body: "Repeat slowly for one minute: I am safe in this moment. I can slow down. I do not have to solve everything right now.",
    duration: "1 min",
  },
  {
    id: 10,
    type: "mantra" as InterventionId,
    title: "Let the Wave Pass",
    target: ["angry", "irritated", "sad"] as EmotionId[],
    body: "Repeat: This is a wave, not a command. I can feel this without becoming it. I can choose my next move.",
    duration: "1 min",
  },
  {
    id: 11,
    type: "movement" as InterventionId,
    title: "Ten-Minute Reset Walk",
    target: ["anxious", "sad", "irritated", "overwhelmed"] as EmotionId[],
    body: "Walk for 10 minutes without your phone if possible. Match your steps to a slower breath for the first 2 minutes, then let your pace settle naturally.",
    duration: "10 min",
  },
  {
    id: 12,
    type: "movement" as InterventionId,
    title: "Pushups + Cold Water Reset",
    target: ["angry", "numb", "irritated"] as EmotionId[],
    body: "Do 10 pushups, then splash cold water on your face for 15 seconds. Stand still for one minute and notice whether your body feels different.",
    duration: "3 min",
  },
  {
    id: 13,
    type: "breathing" as InterventionId,
    title: "Long Exhale Downshift",
    target: ["anxious", "angry", "scared", "irritated"] as EmotionId[],
    body: "Inhale for 4 through the nose, exhale for 8 through the mouth. Repeat 8 rounds. Let the exhale be soft, not forced.",
    duration: "3 min",
  },
  {
    id: 14,
    type: "movement" as InterventionId,
    title: "Shake Out the Static",
    target: ["numb", "overwhelmed", "sad"] as EmotionId[],
    body: "Stand up and shake out your hands, shoulders, and legs for 60 seconds. Then stretch overhead for 3 breaths and roll your shoulders back 10 times.",
    duration: "2 min",
  },
];

const dangerKeywords = ["self-harm", "suicide", "kill myself", "end it", "hurt myself", "not safe", "harm someone"];
const starterHistory: HistoryEntry[] = [
  { emotion: "anxious", intervention: "breathing", contentId: 1, outcome: "better", createdAt: new Date().toISOString() },
  { emotion: "anxious", intervention: "mantra", contentId: 9, outcome: "better", createdAt: new Date().toISOString() },
  { emotion: "angry", intervention: "movement", contentId: 12, outcome: "better", createdAt: new Date().toISOString() },
  { emotion: "sad", intervention: "encouragement", contentId: 3, outcome: "better", createdAt: new Date().toISOString() },
  { emotion: "overwhelmed", intervention: "breathing", contentId: 13, outcome: "better", createdAt: new Date().toISOString() },
];

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function Card(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={cn("rounded-[28px] bg-white shadow-sm border border-slate-100", props.className)} />;
}

function Button({
  className,
  variant = "primary",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "outline" | "secondary" }) {
  const styles =
    variant === "outline"
      ? "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
      : variant === "secondary"
      ? "bg-slate-100 text-slate-900 hover:bg-slate-200"
      : "bg-slate-900 text-white hover:bg-slate-800";
  return (
    <button
      {...props}
      className={cn(
        "inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50",
        styles,
        className
      )}
    />
  );
}

function Progress({ value }: { value: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
      <div className="h-full rounded-full bg-slate-900 transition-all" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

function Badge({ children, secondary = false, outline = false }: { children: React.ReactNode; secondary?: boolean; outline?: boolean }) {
  const style = outline
    ? "border border-slate-300 bg-white text-slate-700"
    : secondary
    ? "bg-slate-100 text-slate-800"
    : "bg-slate-900 text-white";
  return <span className={cn("inline-flex rounded-full px-3 py-1 text-xs font-medium", style)}>{children}</span>;
}

function getSuggestedContent(emotion: EmotionId, preferredType: InterventionId, history: HistoryEntry[]) {
  const emotionDefaults: Record<EmotionId, InterventionId[]> = {
    anxious: ["breathing", "mantra", "movement", "music", "podcast", "video", "journal", "encouragement"],
    overwhelmed: ["breathing", "movement", "mantra", "journal", "encouragement", "music", "video", "podcast"],
    angry: ["movement", "breathing", "mantra", "journal", "encouragement", "music", "video", "podcast"],
    irritated: ["movement", "breathing", "mantra", "music", "journal", "encouragement", "video", "podcast"],
    sad: ["movement", "encouragement", "journal", "music", "podcast", "mantra", "video", "breathing"],
    lonely: ["encouragement", "podcast", "journal", "music", "mantra", "video", "breathing", "movement"],
    scared: ["breathing", "mantra", "encouragement", "video", "podcast", "music", "journal", "movement"],
    numb: ["movement", "music", "podcast", "journal", "encouragement", "mantra", "video", "breathing"],
  };

  const matches = contentLibrary.filter((item) => item.type === preferredType && item.target.includes(emotion));
  const scored = matches.map((item) => {
    const relevant = history.filter(
      (entry) => entry.emotion === emotion && entry.intervention === preferredType && entry.contentId === item.id
    );
    const helpful = relevant.filter((entry) => entry.outcome === "better").length;
    const neutral = relevant.filter((entry) => entry.outcome === "same").length;
    const worse = relevant.filter((entry) => entry.outcome === "worse").length;
    const preferenceRank = emotionDefaults[emotion].indexOf(preferredType);
    const preferenceBoost = preferenceRank === -1 ? 0 : Math.max(0, 4 - preferenceRank);
    return { ...item, score: helpful * 4 + neutral - worse * 3 + preferenceBoost };
  });
  return scored.sort((a, b) => b.score - a.score)[0] ?? matches[0] ?? null;
}

export default function Page() {
  const [step, setStep] = useState(1);
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionId | null>(null);
  const [intensity, setIntensity] = useState(5);
  const [selectedIntervention, setSelectedIntervention] = useState<InterventionId | null>(null);
  const [sessionNote, setSessionNote] = useState("");
  const [afterNote, setAfterNote] = useState("");
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>(starterHistory);

  useEffect(() => {
    const raw = window.localStorage.getItem("reset-app-history");
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as HistoryEntry[];
        if (Array.isArray(parsed) && parsed.length) setHistory(parsed);
      } catch {}
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("reset-app-history", JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Enter") return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const inTextField = tag === "textarea" || tag === "input";

      if (step === 1 && selectedEmotion && !inTextField) {
        event.preventDefault();
        setStep(2);
      }
      if (step === 2 && selectedIntervention && !inTextField) {
        event.preventDefault();
        setStep(3);
      }
      if (step === 3 && !inTextField) {
        event.preventDefault();
        setStep(4);
      }
      if (step === 4 && outcome && !inTextField) {
        event.preventDefault();
        finishSession();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [step, selectedEmotion, selectedIntervention, outcome]);

  const suggestion = useMemo(() => {
    if (!selectedEmotion || !selectedIntervention) return null;
    return getSuggestedContent(selectedEmotion, selectedIntervention, history);
  }, [selectedEmotion, selectedIntervention, history]);

  const trendSummary = useMemo(() => {
    return interventions
      .map((item) => {
        const items = history.filter((entry) => entry.intervention === item.id);
        const better = items.filter((entry) => entry.outcome === "better").length;
        return { label: item.label, total: items.length, better };
      })
      .filter((item) => item.total > 0)
      .sort((a, b) => b.better - a.better);
  }, [history]);

  const crisisTriggered = dangerKeywords.some((keyword) =>
    `${sessionNote} ${afterNote}`.toLowerCase().includes(keyword)
  );

  function resetFlow() {
    setStep(1);
    setSelectedEmotion(null);
    setIntensity(5);
    setSelectedIntervention(null);
    setSessionNote("");
    setAfterNote("");
    setOutcome(null);
  }

  function finishSession() {
    if (selectedEmotion && selectedIntervention && suggestion && outcome) {
      setHistory((current) => [
        ...current,
        {
          emotion: selectedEmotion,
          intervention: selectedIntervention,
          contentId: suggestion.id,
          outcome,
          createdAt: new Date().toISOString(),
        },
      ]);
    }
    setStep(5);
  }

  const progress = (step / 5) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-600">
              <Heart className="h-5 w-5" />
              Behavior Modification & Emotional Regulation
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">A calm place to reset</h1>
            <p className="mt-1 text-sm text-slate-600">Check in, choose support, reflect, and let the app learn what actually helps you.</p>
          </div>

          <Button variant="outline" onClick={resetFlow}>
            <RotateCcw className="mr-2 h-4 w-4" />
            Start over
          </Button>
        </div>

        <Card className="mb-6 p-5">
          <div className="mb-2 flex items-center justify-between text-sm text-slate-600">
            <span>Session progress</span>
            <span>Step {step} of 5</span>
          </div>
          <Progress value={progress} />
        </Card>

        <div className="grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {step === 1 && (
                <Card className="p-6">
                  <h2 className="text-2xl font-semibold text-slate-900">Hey, how are you doing?</h2>
                  <p className="mt-1 text-sm text-slate-600">Choose the emotion that feels closest to what is happening right now.</p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {emotions.map((emotion) => (
                      <button
                        key={emotion.id}
                        onClick={() => setSelectedEmotion(emotion.id)}
                        className={cn(
                          "rounded-[28px] border p-4 text-left transition hover:shadow-sm",
                          emotion.tone,
                          selectedEmotion === emotion.id ? "border-slate-900 ring-2 ring-slate-200" : "border-slate-200"
                        )}
                      >
                        <div className="text-3xl">{emotion.emoji}</div>
                        <div className="mt-3 font-medium text-slate-900">{emotion.label}</div>
                      </button>
                    ))}
                  </div>

                  <div className="mt-6">
                    <label className="mb-2 block text-sm font-medium text-slate-700">How intense is it right now? ({intensity}/10)</label>
                    <input type="range" min="1" max="10" value={intensity} onChange={(e) => setIntensity(Number(e.target.value))} className="w-full" />
                  </div>

                  <div className="mt-6">
                    <label className="mb-2 block text-sm font-medium text-slate-700">Anything you want to note before you begin?</label>
                    <textarea
                      value={sessionNote}
                      onChange={(e) => setSessionNote(e.target.value)}
                      className="min-h-28 w-full rounded-2xl border border-slate-200 p-3 text-sm outline-none ring-0 placeholder:text-slate-400 focus:border-slate-400"
                      placeholder="Optional. Example: I had a hard conversation, I feel wound up, and I can’t settle down."
                    />
                  </div>

                  <div className="mt-6 flex justify-end">
                    <Button disabled={!selectedEmotion} onClick={() => setStep(2)}>
                      Continue ↵
                    </Button>
                  </div>
                </Card>
              )}

              {step === 2 && (
                <Card className="p-6">
                  <h2 className="text-2xl font-semibold text-slate-900">What do you think might help?</h2>
                  <p className="mt-1 text-sm text-slate-600">Technique-first options are prioritized before media suggestions.</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge secondary>Suggested first: breathing, mantra, movement</Badge>
                  </div>

                  <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {[...interventions]
                      .sort((a, b) => Number(!primarySuggestions.includes(a.id)) - Number(!primarySuggestions.includes(b.id)))
                      .map((item) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            onClick={() => setSelectedIntervention(item.id)}
                            className={cn(
                              "rounded-[28px] border bg-white p-4 text-left transition hover:shadow-sm",
                              selectedIntervention === item.id ? "border-slate-900 ring-2 ring-slate-200" : "border-slate-200"
                            )}
                          >
                            <Icon className="mb-3 h-5 w-5 text-slate-700" />
                            <div className="font-medium text-slate-900">{item.label}</div>
                            <div className="mt-1 text-sm text-slate-600">{item.desc}</div>
                          </button>
                        );
                      })}
                  </div>

                  <div className="mt-6 flex justify-between">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      Back
                    </Button>
                    <Button disabled={!selectedIntervention} onClick={() => setStep(3)}>
                      Show recommendation ↵
                    </Button>
                  </div>
                </Card>
              )}

              {step === 3 && suggestion && (
                <Card className="p-6">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <Badge>{emotions.find((item) => item.id === selectedEmotion)?.label}</Badge>
                    <Badge secondary>{interventions.find((item) => item.id === selectedIntervention)?.label}</Badge>
                  </div>

                  <h2 className="text-2xl font-semibold text-slate-900">Here’s a good next step</h2>
                  <p className="mt-1 text-sm text-slate-600">The ranking now favors techniques first and learns from better, same, and worse outcomes.</p>

                  <div className="mt-6 rounded-[28px] border border-slate-200 bg-slate-50 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold text-slate-900">{suggestion.title}</h3>
                        <p className="mt-1 text-sm text-slate-500">Suggested time: {suggestion.duration}</p>
                      </div>
                      <Badge outline>Smarter MVP</Badge>
                    </div>
                    <p className="mt-4 leading-7 text-slate-700">{suggestion.body}</p>
                  </div>

                  {(selectedIntervention === "music" || selectedIntervention === "video" || selectedIntervention === "podcast") && (
                    <div className="mt-4 rounded-[28px] border border-dashed border-slate-300 p-5 text-sm text-slate-600">
                      Replace this area with an embed, real media URL, or API-fed recommendation list.
                    </div>
                  )}

                  <div className="mt-6 flex justify-between">
                    <Button variant="outline" onClick={() => setStep(2)}>
                      Back
                    </Button>
                    <Button onClick={() => setStep(4)}>I tried it ↵</Button>
                  </div>
                </Card>
              )}

              {step === 4 && (
                <Card className="p-6">
                  <h2 className="text-2xl font-semibold text-slate-900">How do you feel now?</h2>
                  <p className="mt-1 text-sm text-slate-600">Your feedback helps the tool learn what works best for you.</p>

                  <div className="mt-6 grid gap-3 md:grid-cols-3">
                    {[
                      { id: "better" as Outcome, label: "Better", icon: Smile },
                      { id: "same" as Outcome, label: "About the same", icon: Meh },
                      { id: "worse" as Outcome, label: "Worse", icon: Frown },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setOutcome(item.id)}
                          className={cn(
                            "rounded-[28px] border p-4 text-left transition hover:shadow-sm",
                            outcome === item.id ? "border-slate-900 ring-2 ring-slate-200" : "border-slate-200"
                          )}
                        >
                          <Icon className="mb-3 h-5 w-5 text-slate-700" />
                          <div className="font-medium text-slate-900">{item.label}</div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6">
                    <label className="mb-2 block text-sm font-medium text-slate-700">Anything else you want to note?</label>
                    <textarea
                      value={afterNote}
                      onChange={(e) => setAfterNote(e.target.value)}
                      className="min-h-28 w-full rounded-2xl border border-slate-200 p-3 text-sm outline-none placeholder:text-slate-400 focus:border-slate-400"
                      placeholder="Optional. Example: The breathing helped a little, but I still feel activated."
                    />
                  </div>

                  <div className="mt-6 flex justify-between">
                    <Button variant="outline" onClick={() => setStep(3)}>
                      Back
                    </Button>
                    <Button disabled={!outcome} onClick={finishSession}>
                      Finish session ↵
                    </Button>
                  </div>
                </Card>
              )}

              {step === 5 && (
                <Card className="p-6">
                  <h2 className="text-2xl font-semibold text-slate-900">Session complete</h2>
                  <p className="mt-1 text-sm text-slate-600">This is where the product starts becoming more useful over time.</p>

                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
                      <h3 className="text-lg font-semibold text-slate-900">What the app learned</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-700">For this session, the app recorded your starting emotion, the type of support you chose, the content shown, and whether it helped.</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {selectedEmotion && <Badge>Emotion: {selectedEmotion}</Badge>}
                        {selectedIntervention && <Badge secondary>Support: {selectedIntervention}</Badge>}
                        {outcome && <Badge outline>Outcome: {outcome}</Badge>}
                      </div>
                    </div>

                    <div className="rounded-[28px] border border-slate-200 p-5">
                      <h3 className="text-lg font-semibold text-slate-900">Suggested next iteration</h3>
                      <ul className="mt-3 space-y-2 text-sm text-slate-700">
                        <li>• Save sessions to a real database</li>
                        <li>• Add authentic media links only where media is truly helpful</li>
                        <li>• Keep techniques first for anxious, angry, and overwhelmed states</li>
                        <li>• Add lightweight onboarding and an account option later</li>
                      </ul>
                    </div>
                  </div>

                  {crisisTriggered && (
                    <div className="mt-5 rounded-[28px] border border-rose-200 bg-rose-50 p-5">
                      <div className="flex items-start gap-3">
                        <ShieldAlert className="mt-0.5 h-5 w-5 text-rose-700" />
                        <div>
                          <h3 className="font-semibold text-rose-900">You may need more support right now</h3>
                          <p className="mt-2 text-sm leading-6 text-rose-800">If you are in immediate danger or think you may hurt yourself or someone else, call emergency services now. In the U.S. and Canada, you can also call or text 988 for immediate crisis support.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex gap-3">
                    <Button onClick={resetFlow}>Start another check-in</Button>
                  </div>
                </Card>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="space-y-6">
            <Card className="p-5">
              <div className="flex items-center gap-2 text-lg font-semibold text-slate-900">
                <BarChart3 className="h-5 w-5" />
                Personal trends
              </div>
              <p className="mt-1 text-sm text-slate-600">Simple MVP analytics based on stored feedback.</p>

              <div className="mt-4 space-y-3">
                {trendSummary.length ? (
                  trendSummary.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-slate-200 p-3">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-900">{item.label}</span>
                        <span className="text-sm text-slate-500">{item.better}/{item.total} helpful</span>
                      </div>
                      <div className="mt-2">
                        <Progress value={(item.better / item.total) * 100} />
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-600">No trend data yet.</p>
                )}
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="text-lg font-semibold text-slate-900">Builder notes</h3>
              <p className="mt-1 text-sm text-slate-600">What to wire up next after validating the concept.</p>

              <div className="mt-4 space-y-3 text-sm text-slate-700">
                <div className="rounded-2xl bg-slate-50 p-3">1. Keep technique suggestions dominant before media.</div>
                <div className="rounded-2xl bg-slate-50 p-3">2. Save sessions to Supabase or Firebase.</div>
                <div className="rounded-2xl bg-slate-50 p-3">3. Add authentication only after the core loop feels right.</div>
                <div className="rounded-2xl bg-slate-50 p-3">4. Add a stronger safety flow for crisis language and urgent escalation.</div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
