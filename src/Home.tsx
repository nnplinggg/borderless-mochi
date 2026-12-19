import { ArrowRight, BookOpen, Menu, Play, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Language, Logo, useApp } from "./shared";
import { pic, variants } from "./model";

const copy = [
  {
    how: "How it works",
    collection: "Collections",
    space: "Workspace",
    demo: "Guided demo",
    line: ["Little products.", "Big journeys."],
    sub: "Helping local food brands become local favorites abroad.",
    start: "Start your product journey",
    story: "Explore the Fuchka Onsen story",
    steps: [
      "Meet your product",
      "Find a retail partner",
      "Create a local edition",
    ],
    details: [
      "Share a photo, your recipe’s story and how much you can make.",
      "Match your product to a real need on a retailer’s shelf.",
      "Work with local designers, test your ideas and take a first order.",
    ],
    transform: "From Dhaka to Beppu",
    tag: "Made somewhere. Welcomed everywhere.",
  },
  {
    how: "使い方",
    collection: "コレクション",
    space: "ワークスペース",
    demo: "デモを見る",
    line: ["小さな商品。", "大きな旅。"],
    sub: "地元で愛される食品を、海外でも愛される一品へ。",
    start: "商品の旅を始める",
    story: "フチカ温泉の物語を見る",
    steps: ["商品を紹介", "お店と出会う", "地域限定版をつくる"],
    details: [
      "写真や商品のストーリー、生産量を登録します。",
      "お店が探している商品とマッチングします。",
      "現地のデザイナーとアイデアを試し、初めての注文へ。",
    ],
    transform: "ダッカから別府へ",
    tag: "生まれた場所から、世界へ。",
  },
  {
    how: "কীভাবে কাজ করে",
    collection: "সংগ্রহ",
    space: "কর্মক্ষেত্র",
    demo: "ডেমো দেখুন",
    line: ["ছোট্ট পণ্য।", "বিশাল যাত্রা।"],
    sub: "দেশের খাবারকে বিদেশেও সবার প্রিয় করে তুলুন।",
    start: "পণ্যের যাত্রা শুরু করুন",
    story: "ফুচকা অনসেনের গল্প জানুন",
    steps: ["পণ্য পরিচিতি", "বিক্রেতা খুঁজুন", "স্থানীয় সংস্করণ তৈরি করুন"],
    details: [
      "ছবি, গল্প ও উৎপাদন ক্ষমতা জানান।",
      "দোকানের চাহিদার সঙ্গে আপনার পণ্য মেলান।",
      "স্থানীয় ডিজাইনারের সঙ্গে কাজ করে প্রথম অর্ডার নিন।",
    ],
    transform: "ঢাকা থেকে বেপ্পু",
    tag: "এক জায়গায় তৈরি। সর্বত্র স্বাগত।",
  },
];
function Route() {
  return (
    <div className="route">
      <span>
        <i />
        Dhaka, Bangladesh
      </span>
      <svg viewBox="0 0 190 50" fill="none" aria-hidden="true">
        <path
          d="M1 32C27 8 42 21 67 29S113 44 147 21"
          stroke="#86765c"
          strokeDasharray="4 6"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M137 18L183 4 161 38 155 25Z"
          fill="#96b190"
          stroke="#47654d"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <path
          d="M155 25L181 6 151 31Z"
          fill="#fff"
          stroke="#486b52"
          strokeWidth="1.5"
        />
      </svg>
      <span>
        <i />
        Beppu, Japan
      </span>
    </div>
  );
}
export function Compare({ index = 1 }: { index?: number }) {
  const [after, set] = useState(true);
  return (
    <div className="compare">
      <img
        src={index === 0 ? "/art/food.webp" : pic(0)}
        alt="Original Dhaka Bites"
      />
      <img
        className={after ? "reveal" : ""}
        src={pic(index)}
        alt={variants[index].title}
      />
      <div className="toggle">
        <button aria-pressed={!after} onClick={() => set(false)}>
          Before
        </button>
        <button aria-pressed={after} onClick={() => set(true)}>
          After
        </button>
      </div>
    </div>
  );
}
export function Home({ section }: { section: string }) {
  const { lang } = useApp(),
    t = copy[lang];
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (section) document.getElementById(section)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [section]);
  return (
    <main className="home" lang={["en", "ja", "bn"][lang]}>
      <header className="top">
        <div className="wrap between">
          <Logo />
          <nav className={menu ? "open" : ""} onClick={() => setMenu(false)}>
            <a href="#/how">{t.how}</a>
            <a href="#/collections">{t.collection}</a>
            <a href="#/workspace">{t.space}</a>
          </nav>
          <div className="row">
            <Language />
            <a className="btn outline" href="#/demo">
              <Play size={16} fill="currentColor" />
              {t.demo}
            </a>
            <button
              className="icon hamburger"
              aria-label="Menu"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <div className="hero">
        <div className="wrap">
          <div className="heroText">
            <h1>
              {t.line[0]}
              <br />
              {t.line[1]}
              <svg
                className="underline"
                viewBox="0 0 360 26"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4 21Q125 -7 352 10Q365 14 345 19Q158 9 9 26Q-2 26 4 21"
                  fill="#f3bcca"
                />
              </svg>
            </h1>
            <p>{t.sub}</p>
            <a className="btn maincta" href="#/start">
              {t.start}
              <ArrowRight />
            </a>
            <a className="story" href="#/story">
              <BookOpen size={21} />
              {t.story}
            </a>
          </div>
          <div className="art">
            <img
              src="/art/hero.webp"
              fetchPriority="high"
              alt="Fuchka Onsen with crispy shells, tamarind and fresh kabosu among Beppu’s hot springs"
            />
            <Route />
          </div>
        </div>
        {[1, 2, 3, 4, 5].map((i) => (
          <i key={i} className={"petal p" + i} />
        ))}
      </div>
      <section id="how">
        <div className="wrap center">
          <h2 className="bloom">{t.how}</h2>
          <div className="trio">
            {t.steps.map((step, i) => (
              <div key={step}>
                <img src={"/art/step" + i + ".webp"} alt="" />
                <h3>{step}</h3>
                <p>{t.details[i]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="collections" className="wrap">
        <div className="pair">
          <Compare />
          <div className="stack">
            <img
              width="98"
              src="/art/fuchi.svg"
              alt="Fuchi holding a passport"
            />
            <h2>{t.transform}</h2>
            <p>{[variants[1].story, variants[1].ja, variants[1].bn][lang]}</p>
            <a className="btn" href="#/story">
              {t.story}
              <ArrowRight />
            </a>
          </div>
        </div>
        <h2>{t.collection}</h2>
        <div className="trio">
          {["Fuchka Onsen", "Coconut crackers", "Matcha brigadeiro"].map(
            (name, i) => (
              <article key={name}>
                <img
                  loading="lazy"
                  className="photo"
                  src={i ? "/art/collection" + i + ".webp" : pic(1)}
                  alt={name}
                />
                <h3>{name}</h3>
                <p>
                  {
                    [
                      "Bangladesh → Beppu · Pilot concept",
                      "Vietnam → Okinawa · Preview",
                      "Brazil → Uji · Preview",
                    ][i]
                  }
                </p>
              </article>
            ),
          )}
        </div>
      </section>
      <footer>
        <div className="wrap between">
          <Logo />
          {t.tag}
          <a href="#/demo" className="link">
            {t.demo}
            <ArrowRight />
          </a>
        </div>
      </footer>
    </main>
  );
}

export function Story() {
  const { lang } = useApp(),
    t = copy[lang],
    v = variants[1];
  return (
    <main className="wrap onboard">
      <div className="between">
        <Logo />
        <Language />
      </div>
      <div className="pair">
        <div className="stack">
          <Compare />
          <Route />
        </div>
        <div className="stack">
          <img width="116" src="/art/fuchi.svg" alt="Fuchi" />
          <h1>Fuchka Onsen</h1>
          <h3>{t.transform}</h3>
          <p>{[v.story, v.ja, v.bn][lang]}</p>
          <p>
            {
              [
                "Dhaka Bites keeps the street food ritual intact. Crack a shell, fill it with sauce and pop it in your mouth. A souvenir box tells the story to visitors in Beppu.",
                "ダッカの屋台の楽しみ方をそのままに。皮を割り、具とソースを入れてひと口で。別府のお土産箱に物語を込めました。",
                "ঢাকার রাস্তার খাবারের চেনা মজা। ফুচকা ফাটান, পুর আর টকজল দিয়ে মুখে দিন। বেপ্পুর উপহারের বাক্সে থাকছে এই গল্প।",
              ][lang]
            }
          </p>
          <a className="btn" href="#/demo">
            {t.demo}
            <ArrowRight />
          </a>
          <a href="#/passport/kabosu" className="link">
            <BookOpen />
            {
              ["Open product passport", "商品パスポート", "পণ্যের পাসপোর্ট"][
                lang
              ]
            }
          </a>
        </div>
      </div>
    </main>
  );
}
