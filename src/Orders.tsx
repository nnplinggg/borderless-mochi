import { useState } from "react";
import { PackageCheck } from "lucide-react";
import {
  activeRetailer,
  inventory,
  money,
  orderError,
  pic,
  readiness,
  type PurchaseOrder,
} from "./model";
import { Field, Stamp, useApp } from "./shared";

function Purchase({ restock = false }: { restock?: boolean }) {
  const { c, patch, notify, setRole } = useApp(),
    last = c.orders.at(-1);
  const current = restock
    ? last?.status !== "Delivered"
      ? last
      : undefined
    : c.orders[0];
  const i = current?.variant ?? c.selected,
    v = c.variants[i];
  const [quantity, setQty] = useState(
      String(restock ? last?.quantity : c.brief.quantity),
    ),
    [price, setPrice] = useState(
      String(restock ? last?.price : c.profile.price),
    );
  const q = current?.quantity ?? +quantity,
    p = current?.price ?? +price,
    error = orderError(c, q, p);
  const [available, confirm] = useState(false);
  function advance(status: PurchaseOrder["status"]) {
    const order = {
      quantity: q,
      price: p,
      variant: i,
      version: c.versions[i],
      status,
    };
    if (current)
      patch({
        orders: c.orders.map((o) => (o === current ? { ...o, status } : o)),
      });
    else patch({ orders: [...c.orders, order] });
    setRole(status === "Delivered" || status === "Submitted" ? 1 : 0);
    notify(
      {
        Submitted: "Demo request sent to Dhaka Bites",
        Confirmed: "Dhaka Bites accepted the order",
        "In production": "Production started",
        Delivered: "Inventory updated",
      }[status],
    );
  }
  return (
    <div className="stack full">
      <div className="between">
        <h3>
          {restock ? "Reorder" : "Pilot order"} · {v.name}
        </h3>
        <b>{current?.status || "Draft"}</b>
      </div>
      <small>
        Dhaka Bites → {activeRetailer(c).name}, Beppu · V
        {current?.version ?? c.versions[i]} · {c.profile.lead || "?"} days
      </small>
      {current ? (
        <p>
          {q} boxes × {money(p)} wholesale
        </p>
      ) : (
        <div className="fields">
          <Field number label="Boxes" value={quantity} onChange={setQty} />
          <Field
            number
            label="Wholesale (¥)"
            value={price}
            onChange={setPrice}
          />
        </div>
      )}
      <div className="between">
        <h2>{money(q * p)}</h2>
        <small>Suggested retail {money(v.retail)} / box</small>
      </div>
      {!current ? (
        <>
          {error && <strong>{error}</strong>}
          <button
            className="btn"
            disabled={!!error}
            onClick={() => advance("Submitted")}
          >
            {restock ? "Request reorder" : "Submit demo order"}
          </button>
        </>
      ) : current.status === "Submitted" ? (
        <>
          {restock && (
            <label>
              <input
                type="checkbox"
                checked={available}
                onChange={(e) => confirm(e.target.checked)}
              />
              Production available
            </label>
          )}
          <button
            className="btn"
            disabled={restock && !available}
            onClick={() => advance("Confirmed")}
          >
            {restock ? "Accept reorder" : "Confirm as manufacturer"}
          </button>
        </>
      ) : current.status === "Confirmed" ? (
        <>
          <div className="row">
            <img
              className="cheer"
              src="/art/fuchi.svg"
              width="90"
              alt="Fuchi celebrating"
            />
            <Stamp text="Beppu" />
            <strong>
              {restock ? "The journey continues!" : "Order confirmed!"}
            </strong>
          </div>
          <button className="btn" onClick={() => advance("In production")}>
            Start production
          </button>
        </>
      ) : current.status === "In production" ? (
        <button className="btn" onClick={() => advance("Delivered")}>
          Record delivery as retailer <PackageCheck />
        </button>
      ) : (
        <strong>Delivered to Beppu</strong>
      )}
      <small>Conditional simulation · No money or goods change hands.</small>
    </div>
  );
}
export function Order() {
  const { c } = useApp(),
    { pending } = readiness(c);
  return (
    <div className="pair">
      <div className="stack">
        <img
          className="photo"
          src={pic(c.selected)}
          alt={c.variants[c.selected].name}
        />
        <a className="link" href="#/demo/5">
          {pending.length} preparation items open · Review
        </a>
      </div>
      <Purchase />
    </div>
  );
}
export function Restock() {
  const { c, patch, setRole, notify } = useApp(),
    { delivered, sold, remaining, rate } = inventory(c),
    [note, edit] = useState(c.feedback),
    [seasonal, set] = useState(c.seasonal);
  if (!delivered)
    return (
      <div className="stack">
        <h2>Waiting for the first delivery</h2>
        <p>
          Submit and confirm a demo order, start production, then record its
          arrival in Beppu.
        </p>
        <a className="btn" href="#/demo/7">
          Open order
        </a>
      </div>
    );
  function sell(n: number) {
    setRole(1);
    patch({ sold: n });
    notify("Simulated inventory updated");
  }
  const demo = Math.max(0, remaining - 4);
  return (
    <div className="pair">
      <div className="stack full">
        <h3>Simulated sales · {activeRetailer(c).name}</h3>
        <h2>{remaining} boxes left</h2>
        <progress max={delivered} value={sold} />
        <b>
          {sold} sold of {delivered} delivered · {rate}% sell-through
        </b>
        <div className="row">
          {demo > 0 && (
            <button className="btn" onClick={() => sell(sold + demo)}>
              Simulate {demo} sales
            </button>
          )}
          <button
            className="btn outline"
            disabled={!remaining}
            onClick={() => sell(sold + 1)}
          >
            Sell one
          </button>
          <button
            className="link"
            disabled={!sold}
            onClick={() => sell(sold - 1)}
          >
            Undo one
          </button>
        </div>
        <strong>
          {remaining <= 5 ? "Time to restock" : "Reorder threshold"} · 5 boxes
        </strong>
        <details>
          <summary>
            Retailer feedback {c.feedback || c.seasonal ? "· Shared" : ""}
          </summary>
          <Field
            area
            label="Note to Dhaka Bites"
            value={note}
            onChange={edit}
          />
          <label>
            <input
              type="checkbox"
              checked={seasonal}
              onChange={(e) => set(e.target.checked)}
            />
            Request a seasonal edition
          </label>
          <button
            className="link"
            onClick={() => {
              patch({ feedback: note, seasonal });
              notify("Feedback shared with Dhaka Bites");
            }}
          >
            Share feedback
          </button>
        </details>
        {c.orders.length > 1 && (
          <details>
            <summary>Order history ({c.orders.length})</summary>
            {c.orders.map((o, i) => (
              <p key={i}>
                {o.quantity} × {money(o.price)} · {o.status}
              </p>
            ))}
          </details>
        )}
      </div>
      <div className="stack full">
        {(c.feedback || c.seasonal) && (
          <p>
            Retailer note · {c.feedback}{" "}
            {c.seasonal && "Seasonal edition requested."}
          </p>
        )}
        <Purchase key={c.orders.length + "-" + delivered} restock />
      </div>
    </div>
  );
}
