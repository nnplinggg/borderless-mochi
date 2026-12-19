import { ArrowRight, ChevronDown, UserRound } from "lucide-react";
import {
  activeRetailer,
  chapters,
  inventory,
  money,
  pic,
  readiness,
  roles,
  studio,
} from "./model";
import { Language, Logo, useApp } from "./shared";
export function RolePicker({ onChange }: { onChange: (n: number) => void }) {
  const { role } = useApp();
  return (
    <label className="selecticon">
      <UserRound size={19} />
      {roles[role]}
      <ChevronDown size={16} />
      <select
        aria-label="Demo role"
        value={role}
        onChange={(e) => onChange(+e.target.value)}
      >
        {roles.map((r, i) => (
          <option value={i} key={r}>
            {r}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Dashboard() {
  const { c, role, setRole } = useApp();
  const retailer = activeRetailer(c);
  const org = ["Dhaka Bites", retailer.name, studio.name][role];
  const v = c.variants[c.selected],
    last = c.orders.at(-1);
  const tasks = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8],
    [1, 5, 6, 8, 7, 2, 3, 4, 0],
    [3, 7, 4],
  ][role];
  const order = last
    ? last.status +
      " · " +
      last.quantity +
      " boxes · " +
      money(last.quantity * last.price)
    : "Review a pilot order";
  const notes = [
    c.profile.name,
    retailer.name +
      (c.proposed
        ? " · Proposal recorded"
        : " · " + c.brief.quantity + " boxes"),
    c.approved ? "Feasibility confirmed" : "Review three concepts",
    c.licensing[c.selected].status + " · V" + c.versions[c.selected],
    readiness(c).pending.length + " items open",
    "Concept votes and comments",
    order,
    v.title,
    inventory(c).remaining +
      " in stock" +
      (c.orders.length > 1 ? " · " + order : ""),
  ];
  const action =
    role === 2
      ? 3
      : last
        ? c.orders.length > 1 || last.status === "Delivered"
          ? 8
          : 6
        : !c.proposed
          ? 1
          : !c.approved
            ? 2
            : c.preferred === null
              ? 5
              : 6;
  return (
    <main className="workspace">
      <header className="between">
        <Logo />
        <div className="row">
          <RolePicker onChange={setRole} />
          <Language />
          <a className="link" href="#/demo">
            Guided demo
          </a>
        </div>
      </header>
      <div className="desk dashboard stack full">
        <small>Prototype role · {roles[role]}</small>
        <h1>{org}</h1>
        <div className="panel pad pair">
          <img className="photo" src={pic(c.selected)} alt={v.title} />
          <div className="stack">
            <b>Dhaka → Beppu · Fictional pilot</b>
            <h2>{v.title}</h2>
            <p>
              {v.flavor} · {v.pack}
            </p>
            <strong>
              {role === 2
                ? "Artwork review · " + c.licensing[c.selected].status
                : order}
            </strong>
            {role === 0 && (c.feedback || c.seasonal) && (
              <p>
                {retailer.name} · {c.feedback}{" "}
                {c.seasonal && "Seasonal edition requested."}
              </p>
            )}
            <a className="btn" href={"#/workspace/" + (action + 1)}>
              Open {chapters[action].toLowerCase()} <ArrowRight />
            </a>
          </div>
        </div>
        <h2>Collection tools</h2>
        <div className="tools">
          {tasks.map((i) => (
            <a key={i} href={"#/workspace/" + (i + 1)}>
              <strong>
                {chapters[i]} <ArrowRight size={16} />
              </strong>
              <small>{notes[i]}</small>
            </a>
          ))}
        </div>
        {role === 0 && (
          <a className="link" href="#/start">
            My personal product profile <ArrowRight />
          </a>
        )}
      </div>
    </main>
  );
}
