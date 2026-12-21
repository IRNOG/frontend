import { ArrowLeft, ExternalLink, Images, Send } from "lucide-react";
import { Page } from "@/components/common";
import { fa } from "@/lib/events";
import { albums } from "./data";

export const metadata = { title: "گالری عکس ایرناگ" };
const covers: Record<number, string> = {
  7: "/events/group.jpg",
  5: "/events/fifth.jpg",
  1: "/events/tehran.jpg",
};
const total = albums.reduce((sum, album) => sum + album.photos.length, 0);

export default function PhotosPage() {
  return (
    <Page title="گالری عکس" summary={fa(total) + " عکس از گردهمایی‌های ایرناگ، از تهران تا اصفهان"}>
      <nav className="albumYears" aria-label="پرش به سال همایش">
        {albums.map((a) => (
          <a key={a.id} href={"#album-" + a.slug}>{a.year || "تاریخچه"}</a>
        ))}
      </nav>
      <div className="albumGrid">
        {albums.map((a) => {
          const external = a.id === 6;
          const cover = covers[a.id] ?? a.photos[0]?.src;
          return (
            <article className="albumCard" id={"album-" + a.slug} key={a.id} tabIndex={-1}>
              <a href={external ? "https://t.me/irnog/267" : "/gallery/" + a.slug}>
                <div className="albumCover">
                  {external ? (
                    <div className="albumTelegram">
                      <Send size={40} strokeWidth={1.5} aria-hidden="true" />
                      <span>آلبوم شیراز در تلگرام</span>
                    </div>
                  ) : (
                    <img src={cover} alt="" loading="lazy" />
                  )}
                  <strong>{a.year || "تاریخچه"}</strong>
                </div>
                <div className="albumLabel">
                  <h2>{a.title}</h2>
                  <span>{a.date}</span>
                </div>
              </a>
              <div className="albumMeta">
                {external ? (
                  <span><ExternalLink size={16} /> مشاهده در تلگرام</span>
                ) : (
                  <span><Images size={16} /> {fa(a.photos.length)} عکس</span>
                )}
                {a.id > 0 && (
                  <a href={"/irnog/" + a.id} aria-label={"صفحهٔ همایش " + a.title}>
                    صفحهٔ همایش <ArrowLeft size={16} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </Page>
  );
}
