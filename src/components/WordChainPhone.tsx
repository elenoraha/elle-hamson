import { useEffect, useRef, useState } from "react";

export type PhoneStage = 0 | 1 | 2 | 3;

interface FriendContact {
  id: string;
  name: string;
  handle: string;
  replyByLetter: Record<string, string>;
}

const FRIENDS: FriendContact[] = [
  {
    id: "jordan",
    name: "Jordan",
    handle: "(608) 555-0189",
    replyByLetter: {
      T: "on it!! playing TIMBER right now 🔥",
      E: "oooh playing EMBER right now ⚡",
      D: "say less — dropping DRIFT in!!",
      K: "locked in!! playing KERNEL 🔥",
      L: "got it!! throwing LANTERN on the chain 🙌",
      N: "nice one — playing NEBULA next 👀",
      S: "bet — playing SPARK right now ⚡",
      Y: "on it!! playing YONDER right now 🔥",
    },
  },
  {
    id: "priya",
    name: "Priya",
    handle: "(608) 555-0164",
    replyByLetter: {
      T: "yesss adding TUNDRA right now!!",
      E: "adding ECHO right now!!",
      K: "playing KINETIC!! 🔥",
    },
  },
  {
    id: "marcus",
    name: "Marcus",
    handle: "(608) 555-0137",
    replyByLetter: {
      T: "bet — playing TORCH 🚀",
      E: "bet — playing ECLIPSE 🚀",
    },
  },
];

const SEED_WORD = "CAMPUS";
const START_LETTER = "S";
const DEMO_WORD = "SUMMIT";

export const PHONE_STAGE_META: {
  stage: PhoneStage;
  num: string;
  shortLabel: string;
  title: string;
  detail: string;
}[] = [
  {
    stage: 0,
    num: "01",
    shortLabel: "Morning text",
    title: "A text starts the day",
    detail:
      "At 8:00 a.m. a scheduled job picks the word of the day and texts a play link to the players starting chains.",
  },
  {
    stage: 1,
    num: "02",
    shortLabel: "Play a word",
    title: "No login screen",
    detail:
      "Players stay signed in with a 4-digit PIN, so the link opens right on the word box with the starting letter filled in.",
  },
  {
    stage: 2,
    num: "03",
    shortLabel: "Pick a friend",
    title: "Choose who goes next",
    detail:
      "After a word is accepted, the app makes a fresh invite link and shows friends you've passed to before.",
  },
  {
    stage: 3,
    num: "04",
    shortLabel: "Pass it on",
    title: "Send it from your own phone",
    detail:
      "It opens Messages with the friend's number, your word and the next letter already filled in.",
  },
];

interface WordChainPhoneProps {
  compact?: boolean;
  activeStage?: PhoneStage;
  manualSelectTick?: number;
  onStageChange?: (stage: PhoneStage) => void;
}

function readQueryStage(): PhoneStage | null {
  if (typeof window === "undefined") return null;
  const raw = new URLSearchParams(window.location.search).get("wcStage");
  if (raw === "0" || raw === "1" || raw === "2" || raw === "3") {
    return Number(raw) as PhoneStage;
  }
  return null;
}

export function WordChainPhone({
  compact = false,
  activeStage,
  manualSelectTick = 0,
  onStageChange,
}: WordChainPhoneProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const initialQueryStage = readQueryStage();
  const [internalStage, setInternalStage] = useState<PhoneStage>(
    initialQueryStage ?? 0,
  );
  const stage = activeStage ?? internalStage;

  const setStage = (next: PhoneStage) => {
    setInternalStage(next);
    onStageChange?.(next);
  };

  const [autoPlay, setAutoPlay] = useState<boolean>(initialQueryStage === null);
  const [inView, setInView] = useState<boolean>(false);
  const [cycleKey, setCycleKey] = useState<number>(0);

  // Stage 0 sub-states (RedFlagRyan-style typing → bubble → tap highlight)
  const [smsInTyping, setSmsInTyping] = useState<boolean>(false);
  const [smsInTapPulse, setSmsInTapPulse] = useState<boolean>(false);

  // Stage 1 sub-states (typing word + checking + custom user input)
  const [wordValue, setWordValue] = useState<string>(DEMO_WORD);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [inputError, setInputError] = useState<string>("");

  // Stage 2 sub-states (accepted word + quick-share target pulse)
  const [submittedWord, setSubmittedWord] = useState<string>(DEMO_WORD);
  const [selectedFriend, setSelectedFriend] = useState<FriendContact>(
    FRIENDS[0],
  );
  const [sharePulseId, setSharePulseId] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Stage 3 sub-states (outgoing SMS + friend typing dots + friend reply)
  const [friendTyping, setFriendTyping] = useState<boolean>(false);
  const [friendReplied, setFriendReplied] = useState<boolean>(true);

  // Respect prefers-reduced-motion on initial mount
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setAutoPlay(false);
    }
  }, []);

  // Pause auto-play cleanly if parent step cards were clicked
  useEffect(() => {
    if (manualSelectTick > 0) {
      setAutoPlay(false);
      setSmsInTyping(false);
      setSmsInTapPulse(false);
      setIsSubmitting(false);
      setSharePulseId(null);
      setInputError("");
      if (!wordValue) setWordValue(DEMO_WORD);
      setFriendTyping(false);
      setFriendReplied(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [manualSelectTick]);

  // Start auto-play when the phone enters the viewport so users see Step 01 first
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Sequencer for automatic walkthrough across stages 0 → 1 → 2 → 3
  useEffect(() => {
    if (!autoPlay || !inView) return;

    const timers: number[] = [];
    const after = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };

    if (stage === 0) {
      setSmsInTapPulse(false);
      setSmsInTyping(true);
      after(550, () => setSmsInTyping(false));
      after(2500, () => setSmsInTapPulse(true));
      after(3250, () => {
        setSmsInTapPulse(false);
        setWordValue("");
        setInputError("");
        setIsSubmitting(false);
        setStage(1);
      });
    } else if (stage === 1) {
      setWordValue("");
      setInputError("");
      setIsSubmitting(false);
      // Let the viewer read the logged-in prompt & starting-letter tile before typing
      DEMO_WORD.split("").forEach((_, idx) => {
        after(1500 + idx * 400, () => {
          setWordValue(DEMO_WORD.slice(0, idx + 1));
        });
      });
      after(4900, () => setIsSubmitting(true));
      after(6100, () => {
        setIsSubmitting(false);
        setSubmittedWord(DEMO_WORD);
        setStage(2);
      });
    } else if (stage === 2) {
      setSharePulseId(null);
      setSelectedFriend(FRIENDS[0]);
      // Give plenty of time to read Word Accepted + Quick Share contacts
      after(4200, () => setSharePulseId("jordan"));
      after(5650, () => {
        setSharePulseId(null);
        setFriendTyping(true);
        setFriendReplied(false);
        setStage(3);
      });
    } else if (stage === 3) {
      setFriendTyping(true);
      setFriendReplied(false);
      after(1250, () => {
        setFriendTyping(false);
        setFriendReplied(true);
      });
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, inView, stage, cycleKey]);

  const jumpToStage = (targetStage: PhoneStage) => {
    setAutoPlay(false);
    setSmsInTyping(false);
    setSmsInTapPulse(false);
    setIsSubmitting(false);
    setSharePulseId(null);
    setInputError("");
    if (targetStage === 1 && !wordValue) {
      setWordValue(DEMO_WORD);
    }
    if (targetStage === 3) {
      setFriendTyping(false);
      setFriendReplied(true);
    }
    setStage(targetStage);
  };

  const replayWalkthrough = () => {
    setSubmittedWord(DEMO_WORD);
    setWordValue("");
    setSelectedFriend(FRIENDS[0]);
    setInputError("");
    setStage(0);
    setAutoPlay(true);
    setCycleKey((k) => k + 1);
  };

  const handleManualWordSubmit = () => {
    const cleaned = wordValue.trim().toUpperCase().replace(/[^A-Z]/g, "");
    if (!cleaned || cleaned.length < 2) {
      setInputError("Word must be at least 2 letters");
      return;
    }
    if (cleaned[0] !== START_LETTER) {
      setInputError(`Must start with ${START_LETTER}`);
      return;
    }
    setAutoPlay(false);
    setInputError("");
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedWord(cleaned);
      setStage(2);
    }, 320);
  };

  const handlePickFriend = (friend: FriendContact) => {
    setAutoPlay(false);
    setSelectedFriend(friend);
    setFriendTyping(true);
    setFriendReplied(false);
    setStage(3);
    window.setTimeout(() => {
      setFriendTyping(false);
      setFriendReplied(true);
    }, 850);
  };

  const nextLetter = (submittedWord.slice(-1) || "T").toUpperCase();
  const friendReply =
    selectedFriend.replyByLetter[nextLetter] ??
    `on it!! starting mine with ${nextLetter} right now 🔥`;

  const isMessagesView = stage === 0 || stage === 3;

  return (
    <div
      ref={rootRef}
      className={`wc-phone-stage ${compact ? "is-compact" : ""}`}
    >
      {/* STEP PILLS ABOVE PHONE */}
      <div
        className="wc-stage-pills"
        role="tablist"
        aria-label="UW WordChain mobile walkthrough steps"
      >
        {PHONE_STAGE_META.map((item) => {
          const active = stage === item.stage;
          return (
            <button
              key={item.stage}
              type="button"
              role="tab"
              aria-selected={active}
              className={`wc-stage-pill ${active ? "is-active" : ""}`}
              onClick={() => jumpToStage(item.stage)}
            >
              <span>{item.num}</span>
              <strong>{item.shortLabel}</strong>
            </button>
          );
        })}
      </div>

      {/* TACTILE CELLPHONE BEZEL (REDFLAGRYAN-INSPIRED) */}
      <div className="wc-phone-bezel">
        <div
          className={`wc-phone-screen ${isMessagesView ? "is-ios-dark" : "is-wc-paper"}`}
        >
          {/* PHONE STATUS BAR + DYNAMIC ISLAND */}
          <div
            className={`wc-status-bar ${isMessagesView ? "is-dark" : "is-light"}`}
            aria-hidden="true"
          >
            <span className="wc-status-time">
              {stage === 0 ? "8:00" : stage === 1 ? "8:01" : "8:02"}
            </span>
            <span className="wc-island" />
            <span className="wc-status-icons">5G ▮▮▮</span>
          </div>

          {/* =================================================
              STAGE 0: INCOMING STARTER SMS (MESSAGES APP)
             ================================================= */}
          {stage === 0 && (
            <div className="wc-sms-view" aria-live="polite">
              <div className="wc-sms-header">
                <div className="wc-sms-avatar">W</div>
                <p className="wc-sms-contact">UW WordChain</p>
                <p className="wc-sms-sub">+1 (608) 555-0148 · SMS</p>
              </div>

              <div className="wc-sms-body">
                <p className="wc-sms-day">Today 8:00 AM</p>

                {smsInTyping ? (
                  <div className="wc-typing" aria-label="Incoming message typing">
                    <span />
                    <span />
                    <span />
                  </div>
                ) : (
                  <>
                    <div className="wc-msg is-in is-pop">
                      <div className="wc-msg-bubble">
                        You&apos;ve been selected to start{" "}
                        <strong>Chain B</strong> in today&apos;s UW WordChain!
                        Today&apos;s word is <strong>{SEED_WORD}</strong>. Your
                        first word must start with{" "}
                        <strong>{START_LETTER}</strong>.
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`wc-sms-link-card is-pop ${smsInTapPulse ? "is-tapped" : ""}`}
                      onClick={() => {
                        setAutoPlay(false);
                        setWordValue(DEMO_WORD);
                        setStage(1);
                      }}
                    >
                      <span className="wc-link-preview-top">
                        <span className="wc-mini-w">W</span>
                        <span>uwwordchain.app</span>
                      </span>
                      <strong>
                        Kick off Chain B · Starts with {START_LETTER}
                      </strong>
                      <span className="wc-link-url">
                        uwwordchain.app/play/m4x9p2a →
                      </span>
                    </button>

                    <p className="wc-tap-hint">
                      Tap the invite link to play your turn →
                    </p>
                  </>
                )}
              </div>
            </div>
          )}

          {/* =================================================
              STAGE 1: LOGGED-IN WORD ENTRY (PLAYSCREEN 1:1)
             ================================================= */}
          {stage === 1 && (
            <div className="wc-webapp-view" aria-live="polite">
              <div className="wc-url-pill" aria-hidden="true">
                <span>🔒 uwwordchain.app/play/m4x9p2a</span>
              </div>

              <div className="wc-app-topbar">
                <span className="wc-app-brand">
                  <i aria-hidden="true">W</i> UW WordChain
                </span>
                <span className="wc-logged-pill">● Elle · ≡</span>
              </div>

              <div className="wc-context-strip">
                <span>
                  Today: <strong>{SEED_WORD}</strong>
                </span>
                <span>Chain B · 1 word</span>
              </div>

              <div className="wc-app-body">
                <p className="wc-eyebrow">
                  You&apos;ve been selected to start a chain.
                </p>
                <h4 className="wc-headline">
                  You&apos;re first.
                  <br />
                  Kick it off.
                </h4>

                <div className="wc-letter-row">
                  <div className="wc-letter-tile" aria-hidden="true">
                    {START_LETTER}
                  </div>
                  <div className="wc-letter-copy">
                    <span>
                      First word starts with <strong>{START_LETTER}</strong>
                    </span>
                    <small>
                      Last letter of <strong>{SEED_WORD}</strong>
                    </small>
                  </div>
                </div>

                <label
                  className="sr-only"
                  htmlFor={compact ? "wc-word-home" : "wc-word-app"}
                >
                  Enter a word starting with {START_LETTER}
                </label>
                <input
                  id={compact ? "wc-word-home" : "wc-word-app"}
                  type="text"
                  className={`wc-word-input ${inputError ? "is-error" : ""}`}
                  value={wordValue}
                  placeholder={`${START_LETTER}...`}
                  maxLength={14}
                  autoComplete="off"
                  spellCheck={false}
                  onFocus={() => setAutoPlay(false)}
                  onChange={(e) => {
                    setAutoPlay(false);
                    setInputError("");
                    setWordValue(
                      e.target.value.toUpperCase().replace(/[^A-Z]/g, ""),
                    );
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleManualWordSubmit();
                    }
                  }}
                />

                {inputError && <p className="wc-input-err">{inputError}</p>}

                <button
                  type="button"
                  className="wc-submit-btn"
                  onClick={handleManualWordSubmit}
                >
                  {isSubmitting ? "Checking word..." : "Submit →"}
                </button>

                <p className="wc-auth-note">
                  Signed in via 4-digit PIN · Type a word or watch auto-play
                </p>
              </div>
            </div>
          )}

          {/* =================================================
              STAGE 2: WORD ACCEPTED + LOGGED-IN QUICK SHARE
             ================================================= */}
          {stage === 2 && (
            <div className="wc-webapp-view" aria-live="polite">
              <div className="wc-url-pill" aria-hidden="true">
                <span>🔒 uwwordchain.app/play/m4x9p2a</span>
              </div>

              <div className="wc-app-topbar">
                <span className="wc-app-brand">
                  <i aria-hidden="true">W</i> UW WordChain
                </span>
                <span className="wc-logged-pill">● Elle · ≡</span>
              </div>

              <div className="wc-context-strip">
                <span>
                  Today: <strong>{SEED_WORD}</strong>
                </span>
                <span>Chain B · 2 words</span>
              </div>

              <div className="wc-app-body is-compact-pad">
                <p className="wc-eyebrow is-accepted">Word accepted ✓</p>
                <h4 className="wc-headline">{submittedWord}</h4>
                <p className="wc-next-hint">
                  Next word starts with <strong>{nextLetter}</strong>
                </p>

                <div className="wc-pass-card">
                  <p className="wc-eyebrow">Pass the chain</p>
                  <div className="wc-share-token">
                    uwwordchain.app/play/k8n3v7q
                  </div>

                  <div className="wc-share-btns">
                    <button
                      type="button"
                      className="wc-submit-btn"
                      onClick={() => handlePickFriend(FRIENDS[0])}
                    >
                      Send via text →
                    </button>
                    <button
                      type="button"
                      className="wc-copy-btn"
                      onClick={() => {
                        setAutoPlay(false);
                        setCopiedLink(true);
                        window.setTimeout(() => setCopiedLink(false), 1800);
                      }}
                    >
                      {copiedLink ? "✓ Link copied" : "Copy link"}
                    </button>
                  </div>

                  <div className="wc-quick-share">
                    <p className="wc-eyebrow">Quick share — past players</p>
                    {FRIENDS.map((f) => (
                      <div key={f.id} className="wc-friend-row">
                        <span>{f.name}</span>
                        <button
                          type="button"
                          className={`wc-friend-btn ${sharePulseId === f.id ? "is-pulsing" : ""}`}
                          onClick={() => handlePickFriend(f)}
                        >
                          Text →
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =================================================
              STAGE 3: OUTGOING SMS TO FRIEND + REPLY
             ================================================= */}
          {stage === 3 && (
            <div className="wc-sms-view" aria-live="polite">
              <div className="wc-sms-header">
                <div className="wc-sms-avatar is-friend">
                  {selectedFriend.name[0]}
                </div>
                <p className="wc-sms-contact">{selectedFriend.name}</p>
                <p className="wc-sms-sub">{selectedFriend.handle} · iMessage</p>
              </div>

              <div className="wc-sms-body">
                <p className="wc-sms-day">Today 8:02 AM</p>

                <div className="wc-msg is-out is-pop">
                  <div className="wc-msg-bubble">
                    You&apos;re next in the chain! I played{" "}
                    <strong>{submittedWord}</strong>, so your word starts with{" "}
                    <strong>{nextLetter}</strong>. Keep the chain going:{" "}
                    <span className="wc-out-link">
                      uwwordchain.app/play/k8n3v7q
                    </span>
                  </div>
                  <span className="wc-delivered">Delivered</span>
                </div>

                {friendTyping && (
                  <div
                    className="wc-typing"
                    aria-label={`${selectedFriend.name} is typing`}
                  >
                    <span />
                    <span />
                    <span />
                  </div>
                )}

                {friendReplied && (
                  <div className="wc-msg is-in is-pop">
                    <p className="wc-sender-label">{selectedFriend.name}</p>
                    <div className="wc-msg-bubble">{friendReply}</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* HOME INDICATOR BAR */}
          <div
            className={`wc-home-bar ${isMessagesView ? "is-dark" : "is-light"}`}
            aria-hidden="true"
          >
            <span />
          </div>
        </div>
      </div>

      {/* REPLAY & AUTO-PLAY CONTROLS (REDFLAGRYAN STYLE) */}
      <div className="wc-phone-controls">
        <button
          type="button"
          className="wc-ctrl-btn is-replay"
          onClick={replayWalkthrough}
        >
          ▶ Replay phone flow
        </button>

        {stage < 3 ? (
          <button
            type="button"
            className="wc-ctrl-btn"
            onClick={() => setAutoPlay((p) => !p)}
          >
            {autoPlay ? "❚❚ Pause" : "▶ Auto-advance"}
          </button>
        ) : (
          <button
            type="button"
            className="wc-ctrl-btn"
            onClick={() => jumpToStage(1)}
          >
            ✎ Try your own word
          </button>
        )}
      </div>
    </div>
  );
}
