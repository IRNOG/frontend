import { ArrowLeft, ArrowUpLeft, CalendarDays, MapPin } from "lucide-react";
import { members, persianDate, social, type Post } from "@/lib/content";
import { events, fa, yearOf, type EventInfo } from "@/lib/events";
export function Page({
  title,
  parent,
  summary,
  children,
}: {
  title: string;
  parent?: [string, string];
  summary?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="wrap inner">
      <nav className="trail" aria-label="مسیر صفحه">
        <a href="/">خانه</a>
        {parent && (
          <>
            <span>/</span>
            <a href={parent[1]}>{parent[0]}</a>
          </>
        )}
        <span>/</span>
        {title}
      </nav>
      <h1>{title}</h1>
      {summary && <p className="intro">{summary}</p>}
      {children}
    </div>
  );
}

export function SectionTitle({ title, link, label }: { title: string; link: string; label: string }) {
  return (
    <div className="sectionTitle">
      <h2>{title}</h2>
      <a className="textlink" href={link}>
        {label}
        <ArrowLeft size={18} />
      </a>
    </div>
  );
}

export function EventRow({ event: e }: { event: EventInfo }) {
  return (
    <a className="eventRow" href={"/irnog/" + e.id}>
      <strong>ایرناگ {fa(e.id)}</strong>
      <span>
        <MapPin />
        {e.city}
      </span>
      <span>
        <CalendarDays />
        {e.date}
      </span>
      <span className="details">
        برنامه و جزئیات <ArrowLeft />
      </span>
    </a>
  );
}

export function NewsCard({ post }: { post: Post }) {
  return (
    <article className="newsCard">
      <a href={"/news/" + post.id}>
        <div className="meta">
          <span>
            {post.category}
            {post.report && " · " + post.report.publisher}
          </span>
          <time dateTime={post.date}>{persianDate(post.date)}</time>
        </div>
        <h3>{post.title}</h3>
        <p>{post.intro}</p>
        <span className="textlink">
          ادامهٔ خبر <ArrowLeft size={17} />
        </span>
      </a>
    </article>
  );
}

export function Committees({ home = false }: { home?: boolean }) {
  return committees.map(({ id, title, members }) => (
    <section className="committeeGroup" key={id} id={id} aria-labelledby={id + "-title"}>
      <div className="sectionTitle">
        <h2 id={id + "-title"}>{title}</h2>
        {home && (
          <a className="textlink" href={"/committee#" + id}>
            اعضای کمیته <ArrowLeft size={18} />
          </a>
        )}
      </div>
      <Committee members={members} />
    </section>
  ));
}

function Committee({ members }: { members: string[][] }) {
  return (
    <ul className="team">
      {members.map(([name, image, profile]) => {
        const person = (
          <>
            <span className="portrait">
              <img loading="lazy" width="64" height="64" src={"/pics/" + image} alt="" />
            </span>
            <span>{name}</span>
          </>
        );
        return (
          <li key={name}>
            {profile ? (
              <a aria-label={"لینکدین " + name} href={"https://www.linkedin.com/in/" + profile + "/"}>
                {person}
                <ArrowUpLeft size={15} />
              </a>
            ) : (
              <div>{person}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

// Local SVGs from Simple Icons 11.15.0 (CC0).
export function SocialLinks() {
  return (
    <div className="social">
      {social.map(([name, url, icon]) => (
        <a key={url} href={url} aria-label={name} title={name}>
          <img src={"/logo/" + icon + ".svg"} width="22" height="22" alt="" />
        </a>
      ))}
    </div>
  );
}

// Timeline of past editions, oldest first. Consecutive editions in the same city
// share one label. The last node is an empty placeholder for the next edition.
export function EditionsTimeline() {
  const list = [...events].reverse();
  const total = list.length + 1;
  const groups: { city: string; start: number; count: number }[] = [];
  list.forEach((e, i) => {
    const last = groups.at(-1);
    if (last?.city === e.city) last.count++;
    else groups.push({ city: e.city, start: i + 1, count: 1 });
  });
  // Node centres in the SVG's own coordinates (the page is RTL, so column 1 is on the right).
  const width = total * 100;
  const x = (n: number) => width - 100 * (n - 0.5);
  const arcs = Array.from({ length: total - 1 }, (_, i) => i + 1);
  const css = (vars: Record<string, string | number>) => vars as React.CSSProperties;
  return (
    <nav className="timeline" aria-label="خط زمانی همایش‌ها" style={css({ "--total": total })}>
      <svg className="tlArc" viewBox={`0 0 ${width} 40`} preserveAspectRatio="none" aria-hidden="true">
        {arcs.slice(0, -1).map((n) => (
          <path key={"far" + n} className="far" d={`M${x(n)} 34Q${(x(n) + x(n + 2)) / 2} -22 ${x(n + 2)} 34`} />
        ))}
        {arcs.map((n) => (
          <path key={"near" + n} className="near" d={`M${x(n)} 34Q${(x(n) + x(n + 1)) / 2} 6 ${x(n + 1)} 34`} />
        ))}
      </svg>
      <div className="tlLine" aria-hidden="true">
        <i />
      </div>
      <ol className="tlGrid">
        {list.map((e, i) => (
          <li
            key={e.id}
            className={"tlNode" + (i === list.length - 1 ? " latest" : "")}
            style={css({ "--c": i + 1 })}
          >
            <a href={"/irnog/" + e.id} aria-label={`ایرناگ ${fa(e.id)}، ${e.city}، ${yearOf(e)}`}>
              <span className="tlDot">{fa(e.id)}</span>
              <span className="tlYear">{fa(yearOf(e))}</span>
            </a>
          </li>
        ))}
        <li className="tlNode next" aria-hidden="true" style={css({ "--c": total })}>
          <span>
            <span className="tlDot" />
          </span>
        </li>
        {groups.map((g) => (
          <li key={g.start} className="tlCity" aria-hidden="true" style={css({ "--s": g.start, "--n": g.count })}>
            <MapPin size={15} />
            {g.city}
          </li>
        ))}
      </ol>
    </nav>
  );
}
