import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Maximize,
  RotateCcw,
} from "lucide-react";
import "@fontsource-variable/nunito";
import "@fontsource-variable/noto-sans-jp";
import "@fontsource-variable/noto-sans-bengali";
import "./style.css";
import {
  activeRetailer,
  chapters,
  initial,
  variants,
  type Collection,
} from "./model";
import {
  AppContext,
  go,
  Language,
  load,
  Logo,
  Modal,
  save,
  useApp,
} from "./shared";
import { Dashboard, RolePicker } from "./Workspace";
import { Home, Story } from "./Home";
import { Start, ProductPage, Opportunity } from "./Profile";
import { Adapt, Packaging, Readiness } from "./Studio";
import { Passport, Voting } from "./Public";
import { Order, Restock } from "./Orders";

const titles = [
  "Every journey starts at home.",
  "Someone in Beppu is looking for something special.",
  "Keep the soul. Adapt the experience.",
  "Meet Fuchi, your little local ambassador.",
  "Let’s prepare for the next border.",
  "Let’s ask Beppu.",
  "Your first order from Japan.",
  "Hello from Dhaka and Beppu!",
  "One little order is just the beginning.",
];
const rolesStart = [0, 1, 3];
function Workspace({ stage, demo }: { stage: number; demo: boolean }) {
  const { c, patch, setRole, notify } = useApp(),
    [reset, ask] = useState(false);
  const prefix = demo ? "/demo/" : "/workspace/";
  function step(n: number) {
    if (demo) setRole(n >= 5 ? 1 : 0);
    go(prefix + (n + 1));
  }
  function next() {
    if (stage === 2 && !c.approved) {
      notify("Confirm feasible variants to continue");
      return;
    }
    if (stage === 5 && !c.approved) {
      step(2);
      return;
    }
    if (stage === 6 && c.orders[0]?.status !== "Delivered") {
      notify("Finish the order and record delivery first");
      return;
    }
    if (stage === 8) {
      ask(true);
      return;
    }
    step(stage + 1);
  }
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.repeat ||
        document.querySelector("dialog[open]") ||
        (e.target as Element).closest("input,textarea,select,[contenteditable]")
      )
        return;
      if (e.key === "ArrowLeft" && stage > 0) step(stage - 1);
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  });
  const pages = [
    <ProductPage />,
    <Opportunity />,
    <Adapt />,
    <Packaging />,
    <Readiness />,
    <Voting />,
    <Order />,
    <Passport index={c.selected} embedded />,
    <Restock />,
  ];
  return (
    <main className="workspace">
      <header className="between">
        <Logo />
        <div className="row">
          <RolePicker
            onChange={(n) => {
              setRole(n);
              go(prefix + (rolesStart[n] + 1));
              notify(
                [
                  "Dhaka Bites",
                  activeRetailer(c).name,
                  "Yunomori Cultural Studio",
                ][n],
              );
            }}
          />
          <Language />
          <button
            className="icon"
            title="Full screen"
            aria-label="Full screen"
            onClick={() =>
              document.fullscreenElement
                ? document.exitFullscreen()
                : document.documentElement
                    .requestFullscreen?.()
                    .catch(() => notify("Full screen unavailable"))
            }
          >
            <Maximize size={19} />
          </button>
          <button className="link" onClick={() => ask(true)}>
            <RotateCcw />
            Reset
          </button>
        </div>
      </header>
      <div className="desk">
        <div className="between heading">
          <strong>
            {demo ? "Guided demo" : "Collection workspace"} · Dhaka → Beppu
          </strong>
          <a className="link" href={"#/workspace"}>
            {demo ? "Open workspace" : "All tools"} <ArrowRight />
          </a>
        </div>
        <nav aria-label="Journey" className="chapters">
          {chapters.map((title, i) => (
            <button
              key={i}
              aria-current={stage === i ? "step" : undefined}
              onClick={() => step(i)}
            >
              <span>{i < stage ? <Check size={15} /> : i + 1}</span>
              {title}
            </button>
          ))}
        </nav>
        <div className="panel pad enter" key={stage + c.room}>
          <h1>{titles[stage]}</h1>
          {pages[stage]}
        </div>
      </div>
      <div className="controls">
        <div className="between">
          <button
            className="link"
            onClick={() => (stage === 0 ? go("/") : step(stage - 1))}
          >
            <ArrowLeft />
            {stage ? "Previous" : "Home"}
          </button>
          <small>Step {stage + 1} of 9 · Fictional pilot</small>
          <button className="btn" onClick={next}>
            {stage === 8 ? "Restart demo" : "Next"}
            <ArrowRight />
          </button>
        </div>
      </div>
      {reset && (
        <Modal title="Reset the demonstration?" close={() => ask(false)}>
          <p>
            Restore the sample collection and start a new voting room. Your
            personal profile stays on this device.
          </p>
          <div className="row">
            <button
              className="btn"
              onClick={() => {
                patch(initial());
                ask(false);
                setRole(0);
                go("/demo/1");
                notify("Demo reset");
              }}
            >
              Reset demo
            </button>
            <button className="link" onClick={() => ask(false)}>
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </main>
  );
}
function App() {
  const [hash, route] = useState(location.hash),
    [c, set] = useState<Collection>(() => load("mochi-v1", initial())),
    [lang, setLanguage] = useState(() => load("mochi-lang", 0)),
    [role, setRole] = useState(() => load("mochi-role", 0)),
    [toast, message] = useState("");
  const timer = useRef<number>(0);
  function notify(s: string) {
    message(s);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => message(""), 2500);
  }
  function patch(change: Partial<Collection>) {
    const next = { ...c, ...change };
    set(next);
    if (!save("mochi-v1", next)) notify("Storage full. Changes are temporary.");
  }
  useEffect(() => {
    const change = () => route(location.hash);
    const sync = (e: StorageEvent) => {
      if (e.key === "mochi-v1") set(load("mochi-v1", initial()));
    };
    window.addEventListener("hashchange", change);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("hashchange", change);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const [path, query] = hash.replace(/^#\/?/, "").split("?"),
    [page, id] = path.split("/"),
    params = new URLSearchParams(query);
  const room = /^[a-z0-9]{6,32}$/.test(params.get("room") || "")
    ? params.get("room")!
    : c.room;
  const stage = Math.min(8, Math.max(0, (Number.isInteger(+id) ? +id : 1) - 1));
  useEffect(() => {
    if (page === "demo" && !id) setRole(0);
  }, [page, id]);
  useEffect(() => {
    if (!load("mochi-v1", null)) save("mochi-v1", c);
  }, [c]);
  useEffect(() => {
    window.scrollTo(0, 0);
    document
      .querySelector('[aria-current="step"]')
      ?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [hash]);
  useEffect(() => {
    save("mochi-lang", lang);
    save("mochi-role", role);
  }, [lang, role]);
  const i = variants.findIndex((v) => v.slug === id);
  const options = [0, 1, 2].filter((n) =>
    (params.get("options") || "012").includes(String(n)),
  );
  return (
    <AppContext.Provider
      value={{
        c,
        patch,
        role,
        setRole,
        lang,
        setLang: setLanguage,
        notify,
        room,
      }}
    >
      {page === "workspace" && !id ? (
        <Dashboard />
      ) : page === "demo" || page === "workspace" ? (
        <Workspace stage={stage} demo={page === "demo"} />
      ) : page === "story" ? (
        <Story />
      ) : page === "start" ? (
        <Start />
      ) : page === "passport" ? (
        <Passport key={hash} index={i < 0 ? c.selected : i} />
      ) : page === "vote" ? (
        <Voting key={hash} external allowed={options} />
      ) : (
        <Home section={page} />
      )}
      {toast && (
        <div role="status" className="toast">
          {toast}
        </div>
      )}
    </AppContext.Provider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
