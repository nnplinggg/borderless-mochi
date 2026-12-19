import { useState } from "react";
import { ArrowRight, Check, MapPin, Upload } from "lucide-react";
import {
  bengali,
  factsFromDescription,
  money,
  sample,
  activeRetailer,
  retailerOpportunities,
  type Product,
  type RetailerBrief,
} from "./model";
import {
  Field,
  go,
  Language,
  load,
  Logo,
  Modal,
  save,
  Stamp,
  Switch,
  useApp,
} from "./shared";

const labels = {
  name: "Product name",
  category: "Category",
  flavor: "Original flavor",
  format: "Product format",
  ingredients: "Ingredients",
  story: "Cultural story",
  capacity: "Monthly capacity (boxes)",
  minimum: "Minimum order (boxes)",
  lead: "Lead time (days)",
  price: "Wholesale price (¥)",
};
const bn = [
  "পণ্যের নাম",
  "বিভাগ",
  "মূল স্বাদ",
  "পণ্যের ধরন",
  "উপকরণ",
  "সাংস্কৃতিক গল্প",
  "মাসিক উৎপাদন (বাক্স)",
  "সর্বনিম্ন অর্ডার (বাক্স)",
  "সময় (দিন)",
  "পাইকারি মূল্য (¥)",
];
function blank(): Product {
  return {
    ...sample(),
    ...Object.fromEntries(Object.keys(sample()).map((k) => [k, ""])),
    confirmed: false,
  };
}
export function ProfileForm({
  custom = false,
  close,
}: {
  custom?: boolean;
  close: () => void;
}) {
  const { c, patch, lang, notify } = useApp();
  const [native, toggle] = useState(lang === 2);
  const [p, set] = useState<Product>(() =>
    custom ? load("my-product", blank()) : c.profile,
  );
  function change(data: Partial<Product>) {
    set({ ...p, ...data });
  }
  const [error, warn] = useState("");
  const t = (en: string, b: string) => (native ? b : en);
  async function upload(file?: File) {
    if (!file) return;
    try {
      const img = await createImageBitmap(file),
        canvas = document.createElement("canvas"),
        scale = Math.min(1, 950 / Math.max(img.width, img.height));
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas
        .getContext("2d")!
        .drawImage(img, 0, 0, canvas.width, canvas.height);
      set((current) => ({
        ...current,
        photo: canvas.toDataURL("image/jpeg", 0.82),
      }));
      warn("");
    } catch {
      warn("Choose a readable JPG, PNG or WebP photograph.");
    }
  }
  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        if (+p.minimum > +p.capacity && p.capacity) {
          warn("Minimum order exceeds monthly capacity.");
          return;
        }
        if (custom) {
          if (!save("my-product", p)) {
            warn("Storage is full. Try a smaller photo.");
            return;
          }
        } else patch({ profile: p, proposed: false });
        notify(t("Product profile saved", "পণ্যের তথ্য সংরক্ষিত হয়েছে"));
        close();
      }}
    >
      <Switch
        items={["English", "বাংলা"]}
        index={+native}
        onChange={(n) => {
          toggle(!!n);
          if ([sample().description, bengali].includes(p.description))
            change({ description: n ? bengali : sample().description });
        }}
      />
      <div className="row">
        <img className="thumb" src={p.photo || "/art/mochi.svg"} alt="" />
        <label className="btn outline upload">
          <Upload />
          {t("Upload photo", "ছবি দিন")}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => upload(e.target.files?.[0])}
          />
        </label>
        <button
          type="button"
          className="link"
          onClick={() =>
            set({
              ...sample(),
              description: native ? bengali : sample().description,
            })
          }
        >
          {t("Use sample", "নমুনা নিন")}
        </button>
      </div>
      <Field
        area
        label={t("Tell us about your product", "আপনার পণ্যের বিবরণ")}
        value={p.description}
        onChange={(description) => change({ description })}
      />
      <small>
        {t("Example", "উদাহরণ")} — {native ? bengali : sample().description}
      </small>
      {custom && !p.name && !p.description && (
        <button
          className="link"
          type="button"
          onClick={() => {
            const description = native ? bengali : sample().description;
            const facts = factsFromDescription(description);
            set({ ...blank(), photo: p.photo, description, ...facts });
            warn("");
          }}
        >
          {t(
            "Fill only the facts in this example",
            "উদাহরণের তথ্য দিয়ে আবার শুরু করুন",
          )}
        </button>
      )}
      <div className="fields">
        {(["origin", "destination"] as const).map((key, i) => (
          <Field
            key={key}
            label={
              i
                ? t("Destination market", "গন্তব্য")
                : t("Country of origin", "উৎপত্তির দেশ")
            }
            value={p[key]}
            onChange={(s) => change({ [key]: s })}
          />
        ))}
        {(Object.keys(labels) as (keyof typeof labels)[]).map((key, i) => (
          <Field
            key={key}
            required={key === "name"}
            number={i >= 6}
            label={native ? bn[i] : labels[key]}
            value={p[key]}
            onChange={(s) =>
              change({
                [key]: s,
                ...(key === "capacity" ? { confirmed: false } : {}),
              })
            }
          />
        ))}
      </div>
      <label>
        <input
          type="checkbox"
          checked={p.confirmed}
          disabled={!Number(p.capacity)}
          onChange={(e) => change({ confirmed: e.target.checked })}
        />
        {t(
          "I confirm my production capacity",
          "আমি উৎপাদন ক্ষমতা নিশ্চিত করছি",
        )}
      </label>
      <small>
        {t(
          "Manual profile · Sample values are fictional. Empty fields stay unconfirmed.",
          "নমুনার সব তথ্য কাল্পনিক। খালি ঘরগুলো অনিশ্চিত থাকবে।",
        )}
      </small>
      {error && <strong role="alert">{error}</strong>}
      <button className="btn">
        {t("Save product profile", "পণ্য সংরক্ষণ করুন")}
        <Check />
      </button>
    </form>
  );
}
export function Start() {
  const { lang } = useApp(),
    [saved, show] = useState(!!load("my-product", null)),
    p = load<Product>("my-product", blank());
  return (
    <main className="wrap onboard">
      <div className="between">
        <Logo />
        <Language />
      </div>
      <div className="pair">
        <div className="stack">
          <h1>
            {lang === 2
              ? "যাত্রা শুরু হোক ঘর থেকে।"
              : "Every journey starts at home."}
          </h1>
          <img
            className="photo"
            src={p.photo || "/art/food.webp"}
            alt={p.name || "Fresh fuchka in Dhaka"}
          />
          <h3>
            {p.name || "Dhaka Bites"} · {p.origin || "Bangladesh"}
          </h3>
          <p>
            Try a prepared Fuchka kit in the guided demo. Your own profile stays
            on this device, separate from the fictional pilot.
          </p>
          <a href="#/demo" className="link">
            Use the Dhaka Bites demo <ArrowRight />
          </a>
        </div>
        <div className="panel pad">
          {saved ? (
            <div className="stack">
              <img width="90" src="/art/mochi.svg" alt="Mochi" />
              <h2>{p.name}</h2>
              <p>{p.description}</p>
              <strong>
                {p.origin || "Unconfirmed"} → {p.destination || "Unconfirmed"}
              </strong>
              <p>
                Your profile is saved on this device. Reopen it here for your
                next market.
              </p>
              <button className="btn" onClick={() => show(false)}>
                Edit product profile
              </button>
              <a href="#/demo" className="link">
                Explore the sample collection <ArrowRight />
              </a>
            </div>
          ) : (
            <ProfileForm custom close={() => show(true)} />
          )}
        </div>
      </div>
    </main>
  );
}
export function ProductPage() {
  const { c, lang } = useApp(),
    p = c.profile,
    [edit, open] = useState(false);
  return (
    <div className="pair">
      <img
        className="photo"
        src="/art/food.webp"
        alt="Fresh fuchka at a Dhaka food stall"
      />
      <div className="stack">
        <div className="row">
          <MapPin /> Dhaka Bites · {p.origin || "Unconfirmed"}
        </div>
        <h2>{p.name}</h2>
        <p>
          {lang === 2 && p.description === sample().description
            ? bengali
            : p.description}
        </p>
        <div className="row">
          <img className="thumb" src={p.photo} alt="Original product" />
          <div>
            <strong>
              {p.format} · {p.flavor}
            </strong>
            <p>
              {p.capacity && p.confirmed
                ? p.capacity + " boxes / month"
                : "Capacity unconfirmed"}{" "}
              · {p.price ? money(+p.price) + " per box" : "Price unconfirmed"}
            </p>
          </div>
        </div>
        <div className="row">
          <button className="btn outline" onClick={() => open(true)}>
            Edit profile
          </button>
          <small>Prepared sample</small>
        </div>
      </div>
      {edit && (
        <Modal title="Product profile" close={() => open(false)}>
          <ProfileForm close={() => open(false)} />
        </Modal>
      )}
    </div>
  );
}
export function Opportunity() {
  const { c, patch, notify, setRole } = useApp(),
    [edit, open] = useState(false),
    [b, set] = useState(c.brief),
    p = c.profile;
  const retailer = activeRetailer(c);
  const fit =
    p.confirmed &&
    +p.capacity >= c.brief.quantity &&
    +p.minimum <= c.brief.quantity;
  return (
    <div className="stack full opportunity">
      <div
        className="retailer-picker"
        role="group"
        aria-label="Retail opportunities"
      >
        {retailerOpportunities.map((option) => {
          const selected = option.id === retailer.id;
          const brief = selected
            ? c.brief
            : (c.retailerBriefs?.[option.id] ?? option.brief);
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              disabled={c.orders.length > 0 && !selected}
              onClick={() => {
                if (selected) return;
                patch({
                  retailerId: option.id,
                  retailerBriefs: {
                    ...c.retailerBriefs,
                    [retailer.id]: c.brief,
                  },
                  brief: { ...brief },
                  proposed: false,
                });
              }}
            >
              <strong>{option.name}</strong>
              <small>{option.categoryLabel}</small>
              <span>
                {brief.quantity} boxes · Up to {money(brief.max)} each
              </span>
            </button>
          );
        })}
      </div>
      {c.orders.length > 0 && (
        <small>
          The retailer is fixed for submitted orders. Reset the demo to try
          another pilot.
        </small>
      )}
      <div className="pair">
        <div className="stack">
          <img
            className="photo short"
            src={retailer.image}
            alt={retailer.imageAlt}
          />
          <h3>Why this could work</h3>
          <p>
            {retailer.pitch}{" "}
            {fit
              ? "The pilot fits your capacity."
              : "Check your capacity and minimum order."}{" "}
            {+p.price > c.brief.max
              ? "The wholesale price exceeds the brief."
              : ""}
          </p>
        </div>
        <div className="stack">
          <div className="between">
            <strong>
              {retailer.id === "don-quijote"
                ? "Hypothetical brief · No affiliation"
                : "Fictional retailer brief"}
            </strong>
            <button
              className="link"
              disabled={c.orders.length > 0}
              onClick={() => {
                set(c.brief);
                setRole(1);
                open(true);
              }}
            >
              Edit as retailer
            </button>
          </div>
          <h2>{retailer.name}</h2>
          <strong>
            Beppu, Japan · {c.brief.quantity} boxes · Up to {money(c.brief.max)}{" "}
            each
          </strong>
          <p>
            {c.brief.category} for {c.brief.audience}. {c.brief.format}.{" "}
            {c.brief.interest}.
          </p>
          <small>
            Check flavor, Japanese instructions, shelf life and import
            preparation before launch.
          </small>
          {!fit ? (
            <button className="link" onClick={() => go("/demo/1")}>
              Review capacity in Product
            </button>
          ) : c.proposed ? (
            <div className="row">
              <Stamp text="Sent" />
              Demo proposal recorded
            </div>
          ) : (
            <button
              className="btn"
              onClick={() => {
                setRole(0);
                patch({ proposed: true });
                notify("Proposal saved for " + retailer.name);
              }}
            >
              Propose my product
            </button>
          )}
        </div>
      </div>
      {edit && (
        <Modal title="Retailer brief" close={() => open(false)}>
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              patch({ brief: b, proposed: false });
              open(false);
              notify("Retailer brief updated");
            }}
          >
            {(Object.keys(b) as (keyof RetailerBrief)[]).map((k, i) => (
              <Field
                key={k}
                required
                label={
                  [
                    "Pilot quantity",
                    "Wholesale ceiling (¥)",
                    "Category",
                    "Audience",
                    "Format",
                    "Local connection",
                  ][i]
                }
                number={i < 2}
                value={b[k]}
                onChange={(v) => set({ ...b, [k]: i < 2 ? +v : v })}
              />
            ))}
            <button className="btn">Save brief</button>
          </form>
        </Modal>
      )}
    </div>
  );
}
