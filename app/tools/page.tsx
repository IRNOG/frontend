import { Page } from "@/components/common";

export const metadata = { title: "ابزارها" };

export default function Tools() {
  return (
    <Page
      title="ابزارها"
      summary="سه ابزار کاربردی برای بررسی گواهی SSL، مسیریابی BGP و وضعیت دسترسی شبکه معرفی شده‌اند."
    >
      <div className="prose">
        <p>
          این بخش برای آشنایی با ابزارهایی است که در کار روزانهٔ شبکه به کار می‌آیند. هر صفحه کاربرد
          همان ابزار را توضیح می‌دهد و پیوند ورود به سایت اصلی را دارد.
        </p>
        <h2>بررسی گواهی SSL</h2>
        <p>
          برای بررسی اعتبار گواهی SSL، صادرکننده، تاریخ انقضا و وضعیت ابطال گواهی به کار می‌رود.{" "}
          <a className="inline" href="/tools/sslchk">
            معرفی بررسی گواهی SSL
          </a>
        </p>
        <h2>نقشه و نگاه BGP</h2>
        <p>
          ابزاری برای دیدن مسیرهای BGP از دید شبکهٔ جهانی، همتای ایران و نقطهٔ تبادل ترافیک ایران
          است.{" "}
          <a className="inline" href="/tools/bgpmap">
            معرفی نقشه و نگاه BGP
          </a>
        </p>
        <h2>بررسی وضعیت شبکه</h2>
        <p>
          برای اجرای پینگ، بررسی HTTP و DNS، و دیدن مسیر شبکه با Traceroute و MTR از چند نقطهٔ مختلف
          استفاده می‌شود.{" "}
          <a className="inline" href="/tools/netstats">
            معرفی بررسی وضعیت شبکه
          </a>
        </p>
      </div>
    </Page>
  );
}
