import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { pic, variants, type ConsumerFeedback } from "./model";
import {
  Field,
  Language,
  Logo,
  passportUrl,
  QR,
  url,
  useApp,
  useFeedback,
} from "./shared";
const translation = [
  {
    hello: "Hello from Dhaka and Beppu!",
    steps: ["Crack it.", "Fill it.", "Pop it."],
    how: [
      "Make a small hole in the crispy shell.",
      "Spoon in the filling and add a little sauce.",
      "Enjoy the crunch in one bite.",
    ],
    story:
      "Dhaka Bites brings the street food of Bangladesh to your table. In Dhaka, friends gather around stalls to share these crisp, filled shells.",
    country: "Made in Bangladesh",
    info: "DIY street food kit · Pilot design with Yunomori Cultural Studio. Ingredients and allergens await review.",
    ask: "Which Fuchka would you most like to try?",
    why: "What caught your eye or left you curious? (optional)",
    feedback: "Tell us about your experience",
    submit: "Send feedback",
    vote: "Submit vote",
    thanks: "Thank you from Fuchi!",
    share: "Share this passport",
    local: "Saved on this device",
    live: "Shared feedback",
    guide: "Tap each step to learn how to eat fuchka.",
  },
  {
    hello: "ダッカと別府から、こんにちは！",
    steps: ["割って。", "詰めて。", "ひと口で。"],
    how: [
      "サクサクの皮に小さな穴を開けます。",
      "具を詰め、ソースを少し加えます。",
      "ひと口で食感を楽しんでください。",
    ],
    story:
      "ダッカ・バイツがお届けするバングラデシュの屋台の味。ダッカでは友人と屋台を囲み、具が詰まったサクサクのフチカを楽しみます。",
    country: "バングラデシュ製",
    info: "手作り屋台キット。ユノモリ文化スタジオとの架空の企画です。原材料・アレルギー情報は確認中です。",
    ask: "どのフチカを食べてみたいですか？",
    why: "気になった点や質問はありますか？（任意）",
    feedback: "ご感想をお聞かせください",
    submit: "感想を送る",
    vote: "投票する",
    thanks: "フチより、ありがとう！",
    share: "パスポートを共有",
    local: "この端末に保存済み",
    live: "共有の回答",
    guide: "各ステップをタップして食べ方を確認しましょう。",
  },
  {
    hello: "ঢাকা ও বেপ্পু থেকে শুভেচ্ছা!",
    steps: ["ফাটান।", "পুর দিন।", "মুখে দিন।"],
    how: [
      "মচমচে খোলে ছোট্ট ছিদ্র করুন।",
      "পুর ও অল্প টকজল দিন।",
      "এক কামড়ে উপভোগ করুন।",
    ],
    story:
      "ঢাকা বাইটস নিয়ে এসেছে বাংলাদেশের রাস্তার খাবার। ঢাকায় বন্ধুরা একসঙ্গে দাঁড়িয়ে পুরভরা মচমচে ফুচকা খায়।",
    country: "বাংলাদেশে তৈরি",
    info: "নিজে তৈরির কিট। ইউনোমোরি কালচারাল স্টুডিওর সঙ্গে কাল্পনিক প্রকল্প। উপকরণ ও অ্যালার্জির তথ্য যাচাই করা বাকি।",
    ask: "কোন ফুচকা চেখে দেখতে চান?",
    why: "কী ভালো লেগেছে বা বুঝতে অসুবিধা হয়েছে? (ঐচ্ছিক)",
    feedback: "আপনার অভিজ্ঞতা জানান",
    submit: "মতামত পাঠান",
    vote: "ভোট দিন",
    thanks: "ফুচির পক্ষ থেকে ধন্যবাদ!",
    share: "পাসপোর্ট শেয়ার করুন",
    local: "এই ডিভাইসে সংরক্ষিত",
    live: "শেয়ার করা মতামত",
    guide: "কীভাবে খাবেন জানতে ধাপগুলোতে চাপ দিন।",
  },
];
export function Steps({ lang }: { lang: number }) {
  const t = translation[lang],
    [active, set] = useState(0);
  return (
    <div className="steps">
      <small>{t.guide}</small>
      <div className="row">
        {t.steps.map((label, n) => (
          <button
            key={label}
            aria-pressed={active === n}
            onClick={() => set(n)}
          >
            <svg
              viewBox="0 0 90 70"
              aria-hidden="true"
              fill="none"
              stroke="#885128"
              strokeWidth="2.6"
              strokeLinecap="round"
            >
              {n === 2 ? (
                <>
                  <path d="M12 33Q45 46 78 33Q46 91 12 33Z" fill="#ee9993" />
                  <path d="M28 17V7m34 10V7M15 23h7m44 0h7" />
                </>
              ) : (
                <>
                  <ellipse cx="45" cy="43" rx="30" ry="23" fill="#ffc86b" />
                  <ellipse cx="45" cy="29" rx="15" ry="6" fill="#95542d" />
                  <path d="M24 44l2 2m14 7 2 2m20-10 2 2" />
                  {n === 0 ? (
                    <path d="m29 15-6-7m20 4 4-9m10 13 9-6M47 35l-5 7 6 2-4 5" />
                  ) : (
                    <>
                      <circle cx="37" cy="26" r="6" fill="#9bb46f" />
                      <circle cx="50" cy="25" r="7" fill="#fa9058" />
                      <path
                        d="M45 13Q44 5 73 9L85 3M45 13Q63 24 73 9"
                        fill="#e1d5bd"
                      />
                    </>
                  )}
                </>
              )}
            </svg>
            {label}
          </button>
        ))}
      </div>
      <p>{t.how[active]}</p>
    </div>
  );
}
function Thanks() {
  const { lang } = useApp();
  return (
    <div role="status" className="row">
      <img className="cheer" width="72" src="/art/fuchi.svg" alt="Fuchi" />
      <b>{translation[lang].thanks}</b>
    </div>
  );
}
function PublicHeader() {
  return (
    <header className="between">
      <Logo />
      <Language />
    </header>
  );
}
export function Passport({
  index,
  embedded = false,
}: {
  index: number;
  embedded?: boolean;
}) {
  const { lang, room } = useApp(),
    v = variants[index],
    t = translation[lang],
    [done, set] = useState(false),
    [comment, edit] = useState(""),
    { submit, online } = useFeedback(room);
  const href = passportUrl(index, room);
  return (
    <article
      className={embedded ? "pair passport" : "public passport stack panel pad"}
      lang={["en", "ja", "bn"][lang]}
    >
      {!embedded && <PublicHeader />}
      <div className="stack">
        <div className="passportPic">
          <img className="photo" src={pic(index)} alt={v.title} />
          <img className="fuchi" src="/art/fuchi.svg" alt="Fuchi" />
        </div>
        <h2>{v.title}</h2>
        <strong>{t.country} · Dhaka Bites</strong>
        {embedded ? (
          <a className="link" href={href} target="_blank">
            {t.share}
            <ArrowUpRight />
          </a>
        ) : (
          <>
            <h3>{t.hello}</h3>
            <p>{t.story}</p>
          </>
        )}
      </div>
      <div className="stack">
        <p>{[v.story, v.ja, v.bn][lang]}</p>
        <Steps lang={lang} />
        {!embedded && (
          <>
            <small>{t.info}</small>
            {done ? (
              <Thanks />
            ) : (
              <form
                className="stack"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (comment.trim()) {
                    submit({ kind: "passport", variant: index, comment });
                    set(true);
                  }
                }}
              >
                <Field
                  area
                  required
                  label={t.feedback}
                  value={comment}
                  onChange={edit}
                />
                <button disabled={!comment.trim()} className="btn">
                  {t.submit}
                </button>
              </form>
            )}
            <small>{online ? t.live : t.local}</small>
          </>
        )}
        <QR title={t.share} href={href} />
      </div>
    </article>
  );
}
function Results({
  rows,
  options,
}: {
  rows: ConsumerFeedback[];
  options: number[];
}) {
  const { c, patch, setRole, notify } = useApp();
  const live = rows.filter(
    (r) => r.kind === "vote" && options.includes(r.variant),
  );
  const counts = variants.map(
    (_, i) => live.filter((r) => r.variant === i).length,
  );
  const leading = options.filter((i) => counts[i] === Math.max(...counts));
  const themes = [
    "citrus",
    "kabosu",
    "box",
    "flavor",
    "instructions",
    "tamarind",
  ].filter(
    (w) => live.filter((r) => r.comment.toLowerCase().includes(w)).length >= 2,
  );
  return (
    <div className="stack full">
      <h3>Live concept votes · {live.length}</h3>
      {options.map((i) => (
        <div key={i}>
          <div className="between">
            <strong>{variants[i].name}</strong>
            {counts[i]} ·{" "}
            {live.length ? Math.round((100 * counts[i]) / live.length) : 0}%
          </div>
          <div className="bar">
            <i
              style={{
                width:
                  (live.length ? (100 * counts[i]) / live.length : 0) + "%",
              }}
            />
          </div>
        </div>
      ))}
      {themes.length > 0 && <p>Repeated words · {themes.join(", ")}</p>}
      <small>
        Visual interest only. Next, taste-test{" "}
        {leading.length === 1 ? variants[leading[0]].name : "the concepts"}{" "}
        against the original recipe.
      </small>
      <details>
        <summary>
          Comments & sample tasting <ChevronDown />
        </summary>
        {rows
          .filter((r) => r.comment)
          .map((r) => (
            <p key={r.id}>
              <b>
                {variants[r.variant].name} · {r.kind}
              </b>{" "}
              — {r.comment}
            </p>
          ))}
        <p>
          Simulated tasting note — Try a milder citrus sample alongside the
          first batch.
        </p>
      </details>
      <label className="field">
        Retailer choice
        <select
          disabled={!!c.orders.length}
          value={c.preferred ?? ""}
          onChange={(e) => {
            const n = +e.target.value;
            setRole(1);
            patch({ selected: n, preferred: n });
            notify("Pilot concept updated");
          }}
        >
          <option value="" disabled>
            Choose a pilot concept
          </option>
          {options.map((i) => (
            <option key={i} value={i}>
              {variants[i].name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
export function Voting({
  external = false,
  allowed,
}: {
  external?: boolean;
  allowed?: number[];
}) {
  const { c, lang, room } = useApp(),
    t = translation[lang],
    { rows, online, submit } = useFeedback(room);
  const options = allowed ?? [0, 1, 2].filter((i) => c.variants[i].feasible);
  const [choice, choose] = useState(-1),
    [comment, edit] = useState(""),
    [done, set] = useState(false);
  const href = url("vote?room=" + room + "&options=" + options.join(""));
  if ((!external || !location.hash.includes("room=")) && !c.approved)
    return (
      <div className="stack">
        <h2>Which concepts can you make?</h2>
        <p>Dhaka Bites must confirm production feasibility before testing.</p>
        <a className="btn" href="#/demo/3">
          Review variants
        </a>
      </div>
    );
  return (
    <div className={external ? "public ballot panel pad stack" : "pair vote"}>
      {external && <PublicHeader />}
      <div className="stack full">
        {done ? (
          <>
            <Thanks />
            {!external && (
              <button
                className="link"
                onClick={() => {
                  set(false);
                  choose(-1);
                  edit("");
                }}
              >
                Next voter
              </button>
            )}
          </>
        ) : (
          <>
            <h3>{t.ask}</h3>
            <div className="choices">
              {options.map((i) => (
                <button
                  key={i}
                  onClick={() => choose(i)}
                  aria-pressed={choice === i}
                >
                  <img src={pic(i)} alt="" />
                  {variants[i].name}
                  {choice === i && <Check />}
                </button>
              ))}
            </div>
            <Field area label={t.why} value={comment} onChange={edit} />
            <button
              disabled={choice < 0}
              className="btn"
              onClick={() => {
                submit({ kind: "vote", variant: choice, comment });
                set(true);
              }}
            >
              {t.vote}
            </button>
          </>
        )}
        {!external && <QR href={href} title="Scan to vote" />}
        <small>{online ? t.live : t.local}</small>
      </div>
      {!external && <Results rows={rows} options={options} />}
    </div>
  );
}
