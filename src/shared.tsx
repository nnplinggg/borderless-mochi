import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  Globe,
  Share2,
  X,
} from "lucide-react";
import QRCode from "qrcode";
import { type Collection, type ConsumerFeedback, variants } from "./model";
export type Patch = (change: Partial<Collection>) => void;
export function go(path: string) {
  location.hash = path;
}
export const AppContext = createContext(
  {} as {
    c: Collection;
    patch: Patch;
    lang: number;
    setLang: (n: number) => void;
    notify: (s: string) => void;
    role: number;
    setRole: (n: number) => void;
    room: string;
  },
);
export const useApp = () => useContext(AppContext);
export function Logo() {
  return (
    <a className="logo" href="#/" aria-label="Mochi home">
      <img src="/art/mochi.svg" alt="" />
      <img src="/art/wordmark.svg" alt="mochi." />
    </a>
  );
}
export function Language() {
  const { lang, setLang } = useApp();
  return (
    <label className="selecticon">
      <Globe size={19} />
      {["EN", "日本語", "বাংলা"][lang]}
      <ChevronDown size={15} />
      <select
        aria-label="Language"
        value={lang}
        onChange={(e) => setLang(+e.target.value)}
      >
        {["English", "日本語", "বাংলা"].map((l, i) => (
          <option key={l} value={i}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      aria-label={title}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="stack pad">
        <div className="between">
          <h2>{title}</h2>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function Stamp({ text = "Beppu" }: { text?: string }) {
  return (
    <span className="stamp">
      <Check size={22} />
      {text}
    </span>
  );
}
export function Field({
  label,
  value,
  onChange,
  number = false,
  area = false,
  required = false,
}: {
  label: string;
  value: string | number;
  onChange: (s: string) => void;
  number?: boolean;
  area?: boolean;
  required?: boolean;
}) {
  return (
    <label className="field">
      {label}
      {area ? (
        <textarea
          maxLength={500}
          value={value}
          required={required}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          type={number ? "number" : "text"}
          min={number ? 1 : undefined}
          max={number ? 1000000 : undefined}
          placeholder="Unconfirmed"
          value={value}
          required={required}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}
export function Switch({
  items,
  index,
  onChange,
}: {
  items: string[];
  index: number;
  onChange: (i: number) => void;
}) {
  return (
    <div className="switch">
      {items.map((s, i) => (
        <button
          type="button"
          key={s}
          aria-pressed={i === index}
          onClick={() => onChange(i)}
        >
          {s}
        </button>
      ))}
    </div>
  );
}
export function url(path: string) {
  return location.origin + location.pathname + "#/" + path;
}
export function passportUrl(i: number, room: string) {
  return url("passport/" + variants[i].slug + "?room=" + room);
}
export function QR({ href, title }: { href: string; title: string }) {
  const [src, set] = useState(""),
    [manual, show] = useState(false),
    [expanded, expand] = useState(false);
  const { notify, lang } = useApp();
  useEffect(() => {
    let active = true;
    QRCode.toDataURL(href, {
      width: 640,
      margin: 3,
      color: { dark: "#304b37" },
    }).then((data) => {
      if (active) set(data);
    });
    return () => {
      active = false;
    };
  }, [href]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(href);
      notify(["Link copied", "コピーしました", "লিঙ্ক কপি হয়েছে"][lang]);
    } catch {
      show(true);
    }
  }
  return (
    <div className="qr">
      <button
        className="qrImage"
        title="Enlarge QR"
        aria-label="Enlarge QR"
        onClick={() => expand(true)}
      >
        <img
          width="122"
          height="122"
          src={src || undefined}
          alt={title + " QR"}
        />
      </button>
      {expanded && (
        <Modal close={() => expand(false)} title={title}>
          <img className="largeQR" src={src} alt={title} />
          <a className="link" href={href} target="_blank" rel="noreferrer">
            {href}
          </a>
        </Modal>
      )}
      <div>
        <strong>{title}</strong>
        <div className="row">
          <button onClick={copy} className="link">
            <Copy />
            {["Copy link", "コピー", "কপি"][lang]}
          </button>
          <a href={src} download="mochi-qr.png" className="link">
            <Download />
            QR
          </a>
          {!!navigator.share && (
            <button
              className="icon"
              aria-label="Share"
              onClick={() =>
                navigator.share({ url: href, title }).catch(() => {})
              }
            >
              <Share2 />
            </button>
          )}
        </div>
        {manual && (
          <input
            aria-label="Link"
            readOnly
            onFocus={(e) => e.target.select()}
            value={href}
          />
        )}{" "}
        {["localhost", "127.0.0.1"].includes(location.hostname) && (
          <small>
            {
              [
                "Open on a network address for phone scans.",
                "スマホでの読み取りにはネットワークアドレスが必要です。",
                "ফোনে স্ক্যান করতে নেটওয়ার্ক ঠিকানা ব্যবহার করুন।",
              ][lang]
            }
          </small>
        )}
      </div>
    </div>
  );
}
export function load<T>(key: string, seed: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null") ?? seed;
  } catch {
    return seed;
  }
}
export function save(key: string, data: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
export function useFeedback(room: string) {
  const key = "responses-" + room,
    api = "/api/feedback/" + room;
  const [rows, set] = useState<ConsumerFeedback[]>(() => load(key, [])),
    [online, status] = useState(false);
  function merge(incoming: ConsumerFeedback[]) {
    const next = [
      ...new Map(
        [...load<ConsumerFeedback[]>(key, []), ...incoming].map((r) => [
          r.id,
          r,
        ]),
      ).values(),
    ];
    save(key, next);
    set(next);
  }
  useEffect(() => {
    let live = true;
    const tick = async () => {
      try {
        const res = await fetch(api, { signal: AbortSignal.timeout(3000) });
        const data = await res.json();
        if (!res.ok || !Array.isArray(data)) throw Error();
        if (live) {
          merge(data);
          status(true);
        }
      } catch {
        if (live) {
          merge([]);
          status(false);
        }
      }
    };
    tick();
    const id = setInterval(tick, 2500);
    return () => {
      live = false;
      clearInterval(id);
    };
    // merge reads from this room's storage on each poll
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api]);
  async function submit(data: Omit<ConsumerFeedback, "id">) {
    const row = {
      ...data,
      id: Date.now().toString(36) + Math.random().toString(36).slice(2),
    };
    merge([row]);
    try {
      const res = await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(row),
        signal: AbortSignal.timeout(2500),
      });
      const latest = await res.json();
      if (!res.ok || !Array.isArray(latest)) throw Error();
      merge(latest);
      status(true);
    } catch {
      status(false);
    }
  }
  return { rows, online, submit };
}
