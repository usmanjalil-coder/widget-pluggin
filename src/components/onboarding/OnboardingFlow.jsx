"use client";

import { useQueryClient } from "@tanstack/react-query";
import { AUTH_USER_QUERY_KEY } from "@/components/auth/AuthenticatedRoute";
import { LAST_BOT_STORAGE_KEY } from "@/lib/auth-storage";
import { invalidateBotsCache } from "@/lib/query-client";
import PanelLoading from "@/components/shared/PanelLoading";
import AppearancePreview from "@/components/dashboard/AppearancePreview";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import styles from "./Onboarding.module.css";
import ThemeToggle from "@/components/shared/ThemeToggle";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { getOnboarding } from "@/lib/api/onboarding.api";
import { getErrorMessage } from "@/lib/api-errors";
import { getOnboardingNext } from "@/lib/auth-redirect";
import { BrandWordmark } from "@/components/marketing/BrandWordmark";
import AppearanceStep from "./AppearanceStep";
import BusinessStep from "./BusinessStep";
import DoneStep from "./DoneStep";
import InstallStep from "./InstallStep";
import KnowledgeStep from "./KnowledgeStep";
import Stepper from "./Stepper";
import { CONTENT, INITIAL, STEPS } from "./constants";
import { validateStep } from "./validation";

const STORAGE_KEY = "onboarding-draft";
const DESCRIPTIONS = [
  "Tell us a little about the business your assistant will represent.",
  "",
  "Adjust the name, greeting, placement, and color before you publish.",
  "Add one snippet to make your assistant available on your website.",
];

export default function OnboardingFlow() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [errors, setErrors] = useState({});
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 64rem)");
    const sync = () => setDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const [state, setState] = useState(INITIAL);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [error, setError] = useState("");
  const [storageKey, setStorageKey] = useState("");
  const headingRef = useRef(null);
  const step = Math.min(Math.max(Number(state.step) || 0, 0), 4);
  const update = useCallback((patch) => {
    setState((current) => ({ ...current, ...patch }));
    setErrors((current) => {
      const remaining = { ...current };
      for (const key of Object.keys(patch)) delete remaining[key];
      return remaining;
    });
  }, []);
  const defaults = CONTENT[state.industry] || CONTENT.other;
  const assistant = state.botName || defaults[0];
  const greeting = state.greeting || defaults[1];

  useEffect(() => {
    if (queryClient.getQueryData(AUTH_USER_QUERY_KEY)?.data?.onboarding?.completed) {
      router.replace(getOnboardingNext(new URLSearchParams(window.location.search).get("next")));
      return;
    }
    let mounted = true;
    async function load() {
      try {
        const { public_bot_id } = await getOnboarding();
        if (!mounted) return;
        if (!public_bot_id) {
          setState(INITIAL);
          return;
        }
        const storageKey = `${STORAGE_KEY}:${public_bot_id}`;
        let stored = {};
        try {
          stored = JSON.parse(window.localStorage.getItem(storageKey) || "{}");
        } catch {}
        // Resume only editable draft fields. Older drafts may contain source data.
        const draft = { ...INITIAL, botId: public_bot_id };
        for (const key of [
          "businessName",
          "websiteUrl",
          "purpose",
          "industry",
          "botName",
          "greeting",
          "position",
          "primaryColor",
          "step",
          "snippetCopied",
        ]) {
          if (typeof stored?.[key] === typeof INITIAL[key]) draft[key] = stored[key];
        }
        setState(draft);
        setStorageKey(storageKey);
      } catch (loadError) {
        if (mounted) {
          setError(getErrorMessage(loadError, "Could not load onboarding."));
          setLoadFailed(true);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }
    void load();
    return () => {
      mounted = false;
    };
  }, [queryClient, router]);

  useEffect(() => {
    if (loading || !storageKey) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // The in-memory draft remains usable with browser storage disabled.
    }
  }, [loading, state, storageKey]);
  useEffect(() => {
    if (loading) return;
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [step, loading]);

  const config = useMemo(
    () => ({
      theme: {
        primaryColor: state.primaryColor,
        mode: "light",
        position: state.position,
        borderRadius: 16,
        fontFamily: "system",
      },
      texts: {
        botName: assistant,
        greetingMessage: greeting,
        inputPlaceholder: "Ask a question...",
        launcherLabel: "Chat with us",
        starterQuestions: defaults[2],
        offlineMessage: "We are offline right now.",
      },
      features: { leadCapture: state.purpose !== "support" },
      branding: { showBadge: true },
    }),
    [state.primaryColor, state.position, state.purpose, assistant, greeting, defaults],
  );

  const validationError = validateStep(step, state, assistant);
  function next(event) {
    event.preventDefault();
    if (validationError) {
      const key =
        step === 0
          ? state.businessName.trim()
            ? "websiteUrl"
            : "businessName"
          : assistant.trim()
            ? "primaryColor"
            : "botName";
      setErrors({ [key]: validationError });
      const ids = {
        businessName: "business-name",
        websiteUrl: "website-url",
        botName: "assistant-name",
        primaryColor: "primary-color",
      };
      document.getElementById(ids[key])?.focus();
      return;
    }
    update({ step: step + 1 });
  }

  function showErrors(fields) {
    const business = ["businessName", "websiteUrl", "industry", "purpose"];
    const appearance = ["botName", "greeting", "position", "primaryColor"];
    const target = business.some((key) => fields[key])
      ? 0
      : appearance.some((key) => fields[key])
        ? 2
        : null;
    if (target === null) return false;
    setErrors(fields);
    update({ step: target });
    return true;
  }

  function leave(completed) {
    try {
      window.localStorage.setItem(LAST_BOT_STORAGE_KEY, state.botId);
      if (completed) window.localStorage.removeItem(storageKey);
      else window.localStorage.setItem(`${storageKey}:skipped`, "true");
    } catch {}
    if (completed) {
      queryClient.setQueryData(
        AUTH_USER_QUERY_KEY,
        (response) =>
          response && {
            ...response,
            data: {
              ...response.data,
              onboarding: { ...response.data.onboarding, completed: true },
            },
          },
      );
      void invalidateBotsCache();
    }
    const destination = getOnboardingNext(new URLSearchParams(window.location.search).get("next"));
    if (completed) router.replace(destination);
    else router.push(destination);
  }

  const setIndustry = useCallback((industry) => {
    if (!CONTENT[industry]) return;
    setErrors((current) => ({ ...current, industry: "", botName: "", greeting: "" }));
    setState((current) => ({
      ...current,
      industry,
      botName:
        !current.botName || current.botName === CONTENT[current.industry]?.[0]
          ? CONTENT[industry][0]
          : current.botName,
      greeting:
        !current.greeting || current.greeting === CONTENT[current.industry]?.[1]
          ? CONTENT[industry][1]
          : current.greeting,
    }));
  }, []);

  if (loading)
    return (
      <main className="grid min-h-dvh place-items-center p-4">
        <PanelLoading label="Loading onboarding" className="w-full max-w-[760px]" />
      </main>
    );

  if (loadFailed || !state.botId)
    return (
      <main
        data-auth-form
        className={`${styles.flow} flex min-h-screen items-center justify-center bg-background p-4`}
      >
        <Card className="w-full max-w-md space-y-3 p-6 text-center">
          <h1 className="type-h3">Onboarding is unavailable</h1>
          <p role="alert" className="type-meta">
            {error || "No assistant was found for this account."}
          </p>
          <Button type="button" className="w-full" onClick={() => window.location.reload()}>
            Retry
          </Button>
          <Button asChild variant="secondary">
            <Link href="/dashboard">Go to dashboard</Link>
          </Button>
        </Card>
      </main>
    );

  const withPreview = step === 0 || step === 2;
  const preview = withPreview && (
    <div className={styles.preview}>
      <AppearancePreview botId={state.botId} config={config} mobileInline />
    </div>
  );

  return (
    <div data-auth-form className={`${styles.flow} min-h-dvh bg-background text-foreground`}>
      <header className="sticky top-0 z-20 border-b bg-card px-4 md:px-6">
        <div className="mx-auto flex min-h-[52px] max-w-[1040px] items-center justify-between">
          <Link
            href="/"
            className="flex items-center [&_span.font-sans]:text-xl"
            aria-label="Tellvira home"
          >
            <BrandWordmark size={28} boxClassName="w-auto" />
          </Link>
          <div className="flex items-center">
            <ThemeToggle />
            {step < 4 && (
              <Button variant="ghost" onClick={() => leave(false)}>
                Skip for now
              </Button>
            )}
          </div>
        </div>
      </header>
      <main
        className={`mx-auto space-y-4 p-4 md:space-y-6 md:p-6 ${withPreview ? "max-w-[1040px]" : "max-w-[760px]"}`}
      >
        <Stepper step={step} />
        {step === 4 ? (
          <DoneStep
            state={state}
            assistant={assistant}
            greeting={greeting}
            headingRef={headingRef}
            onComplete={() => leave(true)}
            onInvalid={showErrors}
          />
        ) : (
          <form noValidate onSubmit={next} className="space-y-4 max-lg:pb-24 md:space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-[12rem] flex-1">
                <h1
                  ref={headingRef}
                  tabIndex={-1}
                  className="type-h3 outline-none"
                >
                  {STEPS[step]}
                </h1>
                {DESCRIPTIONS[step] && (
                  <p className="mt-1 type-body-sm text-muted-foreground">{DESCRIPTIONS[step]}</p>
                )}
              </div>
              {withPreview && !desktop && (
                <Sheet>
                  <SheetTrigger asChild>
                    <Button type="button" variant="secondary" className="lg:hidden">
                      <Eye /> Preview
                    </Button>
                  </SheetTrigger>
                  <SheetContent
                    side="bottom"
                    className={`${styles.preview} max-h-[95dvh] overflow-auto rounded-t-2xl p-3 motion-reduce:animate-none`}
                  >
                    <SheetTitle className="sr-only">Assistant preview</SheetTitle>
                    <SheetDescription className="sr-only">
                      Test your current setup.
                    </SheetDescription>
                    {preview}
                  </SheetContent>
                </Sheet>
              )}
            </div>
            {withPreview && (
              <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
                {step === 0 ? (
                  <BusinessStep
                    state={state}
                    update={update}
                    errors={errors}
                    setIndustry={setIndustry}
                  />
                ) : (
                  <AppearanceStep
                    state={state}
                    update={update}
                    errors={errors}
                    assistant={assistant}
                    greeting={greeting}
                  />
                )}
                {desktop && preview}
              </div>
            )}
            {step === 1 && <KnowledgeStep botId={state.botId} />}
            {step === 3 && <InstallStep state={state} update={update} />}
            <footer className="flex items-center justify-between gap-3 border-t pt-4 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-20 max-lg:bg-card max-lg:px-4 max-lg:py-3">
              <Button
                type="button"
                variant="secondary"
                onClick={() => update({ step: step - 1 })}
                disabled={step === 0}
              >
                <ChevronLeft /> Back
              </Button>
              <Button type="submit" className="w-full min-w-0 flex-1">
                {step === 3 ? "Continue" : "Next"} <ChevronRight />
              </Button>
            </footer>
          </form>
        )}
      </main>
    </div>
  );
}
