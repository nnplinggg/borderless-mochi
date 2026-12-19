import { useState } from "react";
import { Check, ChevronDown, Pencil } from "lucide-react";
import { Compare } from "./Home";
import { Field, Modal, passportUrl, QR, Stamp, Switch, useApp } from "./shared";
import { newRoom, pic, readiness, studio, type LicensingRecord } from "./model";
import { Steps } from "./Public";
export function Source() {
  return (
    <a
      className="link small"
      href="https://www.maff.go.jp/e/policies/intel/gi_act/register/s33.html"
      target="_blank"
      rel="noreferrer"
    >
      Oita kabosu · Japan MAFF ↗
    </a>
  );
}
export function Adapt() {
  const { c, patch, notify, setRole } = useApp(),
    i = c.selected,
    v = c.variants[i];
  const [editing, set] = useState(false),
    [draft, edit] = useState(v);
  const locked = !!c.orders.length;
  return (
    <div className="stack full">
      <div className="between">
        <Switch
          items={c.variants.map((v) => v.name)}
          index={i}
          onChange={(n) =>
            locked
              ? notify("Order placed. Reset the demo to change concept.")
              : patch({ selected: n, preferred: n === c.preferred ? n : null })
          }
        />
        <small>
          Concept hypotheses · {c.variants.filter((v) => v.feasible).length}{" "}
          feasible
        </small>
      </div>
      <div className="pair">
        <div className="stack">
          <img key={i} src={pic(i)} className="photo enter" alt={v.title} />
          <div className="row">
            <img className="thumb" src={pic(0)} alt="Original" />
            <div>
              <strong>Keep</strong> · Dhaka’s crispy shells
              <br />
              Crack it. Fill it. Pop it.
            </div>
          </div>
        </div>
        <div className="stack">
          <h2>{v.flavor}</h2>
          <p>
            <b>Adapt</b> · {v.why} {v.pack}.
          </p>
          <p>
            <b>Make</b> · {v.production}
          </p>
          <p>
            <b>Validate</b> · {v.check}
          </p>
          {i === 1 && <Source />}
          <div className="row">
            <button
              disabled={locked}
              className="link"
              onClick={() => {
                edit(v);
                set(true);
              }}
            >
              <Pencil />
              Edit parameters
            </button>
            <label>
              <input
                type="checkbox"
                checked={v.feasible}
                disabled={locked}
                onChange={() =>
                  patch({
                    variants: c.variants.map((x, j) =>
                      i === j ? { ...v, feasible: !v.feasible } : x,
                    ),
                    approved: false,
                    preferred: null,
                    room: newRoom(),
                  })
                }
              />
              Feasible
            </label>
          </div>
          {c.approved ? (
            <div className="row">
              <Stamp text="Ready" /> Feasibility confirmed
            </div>
          ) : (
            <button
              disabled={!c.variants.some((x) => x.feasible)}
              className="btn"
              onClick={() => {
                setRole(0);
                patch({
                  approved: true,
                  selected: v.feasible
                    ? i
                    : c.variants.findIndex((x) => x.feasible),
                });
                notify("Manufacturer review saved");
              }}
            >
              Confirm feasible variants <Check />
            </button>
          )}
        </div>
      </div>
      {editing && (
        <Modal title={v.name} close={() => set(false)}>
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              patch({
                variants: c.variants.map((x, j) => (i === j ? draft : x)),
                versions: c.versions.map((n, j) => (i === j ? n + 1 : n)),
                approved: false,
                preferred: null,
                room: newRoom(),
                licensing: c.licensing.map((l, j) =>
                  j === i
                    ? { status: "Independent", version: c.versions[i] + 1 }
                    : l,
                ),
                checks: { ...c.checks, [v.check]: "" },
              });
              set(false);
              notify("New draft saved. Confirm feasibility again.");
            }}
          >
            {(["flavor", "portion", "pack", "retail", "local"] as const).map(
              (key, j) => (
                <Field
                  key={key}
                  number={key === "retail"}
                  required={j !== 4}
                  label={
                    [
                      "Flavor direction",
                      "Portion size",
                      "Packaging",
                      "Retail price (¥)",
                      "Local ingredients",
                    ][j]
                  }
                  value={draft[key]}
                  onChange={(s) => edit({ ...draft, [key]: j === 3 ? +s : s })}
                />
              ),
            )}
            <small>
              Starts a fresh vote and artwork review. Package illustrations stay
              as concept mockups.
            </small>
            <button className="btn">Save draft</button>
          </form>
        </Modal>
      )}
    </div>
  );
}

export function Packaging() {
  const { c, patch, role, setRole, notify, room, lang } = useApp(),
    i = c.selected,
    v = c.variants[i],
    license = c.licensing[i];
  const [tab, set] = useState(0);
  function record(status: LicensingRecord["status"]) {
    patch({
      licensing: c.licensing.map((l, j) => (j === i ? { ...l, status } : l)),
    });
    notify("Artwork review updated");
  }
  return (
    <div className="stack full">
      <Switch
        items={[
          "Front",
          "Back",
          "Product story",
          "Preparation",
          "Digital passport",
        ]}
        index={tab}
        onChange={set}
      />
      <div className="pair">
        <Compare index={i} />
        <div className="stack" key={tab}>
          {tab === 0 && (
            <>
              <div className="row">
                <img
                  width="95"
                  src="/art/fuchi.svg"
                  alt="Fuchi with a passport"
                />
                <div>
                  <h2>{v.title}</h2>
                  <strong>Crack it. Fill it. Pop it.</strong>
                </div>
              </div>
              <p>{v.story}</p>
              {i === 1 && <Source />}
            </>
          )}
          {tab === 1 && (
            <>
              <h2>{v.title}</h2>
              <p lang="ja">{v.ja}</p>
              <p>
                {v.flavor} · {v.portion}
                <br />
                {v.pack} · V{c.versions[i]}
                <br />
                Made in {c.profile.origin || "unconfirmed location"} by Dhaka
                Bites
              </p>
              <small>
                Draft back panel · Ingredient and allergen review pending
              </small>
            </>
          )}
          {tab === 2 && (
            <>
              <h2>From a Dhaka food stall</h2>
              <p>{c.profile.story}</p>
              <p>{v.story}</p>
              <p lang="ja">{v.ja}</p>
            </>
          )}
          {tab === 3 && <Steps lang={lang} />}
          {tab === 4 && (
            <>
              <QR href={passportUrl(i, room)} title={v.title} />
              <a className="btn" href={passportUrl(i, room)}>
                Open passport
              </a>
            </>
          )}
        </div>
      </div>
      <div className="between rule">
        <div>
          <b>{studio.name}</b> · Optional demo review
          <br />
          <small>
            {license.status === "Independent"
              ? "Independent artwork · No partner license needed"
              : license.status === "Submitted"
                ? "Awaiting review"
                : "Demo approval recorded · Beppu pilot packaging only"}
          </small>
        </div>
        {license.status === "Independent" ? (
          <button className="link" onClick={() => record("Submitted")}>
            Request artwork review
          </button>
        ) : license.status === "Submitted" ? (
          <div className="row">
            <button className="link" onClick={() => record("Independent")}>
              Withdraw
            </button>
            <button
              className="btn"
              onClick={() => {
                setRole(2);
                record("Demo approved");
              }}
            >
              {role === 2 ? "Approve artwork" : "Approve as partner"}
            </button>
          </div>
        ) : (
          <Stamp text="Demo" />
        )}
      </div>
    </div>
  );
}
export function Readiness() {
  const { c, patch } = useApp(),
    { groups, total, done } = readiness(c);
  const [item, set] = useState(""),
    [note, edit] = useState("");
  return (
    <div className="stack full">
      <div className="between">
        <h2>
          {done} of {total} items prepared
        </h2>
        <strong>{c.variants[c.selected].name}</strong>
      </div>
      <progress value={done} max={total} />
      <p>
        Complete the missing information below. Import, label and allergen
        questions still need professional review. All orders are simulations.
      </p>
      {Object.entries(groups).map(([group, items]) => (
        <details key={group}>
          <summary>
            {group}
            <span>
              {
                items.filter(
                  (i) =>
                    i.status === "Missing information" ||
                    i.status === "Requires professional review",
                ).length
              }{" "}
              open <ChevronDown />
            </span>
          </summary>
          {items.map(({ label, status }) => (
            <div className="between line" key={label}>
              <span>{label}</span>
              {c.checks[label] ||
              (status === "Missing information" &&
                ![
                  "Rights-holder review",
                  "Usage restrictions",
                  "Production capacity",
                  "Production lead time",
                  "Wholesale price",
                  "Product specifications",
                  "Country of origin",
                ].includes(label)) ? (
                <button
                  className="link"
                  onClick={() => {
                    set(label);
                    edit(c.checks[label] || "");
                  }}
                >
                  {status} <Pencil />
                </button>
              ) : (
                <small>{status}</small>
              )}
            </div>
          ))}
        </details>
      ))}
      <small>
        Update your product profile, artwork review or retail brief to change
        linked items. Progress tracks preparation only.
      </small>
      {item && (
        <Modal title={item} close={() => set("")}>
          <Field
            label="Preparation notes or document reference"
            area
            value={note}
            onChange={edit}
          />
          <button
            className="btn"
            onClick={() => {
              patch({ checks: { ...c.checks, [item]: note.trim() } });
              set("");
            }}
          >
            {note.trim() ? "Save information" : "Mark missing"}
          </button>
        </Modal>
      )}
    </div>
  );
}
