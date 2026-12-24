import { Committees, Page } from "@/components/common";
export const metadata = { title: "کمیته‌های ایرناگ" };
export default function People() {
  return (
    <Page title="کمیته‌های ایرناگ">
      <Committees />
      <div className="actions">
        <a className="inline" href="/committee/history">
          تاریخچهٔ کمیتهٔ برنامه‌ریزی
        </a>
        <a className="inline" href="/rules">
          انتخاب اعضا و نحوهٔ تصمیم‌گیری
        </a>
        <a className="inline" href="/contact">
          ارتباط با دبیرخانه
        </a>
      </div>
    </Page>
  );
}
