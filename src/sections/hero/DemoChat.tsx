import { useEffect, useRef, useState } from "react";
import { DEMO_SCRIPT, type DemoMessage } from "@/lib/demoScript";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const TYPING_HEADER = "Interviewly";

type DemoChatProps = {
  cycle: number;
};

export function DemoChat({ cycle }: DemoChatProps) {
  const [messages, setMessages] = useState<DemoMessage[]>([]);
  const [isTyping, setIsTyping] = useState(true);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const timeouts = useRef<number[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  const clearTimers = () => {
    timeouts.current.forEach((id) => window.clearTimeout(id));
    timeouts.current = [];
  };

  const sleep = (ms: number) =>
    new Promise<void>((resolve) => {
      const id = window.setTimeout(() => resolve(), ms);
      timeouts.current.push(id);
    });

  useEffect(() => {
    let cancelled = false;
    clearTimers();
    setMessages([]);
    setIsTyping(true);

    const run = async () => {
      if (prefersReducedMotion) {
        setIsTyping(false);
        setMessages(DEMO_SCRIPT);
        return;
      }
      await sleep(800);
      if (cancelled) return;
      setIsTyping(false);

      for (const item of DEMO_SCRIPT) {
        if (cancelled) return;
        if (item.type === "ai") {
          setIsTyping(true);
          await sleep(780);
          if (cancelled) return;
          setIsTyping(false);
        }

        setMessages((prev) => [...prev, item]);
        await sleep(item.type === "user" ? 720 : 980);
      }
    };

    run();

    return () => {
      cancelled = true;
      clearTimers();
    };
  }, [cycle, prefersReducedMotion]);

  useEffect(() => {
    if (!bodyRef.current) return;
    bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, isTyping]);

  return (
    <div
      ref={bodyRef}
      className="flex h-[300px] flex-col gap-2 overflow-auto px-4 py-4"
      style={{ scrollbarGutter: "stable" }}
      aria-live="polite"
    >
      {messages.map((message, index) => (
        <div
          key={`${message.type}-${index}`}
          className={`bubble ${message.type === "ai" ? "bubble-ai" : "bubble-user"}`}
        >
          {message.text}
        </div>
      ))}

      {isTyping && (
        <div className="bubble bubble-ai">
          <div className="text-[13px] font-extrabold text-[color:var(--petrol-900)]">
            {TYPING_HEADER}
          </div>
          <div className="typing" aria-hidden>
            <span />
            <span />
            <span />
          </div>
        </div>
      )}
    </div>
  );
}
