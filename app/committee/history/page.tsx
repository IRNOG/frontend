import { Page } from "@/components/common";
import { fa } from "@/lib/events";

const title = "تاریخچهٔ کمیتهٔ برنامه‌ریزی";
export const metadata = { title };

// Keep these lists independent of the current roster. Dates identify site revisions.
const records = [
  {
    date: "2026-12-21",
    label: "۳۰ آذر ۱۴۰۵",
    source: "ffe3e0118071f328f300d75e92a2485110e6995a/lib/content.ts",
    names: [
      "میلاد افشاری", "وحید شهبازیان", "شهاب وهاب‌زاده", "سعید سوزنگر",
      "احسان قاضی‌زاده", "سید پوریا موسوی‌زاده تهرانی", "مرتضی سلطانی",
      "بهنام یزدانی", "مریم آل‌طاها", "محمد مظفری", "آیسان نظرمحمدی",
    ],
  },
  {
    date: "2025-03-10",
    label: "۲۰ اسفند ۱۴۰۳",
    source: "ecdb56f09a8d55fe6bd49441e68f6e5a07be3993/components/ProgramCommittee/ProgramCommiteeMembers.tsx",
    names: [
      "میلاد افشاری", "سید پوریا موسوی‌زاده تهرانی", "ابراهیم کشیزاده", "محمد مظفری",
      "احسان قاضی‌زاده", "سعید سوزنگر", "وحید شهبازیان", "مرتضی سلطانی",
      "مریم آل‌طاها", "بهنام یزدانی", "شهاب وهاب‌زاده",
    ],
  },
];

export default function CommitteeHistory() {
  return (
    <Page
      title={title}
      parent={["دربارهٔ ایرناگ", "/about"]}
      summary="این فهرست‌ها از نسخه‌های پیشین وب‌سایت ایرناگ برگرفته شده‌اند. تاریخ هر فهرست، زمان ثبت آن نسخه است و آغاز یا پایان دورهٔ عضویت را نشان نمی‌دهد."
    >
      <a className="inline" href="/committee#program">اعضای کنونی کمیتهٔ برنامه‌ریزی</a>
      <div className="committeeHistory">
        {records.map(({ date, label, names, source }) => (
          <section key={date}>
            <h2><time dateTime={date}>{label}</time></h2>
            <span>{fa(names.length)} عضو</span>
            <ul>{names.map((name) => <li key={name}>{name}</li>)}</ul>
            <a className="inline" href={"https://github.com/IRNOG/frontend/blob/" + source}>
              مشاهدهٔ فهرست در گیت‌هاب
            </a>
          </section>
        ))}
      </div>
    </Page>
  );
}
