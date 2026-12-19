import React, { useEffect, useMemo, useRef, useState } from "react";

const FONT_OPTIONS = [
  "Inter, system-ui, sans-serif",
  "Georgia, serif",
  "'Poppins', system-ui, sans-serif",
  "'Roboto Mono', monospace",
];

const CROSS_STYLES = [
  { id: "simple", label: "Simple X" },
  { id: "circle", label: "Circle X" },
  { id: "rounded", label: "Rounded Box" },
];

const createOption = (index) => ({
  id: `opt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  label: `Option ${index + 1}`,
});

const createQuestion = (index) => ({
  id: `q-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 6)}`,
  title: `Question ${index + 1}`,
  subtitle: "Choose the option that best describes your experience.",
  options: [createOption(0), createOption(1)],
  allowComments: true,
  commentPlaceholder: "Add additional comments (optional)...",
  logic: {
    enabled: false,
    optionId: "",
    action: "thank-you", // "next" | "thank-you" | "url"
    redirectUrl: "https://example.com",
  },
  submitText: "Continue",
});

const INITIAL_CONFIG = {
  // Content: Introduction
  questionCount: 2,
  headerTitle: "Customer Feedback Survey",
  headerSubtitle: "Takes less than 30 seconds.",

  // Content: Questions
  questions: [createQuestion(0), createQuestion(1)],

  // Content: Thank You Page
  thankYou: {
    enabled: true,
    title: "Thank you!",
    subtitle: "Your response has been recorded.",
    ctaText: "Done",
    redirectType: "close", // "close" | "url"
    redirectUrl: "https://example.com",
    media: null, // { name, type, isLottie, url }
  },

  // Styling: Appearance & Display
  appearance: {
    bgColor: "#ffffff",
    radius: { tl: 24, tr: 24, bl: 24, br: 24 },
    delaySeconds: 0,
    backdropColor: "#0f172a",
    backdropOpacity: 0.65,
  },

  // Styling: Question Title
  questionTitleStyle: {
    color: "#0f172a",
    fontFamily: FONT_OPTIONS[0],
    fontSize: 20,
    fontWeight: "700",
    italic: false,
    underline: false,
    align: "left",
    margin: { top: 0, right: 0, bottom: 6, left: 0 },
  },

  // Styling: Subtitle
  subtitleStyle: {
    color: "#475569",
    fontFamily: FONT_OPTIONS[0],
    fontSize: 14,
    fontWeight: "400",
    italic: false,
    underline: false,
    align: "left",
    margin: { top: 0, right: 0, bottom: 16, left: 0 },
  },

  // Styling: Option List
  optionListStyle: {
    layout: "radio", // "radio" | "checkbox" | "filled"
    height: 48,
    bulletSpacing: 12,
    optionSpacing: 10,
    radius: 12,
  },

  // Styling: Selected Option
  selectedOptionStyle: {
    borderColor: "#4f46e5",
    textColor: "#312e81",
    bgColor: "#eef2ff",
    borderWidth: 2,
    fontFamily: FONT_OPTIONS[0],
    fontSize: 14,
    fontWeight: "600",
    italic: false,
    align: "left",
  },

  // Styling: Unselected Option
  unselectedOptionStyle: {
    borderColor: "#cbd5e1",
    textColor: "#1e293b",
    bgColor: "#ffffff",
    borderWidth: 1,
    fontFamily: FONT_OPTIONS[0],
    fontSize: 14,
    fontWeight: "400",
    italic: false,
    align: "left",
  },

  // Styling: Additional Comments
  commentStyle: {
    borderColor: "#cbd5e1",
    textColor: "#0f172a",
    bgColor: "#f8fafc",
    borderWidth: 1,
    fontFamily: FONT_OPTIONS[0],
    fontSize: 13,
    fontWeight: "400",
    italic: false,
    align: "left",
  },

  // Styling: CTA Button
  ctaStyle: {
    fullWidth: true,
    borderColor: "#4f46e5",
    textColor: "#ffffff",
    bgColor: "#4f46e5",
    fontFamily: FONT_OPTIONS[0],
    fontSize: 14,
    fontWeight: "600",
    italic: false,
    height: 46,
    width: 180,
    borderWidth: 1,
    radius: { tl: 12, tr: 12, bl: 12, br: 12 },
    align: "center",
    margin: { top: 16, right: 0, bottom: 0, left: 0 },
  },

  // Styling: Cross Button
  crossStyle: {
    enabled: true,
    variant: "circle", // "simple" | "circle" | "rounded"
    customIconUrl: "",
    crossColor: "#334155",
    fillColor: "#f1f5f9",
    strokeColor: "#cbd5e1",
    size: 32,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  },

  // Styling: Thank You Page
  thankYouStyle: {
    titleColor: "#0f172a",
    titleFont: FONT_OPTIONS[0],
    titleSize: 22,
    titleWeight: "700",
    titleItalic: false,
    titleAlign: "center",
    titleMargin: { top: 8, right: 0, bottom: 6, left: 0 },

    subtitleColor: "#475569",
    subtitleFont: FONT_OPTIONS[0],
    subtitleSize: 14,
    subtitleWeight: "400",
    subtitleItalic: false,
    subtitleAlign: "center",
    subtitleMargin: { top: 0, right: 0, bottom: 16, left: 0 },

    mediaWidth: 120,
    mediaHeight: 120,
    mediaMargin: { top: 0, right: 0, bottom: 12, left: 0 },

    buttonFullWidth: true,
    buttonBorderColor: "#0f172a",
    buttonTextColor: "#ffffff",
    buttonBgColor: "#0f172a",
    buttonFont: FONT_OPTIONS[0],
    buttonSize: 14,
    buttonWeight: "600",
    buttonItalic: false,
    buttonHeight: 44,
    buttonWidth: 160,
    buttonBorderWidth: 1,
    buttonRadius: 12,
    buttonAlign: "center",
    buttonMargin: { top: 8, right: 0, bottom: 0, left: 0 },
  },
};

function LottiePreview({ url, width, height }) {
  const containerRef = useRef(null);

  useEffect(() => {
    let active = true;
    let anim = null;

    async function loadLottie() {
      if (!url || !containerRef.current) return;
      try {
        const lottieModule = await import("lottie-web");
        const lottie = lottieModule.default || lottieModule;
        const res = await fetch(url);
        const data = await res.json();
        if (!active || !containerRef.current) return;
        containerRef.current.innerHTML = "";
        anim = lottie.loadAnimation({
          container: containerRef.current,
          renderer: "svg",
          loop: true,
          autoplay: true,
          animationData: data,
        });
      } catch {
        // Fallback handled below if JSON fails
      }
    }

    loadLottie();
    return () => {
      active = false;
      if (anim) anim.destroy();
    };
  }, [url]);

  return (
    <div
      ref={containerRef}
      style={{ width, height }}
      className="mx-auto flex items-center justify-center overflow-hidden rounded-xl bg-slate-100 text-xs text-slate-500"
    >
      Lottie
    </div>
  );
}

function MarginInputs({ value, onChange, label = "Margins (px)" }) {
  const updateSide = (side, val) => {
    onChange({ ...value, [side]: Number(val) || 0 });
  };
  return (
    <div>
      <span className="block text-[11px] font-medium text-slate-600 mb-1">
        {label}
      </span>
      <div className="grid grid-cols-4 gap-1.5">
        {["top", "right", "bottom", "left"].map((side) => (
          <label key={side} className="text-[10px] text-slate-500">
            {side[0].toUpperCase()}
            <input
              type="number"
              value={value[side] ?? 0}
              onChange={(e) => updateSide(side, e.target.value)}
              className="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-1 text-xs text-slate-800"
            />
          </label>
        ))}
      </div>
    </div>
  );
}

function Radius4Inputs({ value, onChange, label = "Corner Radius (px)" }) {
  const updateCorner = (corner, val) => {
    onChange({ ...value, [corner]: Math.max(0, Number(val) || 0) });
  };
  return (
    <div>
      <span className="block text-[11px] font-medium text-slate-600 mb-1">
        {label}
      </span>
      <div className="grid grid-cols-4 gap-1.5">
        {[
          ["tl", "TL"],
          ["tr", "TR"],
          ["bl", "BL"],
          ["br", "BR"],
        ].map(([key, tag]) => (
          <label key={key} className="text-[10px] text-slate-500">
            {tag}
            <input
              type="number"
              value={value[key] ?? 0}
              onChange={(e) => updateCorner(key, e.target.value)}
              className="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-1 text-xs text-slate-800"
            />
          </label>
        ))}
      </div>
    </div>
  );
}

function OptionStateEditor({ title, state, onChange }) {
  const setField = (key, val) => onChange({ ...state, [key]: val });
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2.5">
      <div className="text-xs font-semibold text-slate-700">{title}</div>
      <div className="grid grid-cols-3 gap-2">
        <label className="text-[11px] text-slate-600">
          Border
          <input
            type="color"
            value={state.borderColor}
            onChange={(e) => setField("borderColor", e.target.value)}
            className="mt-0.5 h-7 w-full cursor-pointer rounded border border-slate-300"
          />
        </label>
        <label className="text-[11px] text-slate-600">
          Text
          <input
            type="color"
            value={state.textColor}
            onChange={(e) => setField("textColor", e.target.value)}
            className="mt-0.5 h-7 w-full cursor-pointer rounded border border-slate-300"
          />
        </label>
        <label className="text-[11px] text-slate-600">
          Background
          <input
            type="color"
            value={state.bgColor}
            onChange={(e) => setField("bgColor", e.target.value)}
            className="mt-0.5 h-7 w-full cursor-pointer rounded border border-slate-300"
          />
        </label>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <label className="text-[11px] text-slate-600">
          Border px
          <input
            type="number"
            min={0}
            max={8}
            value={state.borderWidth}
            onChange={(e) => setField("borderWidth", Number(e.target.value) || 0)}
            className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs"
          />
        </label>
        <label className="text-[11px] text-slate-600">
          Font Size
          <input
            type="number"
            min={10}
            max={28}
            value={state.fontSize}
            onChange={(e) => setField("fontSize", Number(e.target.value) || 14)}
            className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs"
          />
        </label>
        <label className="text-[11px] text-slate-600">
          Align
          <select
            value={state.align}
            onChange={(e) => setField("align", e.target.value)}
            className="mt-0.5 w-full rounded border border-slate-300 bg-white px-1.5 py-1 text-xs"
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </label>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <select
          value={state.fontFamily}
          onChange={(e) => setField("fontFamily", e.target.value)}
          className="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
        >
          {FONT_OPTIONS.map((f) => (
            <option key={f} value={f}>
              {f.split(",")[0].replace(/'/g, "")}
            </option>
          ))}
        </select>
        <div className="flex items-center gap-2">
          <select
            value={state.fontWeight}
            onChange={(e) => setField("fontWeight", e.target.value)}
            className="flex-1 rounded border border-slate-300 bg-white px-2 py-1 text-xs"
          >
            <option value="400">Regular</option>
            <option value="500">Medium</option>
            <option value="600">SemiBold</option>
            <option value="700">Bold</option>
          </select>
          <button
            type="button"
            onClick={() => setField("italic", !state.italic)}
            className={`rounded border px-2 py-1 text-xs italic ${
              state.italic
                ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                : "border-slate-300 bg-white text-slate-700"
            }`}
          >
            I
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [config, setConfig] = useState(INITIAL_CONFIG);
  const [activeTab, setActiveTab] = useState("content"); // "content" | "styling"
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);

  // Live preview interactive state
  const [previewStep, setPreviewStep] = useState(0); // 0..questions.length-1, or questions.length = Thank You
  const [previewClosed, setPreviewClosed] = useState(false);
  const [answers, setAnswers] = useState({}); // { [questionId]: string[] }
  const [comments, setComments] = useState({}); // { [questionId]: string }
  const [delayDone, setDelayDone] = useState(config.appearance.delaySeconds <= 0);

  useEffect(() => {
    if (previewClosed) return;
    const delay = Math.max(0, Number(config.appearance.delaySeconds) || 0);
    if (delay === 0) {
      setDelayDone(true);
      return;
    }
    setDelayDone(false);
    const timer = setTimeout(() => setDelayDone(true), delay * 1000);
    return () => clearTimeout(timer);
  }, [config.appearance.delaySeconds, previewClosed]);

  const handleQuestionCountChange = (nextCount) => {
    const count = Math.max(1, Math.min(20, Number(nextCount) || 1));
    setConfig((prev) => {
      const current = prev.questions;
      let nextQuestions;
      if (count > current.length) {
        const additions = Array.from({ length: count - current.length }, (_, i) =>
          createQuestion(current.length + i)
        );
        nextQuestions = [...current, ...additions];
      } else {
        nextQuestions = current.slice(0, count);
      }
      return { ...prev, questionCount: count, questions: nextQuestions };
    });
    setActiveQuestionIdx((idx) => Math.min(idx, count - 1));
    setPreviewStep((step) => Math.min(step, count));
  };

  const updateQuestion = (qIndex, updater) => {
    setConfig((prev) => ({
      ...prev,
      questions: prev.questions.map((q, i) =>
        i === qIndex ? (typeof updater === "function" ? updater(q) : updater) : q
      ),
    }));
  };

  const handleMediaUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const isLottie =
      file.name.toLowerCase().endsWith(".json") ||
      file.type.includes("json");
    setConfig((prev) => ({
      ...prev,
      thankYou: {
        ...prev.thankYou,
        media: { name: file.name, type: file.type, isLottie, url },
      },
    }));
  };

  const handleCrossIconUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setConfig((prev) => ({
      ...prev,
      crossStyle: { ...prev.crossStyle, customIconUrl: url },
    }));
  };

  const currentQuestion =
    config.questions[activeQuestionIdx] || config.questions[0];

  const isThankYouStep = previewStep >= config.questions.length;
  const activePreviewQuestion =
    config.questions[previewStep] || config.questions[0];

  const backdropRgba = useMemo(() => {
    const hex = config.appearance.backdropColor.replace("#", "");
    const r = parseInt(hex.slice(0, 2), 16) || 15;
    const g = parseInt(hex.slice(2, 4), 16) || 23;
    const b = parseInt(hex.slice(4, 6), 16) || 42;
    return `rgba(${r}, ${g}, ${b}, ${config.appearance.backdropOpacity})`;
  }, [config.appearance.backdropColor, config.appearance.backdropOpacity]);

  const toggleOptionAnswer = (qId, optId) => {
    const isCheckbox = config.optionListStyle.layout === "checkbox";
    setAnswers((prev) => {
      const existing = prev[qId] || [];
      if (isCheckbox) {
        const next = existing.includes(optId)
          ? existing.filter((id) => id !== optId)
          : [...existing, optId];
        return { ...prev, [qId]: next };
      }
      return { ...prev, [qId]: [optId] };
    });
  };

  const handlePreviewSubmit = () => {
    if (!activePreviewQuestion) return;
    const selected = answers[activePreviewQuestion.id] || [];
    const logic = activePreviewQuestion.logic;

    if (logic.enabled && logic.optionId && selected.includes(logic.optionId)) {
      if (logic.action === "url" && logic.redirectUrl) {
        window.open(logic.redirectUrl, "_blank", "noopener,noreferrer");
        return;
      }
      if (logic.action === "thank-you") {
        setPreviewStep(config.questions.length);
        return;
      }
    }

    if (previewStep + 1 < config.questions.length) {
      setPreviewStep(previewStep + 1);
    } else if (config.thankYou.enabled) {
      setPreviewStep(config.questions.length);
    } else {
      setPreviewClosed(true);
    }
  };

  const renderCrossButton = () => {
    const cs = config.crossStyle;
    if (!cs.enabled) return null;
    const shapeClass =
      cs.variant === "circle"
        ? "rounded-full"
        : cs.variant === "rounded"
        ? "rounded-lg"
        : "rounded-none";

    return (
      <button
        type="button"
        onClick={() => setPreviewClosed(true)}
        aria-label="Close survey"
        style={{
          width: cs.size,
          height: cs.size,
          backgroundColor: cs.variant === "simple" ? "transparent" : cs.fillColor,
          borderColor: cs.variant === "simple" ? "transparent" : cs.strokeColor,
          borderWidth: cs.variant === "simple" ? 0 : 1,
          color: cs.crossColor,
          marginTop: cs.margin.top,
          marginRight: cs.margin.right,
          marginBottom: cs.margin.bottom,
          marginLeft: cs.margin.left,
        }}
        className={`flex items-center justify-center border transition hover:opacity-80 ${shapeClass}`}
      >
        {cs.customIconUrl ? (
          <img
            src={cs.customIconUrl}
            alt="Close"
            className="h-3/5 w-3/5 object-contain"
          />
        ) : (
          <span className="text-sm font-bold leading-none">✕</span>
        )}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-3">
        <div>
          <h1 className="text-base font-bold text-slate-900">
            Survey Campaign Builder
          </h1>
          <p className="text-xs text-slate-500">
            Changes update the live mobile preview instantly—no save required.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setActiveTab("content")}
              className={`rounded-md px-4 py-1.5 text-xs font-semibold transition ${
                activeTab === "content"
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Content
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("styling")}
              className={`rounded-md px-4 py-1.5 text-xs font-semibold transition ${
                activeTab === "styling"
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Styling
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setPreviewClosed(false);
              setPreviewStep(0);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Reset Preview
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-6 p-6 lg:grid-cols-12">
        {/* Left Builder Panel */}
        <section className="lg:col-span-7 space-y-5 overflow-y-auto pr-1">
          {activeTab === "content" ? (
            <>
              {/* A. Introduction Page */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h2 className="text-sm font-bold text-slate-800">
                    A. Introduction Page
                  </h2>
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700">
                    {config.questions.length} Question(s)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Number of Survey Pages
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={config.questionCount}
                      onChange={(e) => handleQuestionCountChange(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Header Title
                    </label>
                    <input
                      type="text"
                      value={config.headerTitle}
                      onChange={(e) =>
                        setConfig({ ...config, headerTitle: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Header Subtitle
                  </label>
                  <textarea
                    rows={2}
                    value={config.headerSubtitle}
                    onChange={(e) =>
                      setConfig({ ...config, headerSubtitle: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* B. Question Pages */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <h2 className="text-sm font-bold text-slate-800">
                    B. Question Pages
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {config.questions.map((q, idx) => (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setActiveQuestionIdx(idx);
                          setPreviewStep(idx);
                          setPreviewClosed(false);
                        }}
                        className={`rounded-lg px-3 py-1 text-xs font-medium ${
                          idx === activeQuestionIdx
                            ? "bg-indigo-600 text-white"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        Q{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                {currentQuestion && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">
                          Question Title
                        </label>
                        <input
                          type="text"
                          value={currentQuestion.title}
                          onChange={(e) =>
                            updateQuestion(activeQuestionIdx, (q) => ({
                              ...q,
                              title: e.target.value,
                            }))
                          }
                          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">
                          Submit Button Text
                        </label>
                        <input
                          type="text"
                          value={currentQuestion.submitText}
                          onChange={(e) =>
                            updateQuestion(activeQuestionIdx, (q) => ({
                              ...q,
                              submitText: e.target.value,
                            }))
                          }
                          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Question Description (Subtitle)
                      </label>
                      <textarea
                        rows={2}
                        value={currentQuestion.subtitle}
                        onChange={(e) =>
                          updateQuestion(activeQuestionIdx, (q) => ({
                            ...q,
                            subtitle: e.target.value,
                          }))
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>

                    {/* Options (min 2, unlimited) */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-700">
                          Options (min 2)
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuestion(activeQuestionIdx, (q) => ({
                              ...q,
                              options: [
                                ...q.options,
                                createOption(q.options.length),
                              ],
                            }))
                          }
                          className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                        >
                          + Add Option
                        </button>
                      </div>

                      {currentQuestion.options.map((opt, oIdx) => (
                        <div key={opt.id} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={opt.label}
                            onChange={(e) =>
                              updateQuestion(activeQuestionIdx, (q) => ({
                                ...q,
                                options: q.options.map((item, i) =>
                                  i === oIdx
                                    ? { ...item, label: e.target.value }
                                    : item
                                ),
                              }))
                            }
                            className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                          />
                          <button
                            type="button"
                            disabled={currentQuestion.options.length <= 2}
                            onClick={() =>
                              updateQuestion(activeQuestionIdx, (q) => ({
                                ...q,
                                options: q.options.filter((_, i) => i !== oIdx),
                              }))
                            }
                            className="rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            Delete
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Additional Comments Toggle */}
                    <div className="rounded-lg border border-slate-200 p-3 space-y-2">
                      <label className="flex items-center justify-between text-xs font-semibold text-slate-700">
                        <span>Additional Comments</span>
                        <input
                          type="checkbox"
                          checked={currentQuestion.allowComments}
                          onChange={(e) =>
                            updateQuestion(activeQuestionIdx, (q) => ({
                              ...q,
                              allowComments: e.target.checked,
                            }))
                          }
                          className="h-4 w-4 accent-indigo-600"
                        />
                      </label>
                      {currentQuestion.allowComments && (
                        <input
                          type="text"
                          value={currentQuestion.commentPlaceholder}
                          onChange={(e) =>
                            updateQuestion(activeQuestionIdx, (q) => ({
                              ...q,
                              commentPlaceholder: e.target.value,
                            }))
                          }
                          placeholder="Comment placeholder"
                          className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                        />
                      )}
                    </div>

                    {/* Conditional Logic */}
                    <div className="rounded-lg border border-slate-200 p-3 space-y-2.5">
                      <label className="flex items-center justify-between text-xs font-semibold text-slate-700">
                        <span>Conditional Logic (Redirect by Option)</span>
                        <input
                          type="checkbox"
                          checked={currentQuestion.logic.enabled}
                          onChange={(e) =>
                            updateQuestion(activeQuestionIdx, (q) => ({
                              ...q,
                              logic: { ...q.logic, enabled: e.target.checked },
                            }))
                          }
                          className="h-4 w-4 accent-indigo-600"
                        />
                      </label>
                      {currentQuestion.logic.enabled && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <select
                            value={currentQuestion.logic.optionId}
                            onChange={(e) =>
                              updateQuestion(activeQuestionIdx, (q) => ({
                                ...q,
                                logic: { ...q.logic, optionId: e.target.value },
                              }))
                            }
                            className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                          >
                            <option value="">When option selected...</option>
                            {currentQuestion.options.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <select
                            value={currentQuestion.logic.action}
                            onChange={(e) =>
                              updateQuestion(activeQuestionIdx, (q) => ({
                                ...q,
                                logic: { ...q.logic, action: e.target.value },
                              }))
                            }
                            className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                          >
                            <option value="thank-you">Jump to Thank You</option>
                            <option value="next">Next Question</option>
                            <option value="url">Redirect to URL</option>
                          </select>
                          {currentQuestion.logic.action === "url" && (
                            <input
                              type="url"
                              value={currentQuestion.logic.redirectUrl}
                              onChange={(e) =>
                                updateQuestion(activeQuestionIdx, (q) => ({
                                  ...q,
                                  logic: {
                                    ...q.logic,
                                    redirectUrl: e.target.value,
                                  },
                                }))
                              }
                              placeholder="https://example.com"
                              className="sm:col-span-2 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                            />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* C. Thank You Page */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h2 className="text-sm font-bold text-slate-800">
                    C. Thank You Page
                  </h2>
                  <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    Enabled
                    <input
                      type="checkbox"
                      checked={config.thankYou.enabled}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          thankYou: {
                            ...prev.thankYou,
                            enabled: e.target.checked,
                          },
                        }))
                      }
                      className="h-4 w-4 accent-indigo-600"
                    />
                  </label>
                </div>

                {config.thankYou.enabled && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Upload Media (PNG, JPG, JPEG, GIF, Lottie JSON)
                      </label>
                      <input
                        type="file"
                        accept=".png,.jpg,.jpeg,.gif,.json,image/png,image/jpeg,image/gif,application/json"
                        onChange={handleMediaUpload}
                        className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-1.5 file:font-semibold file:text-indigo-700"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={config.thankYou.title}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            thankYou: { ...prev.thankYou, title: e.target.value },
                          }))
                        }
                        placeholder="Thank You Title"
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        value={config.thankYou.ctaText}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            thankYou: {
                              ...prev.thankYou,
                              ctaText: e.target.value,
                            },
                          }))
                        }
                        placeholder="CTA Button Text"
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={config.thankYou.subtitle}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          thankYou: { ...prev.thankYou, subtitle: e.target.value },
                        }))
                      }
                      placeholder="Thank You Subtitle"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <select
                        value={config.thankYou.redirectType}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            thankYou: {
                              ...prev.thankYou,
                              redirectType: e.target.value,
                            },
                          }))
                        }
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      >
                        <option value="close">Close Survey</option>
                        <option value="url">Redirect to URL</option>
                      </select>
                      {config.thankYou.redirectType === "url" && (
                        <input
                          type="url"
                          value={config.thankYou.redirectUrl}
                          onChange={(e) =>
                            setConfig((prev) => ({
                              ...prev,
                              thankYou: {
                                ...prev.thankYou,
                                redirectUrl: e.target.value,
                              },
                            }))
                          }
                          placeholder="https://example.com"
                          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        />
                      )}
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            /* STYLING TAB */
            <div className="space-y-5">
              {/* Appearance & Display */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
                <h2 className="text-sm font-bold text-slate-800">
                  Appearance & Display
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <label className="text-xs text-slate-600">
                    BG Color
                    <input
                      type="color"
                      value={config.appearance.bgColor}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          appearance: {
                            ...prev.appearance,
                            bgColor: e.target.value,
                          },
                        }))
                      }
                      className="mt-1 h-8 w-full rounded border border-slate-300"
                    />
                  </label>
                  <label className="text-xs text-slate-600">
                    Backdrop
                    <input
                      type="color"
                      value={config.appearance.backdropColor}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          appearance: {
                            ...prev.appearance,
                            backdropColor: e.target.value,
                          },
                        }))
                      }
                      className="mt-1 h-8 w-full rounded border border-slate-300"
                    />
                  </label>
                  <label className="text-xs text-slate-600">
                    Opacity ({config.appearance.backdropOpacity})
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={config.appearance.backdropOpacity}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          appearance: {
                            ...prev.appearance,
                            backdropOpacity: Number(e.target.value),
                          },
                        }))
                      }
                      className="mt-2 w-full accent-indigo-600"
                    />
                  </label>
                  <label className="text-xs text-slate-600">
                    Delay (sec)
                    <input
                      type="number"
                      min={0}
                      max={30}
                      value={config.appearance.delaySeconds}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          appearance: {
                            ...prev.appearance,
                            delaySeconds: Number(e.target.value) || 0,
                          },
                        }))
                      }
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-xs"
                    />
                  </label>
                </div>
                <Radius4Inputs
                  value={config.appearance.radius}
                  onChange={(radius) =>
                    setConfig((prev) => ({
                      ...prev,
                      appearance: { ...prev.appearance, radius },
                    }))
                  }
                />
              </div>

              {/* Option List Layout */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
                <h2 className="text-sm font-bold text-slate-800">
                  Option List Style
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <label className="text-xs text-slate-600">
                    Layout
                    <select
                      value={config.optionListStyle.layout}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          optionListStyle: {
                            ...prev.optionListStyle,
                            layout: e.target.value,
                          },
                        }))
                      }
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-xs"
                    >
                      <option value="radio">Radio</option>
                      <option value="checkbox">Checkbox</option>
                      <option value="filled">Filled</option>
                    </select>
                  </label>
                  <label className="text-xs text-slate-600">
                    Height (px)
                    <input
                      type="number"
                      value={config.optionListStyle.height}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          optionListStyle: {
                            ...prev.optionListStyle,
                            height: Number(e.target.value) || 40,
                          },
                        }))
                      }
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-xs text-slate-600">
                    Spacing (px)
                    <input
                      type="number"
                      value={config.optionListStyle.optionSpacing}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          optionListStyle: {
                            ...prev.optionListStyle,
                            optionSpacing: Number(e.target.value) || 0,
                          },
                        }))
                      }
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-xs text-slate-600">
                    Radius (px)
                    <input
                      type="number"
                      value={config.optionListStyle.radius}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          optionListStyle: {
                            ...prev.optionListStyle,
                            radius: Number(e.target.value) || 0,
                          },
                        }))
                      }
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-xs"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <OptionStateEditor
                    title="Selected Option"
                    state={config.selectedOptionStyle}
                    onChange={(selectedOptionStyle) =>
                      setConfig((prev) => ({ ...prev, selectedOptionStyle }))
                    }
                  />
                  <OptionStateEditor
                    title="Unselected Option"
                    state={config.unselectedOptionStyle}
                    onChange={(unselectedOptionStyle) =>
                      setConfig((prev) => ({ ...prev, unselectedOptionStyle }))
                    }
                  />
                </div>
              </div>

              {/* CTA & Cross Button */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
                <h2 className="text-sm font-bold text-slate-800">
                  CTA & Cross Button Styling
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <label className="text-xs text-slate-600">
                    CTA BG
                    <input
                      type="color"
                      value={config.ctaStyle.bgColor}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          ctaStyle: { ...prev.ctaStyle, bgColor: e.target.value },
                        }))
                      }
                      className="mt-1 h-8 w-full rounded border border-slate-300"
                    />
                  </label>
                  <label className="text-xs text-slate-600">
                    CTA Text
                    <input
                      type="color"
                      value={config.ctaStyle.textColor}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          ctaStyle: {
                            ...prev.ctaStyle,
                            textColor: e.target.value,
                          },
                        }))
                      }
                      className="mt-1 h-8 w-full rounded border border-slate-300"
                    />
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-600 pt-5">
                    <input
                      type="checkbox"
                      checked={config.ctaStyle.fullWidth}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          ctaStyle: {
                            ...prev.ctaStyle,
                            fullWidth: e.target.checked,
                          },
                        }))
                      }
                      className="h-4 w-4 accent-indigo-600"
                    />
                    Full Width
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-600 pt-5">
                    <input
                      type="checkbox"
                      checked={config.crossStyle.enabled}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          crossStyle: {
                            ...prev.crossStyle,
                            enabled: e.target.checked,
                          },
                        }))
                      }
                      className="h-4 w-4 accent-indigo-600"
                    />
                    Show Cross
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="text-xs text-slate-600">
                    Cross Style
                    <select
                      value={config.crossStyle.variant}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          crossStyle: {
                            ...prev.crossStyle,
                            variant: e.target.value,
                          },
                        }))
                      }
                      className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                    >
                      {CROSS_STYLES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-xs text-slate-600">
                    Custom Cross Icon
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleCrossIconUpload}
                      className="mt-1 block w-full text-xs text-slate-600"
                    />
                  </label>
                </div>

                <MarginInputs
                  value={config.ctaStyle.margin}
                  onChange={(margin) =>
                    setConfig((prev) => ({
                      ...prev,
                      ctaStyle: { ...prev.ctaStyle, margin },
                    }))
                  }
                  label="CTA Button Margins (px)"
                />
              </div>
            </div>
          )}
        </section>

        {/* Right Live Mobile Preview */}
        <aside className="lg:col-span-5 flex flex-col items-center">
          <div className="sticky top-20 flex flex-col items-center gap-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Live Mobile Preview
            </div>

            {/* Phone Frame */}
            <div className="relative h-[680px] w-[340px] rounded-[42px] border-[10px] border-slate-900 bg-slate-900 shadow-2xl overflow-hidden flex flex-col">
              {/* Notch */}
              <div className="mx-auto mt-2 h-5 w-28 rounded-full bg-black shrink-0" />

              {/* Backdrop + Card */}
              <div
                style={{ backgroundColor: backdropRgba }}
                className="flex-1 p-4 flex flex-col justify-end overflow-y-auto"
              >
                {previewClosed ? (
                  <div className="rounded-2xl bg-white p-6 text-center space-y-3">
                    <p className="text-sm font-semibold text-slate-800">
                      Survey Closed
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewClosed(false);
                        setPreviewStep(0);
                      }}
                      className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
                    >
                      Reopen Preview
                    </button>
                  </div>
                ) : !delayDone ? (
                  <div className="rounded-2xl bg-white/95 p-6 text-center text-xs text-slate-600">
                    Showing in {config.appearance.delaySeconds}s...
                  </div>
                ) : (
                  <div
                    style={{
                      backgroundColor: config.appearance.bgColor,
                      borderTopLeftRadius: config.appearance.radius.tl,
                      borderTopRightRadius: config.appearance.radius.tr,
                      borderBottomLeftRadius: config.appearance.radius.bl,
                      borderBottomRightRadius: config.appearance.radius.br,
                    }}
                    className="p-4 shadow-xl space-y-3"
                  >
                    {/* Header row */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600">
                          {config.headerTitle}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {config.headerSubtitle}
                        </div>
                      </div>
                      {renderCrossButton()}
                    </div>

                    {isThankYouStep ? (
                      <div className="py-3 text-center space-y-2">
                        {config.thankYou.media && (
                          <div
                            style={{
                              marginTop: config.thankYouStyle.mediaMargin.top,
                              marginBottom:
                                config.thankYouStyle.mediaMargin.bottom,
                            }}
                          >
                            {config.thankYou.media.isLottie ? (
                              <LottiePreview
                                url={config.thankYou.media.url}
                                width={config.thankYouStyle.mediaWidth}
                                height={config.thankYouStyle.mediaHeight}
                              />
                            ) : (
                              <img
                                src={config.thankYou.media.url}
                                alt={config.thankYou.media.name}
                                style={{
                                  width: config.thankYouStyle.mediaWidth,
                                  height: config.thankYouStyle.mediaHeight,
                                }}
                                className="mx-auto rounded-xl object-cover"
                              />
                            )}
                          </div>
                        )}
                        <h3
                          style={{
                            color: config.thankYouStyle.titleColor,
                            fontFamily: config.thankYouStyle.titleFont,
                            fontSize: config.thankYouStyle.titleSize,
                            fontWeight: config.thankYouStyle.titleWeight,
                            textAlign: config.thankYouStyle.titleAlign,
                          }}
                        >
                          {config.thankYou.title}
                        </h3>
                        <p
                          style={{
                            color: config.thankYouStyle.subtitleColor,
                            fontFamily: config.thankYouStyle.subtitleFont,
                            fontSize: config.thankYouStyle.subtitleSize,
                            textAlign: config.thankYouStyle.subtitleAlign,
                          }}
                        >
                          {config.thankYou.subtitle}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            if (
                              config.thankYou.redirectType === "url" &&
                              config.thankYou.redirectUrl
                            ) {
                              window.open(
                                config.thankYou.redirectUrl,
                                "_blank",
                                "noopener,noreferrer"
                              );
                            } else {
                              setPreviewClosed(true);
                            }
                          }}
                          style={{
                            width: config.thankYouStyle.buttonFullWidth
                              ? "100%"
                              : config.thankYouStyle.buttonWidth,
                            height: config.thankYouStyle.buttonHeight,
                            backgroundColor: config.thankYouStyle.buttonBgColor,
                            color: config.thankYouStyle.buttonTextColor,
                            borderColor: config.thankYouStyle.buttonBorderColor,
                            borderWidth: config.thankYouStyle.buttonBorderWidth,
                            borderRadius: config.thankYouStyle.buttonRadius,
                            fontFamily: config.thankYouStyle.buttonFont,
                            fontSize: config.thankYouStyle.buttonSize,
                            fontWeight: config.thankYouStyle.buttonWeight,
                          }}
                          className="border transition hover:opacity-90"
                        >
                          {config.thankYou.ctaText}
                        </button>
                      </div>
                    ) : (
                      activePreviewQuestion && (
                        <div className="space-y-3">
                          <div className="text-[11px] text-slate-400">
                            Step {previewStep + 1} of {config.questions.length}
                          </div>

                          <h3
                            style={{
                              color: config.questionTitleStyle.color,
                              fontFamily: config.questionTitleStyle.fontFamily,
                              fontSize: config.questionTitleStyle.fontSize,
                              fontWeight: config.questionTitleStyle.fontWeight,
                              fontStyle: config.questionTitleStyle.italic
                                ? "italic"
                                : "normal",
                              textDecoration: config.questionTitleStyle
                                .underline
                                ? "underline"
                                : "none",
                              textAlign: config.questionTitleStyle.align,
                              marginTop: config.questionTitleStyle.margin.top,
                              marginBottom:
                                config.questionTitleStyle.margin.bottom,
                            }}
                          >
                            {activePreviewQuestion.title}
                          </h3>

                          <p
                            style={{
                              color: config.subtitleStyle.color,
                              fontFamily: config.subtitleStyle.fontFamily,
                              fontSize: config.subtitleStyle.fontSize,
                              textAlign: config.subtitleStyle.align,
                              marginBottom: config.subtitleStyle.margin.bottom,
                            }}
                          >
                            {activePreviewQuestion.subtitle}
                          </p>

                          <div
                            style={{
                              gap: config.optionListStyle.optionSpacing,
                            }}
                            className="flex flex-col"
                          >
                            {activePreviewQuestion.options.map((opt) => {
                              const selected = (
                                answers[activePreviewQuestion.id] || []
                              ).includes(opt.id);
                              const st = selected
                                ? config.selectedOptionStyle
                                : config.unselectedOptionStyle;

                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() =>
                                    toggleOptionAnswer(
                                      activePreviewQuestion.id,
                                      opt.id
                                    )
                                  }
                                  style={{
                                    minHeight: config.optionListStyle.height,
                                    borderRadius: config.optionListStyle.radius,
                                    borderColor: st.borderColor,
                                    borderWidth: st.borderWidth,
                                    color: st.textColor,
                                    backgroundColor:
                                      config.optionListStyle.layout === "filled" &&
                                      !selected
                                        ? "#f1f5f9"
                                        : st.bgColor,
                                    fontFamily: st.fontFamily,
                                    fontSize: st.fontSize,
                                    fontWeight: st.fontWeight,
                                    fontStyle: st.italic ? "italic" : "normal",
                                    textAlign: st.align,
                                    gap: config.optionListStyle.bulletSpacing,
                                  }}
                                  className="flex w-full items-center border px-3 py-2 transition"
                                >
                                  {config.optionListStyle.layout === "radio" && (
                                    <span
                                      className={`h-3.5 w-3.5 rounded-full border ${
                                        selected
                                          ? "border-4 border-indigo-600 bg-white"
                                          : "border-slate-400"
                                      }`}
                                    />
                                  )}
                                  {config.optionListStyle.layout ===
                                    "checkbox" && (
                                    <span
                                      className={`flex h-3.5 w-3.5 items-center justify-center rounded border text-[10px] ${
                                        selected
                                          ? "border-indigo-600 bg-indigo-600 text-white"
                                          : "border-slate-400"
                                      }`}
                                    >
                                      {selected ? "✓" : ""}
                                    </span>
                                  )}
                                  <span className="flex-1">{opt.label}</span>
                                </button>
                              );
                            })}
                          </div>

                          {activePreviewQuestion.allowComments && (
                            <textarea
                              rows={2}
                              value={comments[activePreviewQuestion.id] || ""}
                              onChange={(e) =>
                                setComments((prev) => ({
                                  ...prev,
                                  [activePreviewQuestion.id]: e.target.value,
                                }))
                              }
                              placeholder={
                                activePreviewQuestion.commentPlaceholder
                              }
                              style={{
                                borderColor: config.commentStyle.borderColor,
                                borderWidth: config.commentStyle.borderWidth,
                                color: config.commentStyle.textColor,
                                backgroundColor: config.commentStyle.bgColor,
                                fontFamily: config.commentStyle.fontFamily,
                                fontSize: config.commentStyle.fontSize,
                                textAlign: config.commentStyle.align,
                              }}
                              className="w-full rounded-lg border px-3 py-2 focus:outline-none"
                            />
                          )}

                          <div
                            style={{
                              marginTop: config.ctaStyle.margin.top,
                              marginRight: config.ctaStyle.margin.right,
                              marginBottom: config.ctaStyle.margin.bottom,
                              marginLeft: config.ctaStyle.margin.left,
                              justifyContent:
                                config.ctaStyle.align === "left"
                                  ? "flex-start"
                                  : config.ctaStyle.align === "right"
                                  ? "flex-end"
                                  : "center",
                            }}
                            className="flex"
                          >
                            <button
                              type="button"
                              onClick={handlePreviewSubmit}
                              style={{
                                width: config.ctaStyle.fullWidth
                                  ? "100%"
                                  : config.ctaStyle.width,
                                height: config.ctaStyle.height,
                                backgroundColor: config.ctaStyle.bgColor,
                                color: config.ctaStyle.textColor,
                                borderColor: config.ctaStyle.borderColor,
                                borderWidth: config.ctaStyle.borderWidth,
                                fontFamily: config.ctaStyle.fontFamily,
                                fontSize: config.ctaStyle.fontSize,
                                fontWeight: config.ctaStyle.fontWeight,
                                fontStyle: config.ctaStyle.italic
                                  ? "italic"
                                  : "normal",
                                borderTopLeftRadius: config.ctaStyle.radius.tl,
                                borderTopRightRadius: config.ctaStyle.radius.tr,
                                borderBottomLeftRadius:
                                  config.ctaStyle.radius.bl,
                                borderBottomRightRadius:
                                  config.ctaStyle.radius.br,
                              }}
                              className="border transition hover:opacity-90"
                            >
                              {activePreviewQuestion.submitText}
                            </button>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
