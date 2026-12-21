"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { fa } from "@/lib/events";

import type { albums } from "./data";

type Album = (typeof albums)[number];
export function AlbumPhotos({ album }: { album: Album }) {
  const [index, select] = useState<number | null>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const touch = useRef<number | null>(null);
  const photo = index === null ? null : album.photos[index];
  const move = (step: number) =>
    select((i) => i === null ? null : (i + step + album.photos.length) % album.photos.length);

  return (
    <>
      <div className="photoWall">
        {album.photos.map((p, i) => (
          <a
            key={p.src}
            href={p.src}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !modal.current?.showModal)
                return;
              e.preventDefault();
              select(i);
              modal.current.showModal();
            }}
          >
            <img
              src={p.preview || p.src}
              width={300}
              height={200}
              loading="lazy"
              decoding="async"
              alt={p.caption + "، عکس " + fa(i + 1)}
            />
          </a>
        ))}
      </div>
      <dialog
        className="photoViewer"
        ref={modal}
        aria-label="نمایش عکس"
        onClose={() => select(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(1);
          if (e.key === "ArrowRight") move(-1);
        }}
      >
        <button className="photoClose" aria-label="بستن عکس" onClick={() => modal.current?.close()}>
          <X />
        </button>
        {index !== null && photo && (
          <>
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.caption}
              onTouchStart={(e) => {
                touch.current = e.touches.length === 1 ? e.touches[0].clientX : null;
              }}
              onTouchEnd={(e) => {
                if (touch.current === null) return;
                const d = e.changedTouches[0].clientX - touch.current;
                touch.current = null;
                if (Math.abs(d) > 55) move(Math.sign(d));
              }}
            />
            <div className="photoBar">
              <div aria-live="polite">
                <strong>{photo.caption}</strong>
                <small>
                  {album.title} · {fa(index + 1)} از {fa(album.photos.length)} ·{" "}
                  {photo.credit ? <a href={photo.credit[1]}>{photo.credit[0]}</a> : "بایگانی ایرناگ"}
                </small>
              </div>
              {album.photos.length > 1 && (
                <div className="photoArrows">
                  <button aria-label="عکس قبلی" onClick={() => move(-1)}>
                    <ArrowRight />
                  </button>
                  <button aria-label="عکس بعدی" onClick={() => move(1)}>
                    <ArrowLeft />
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
