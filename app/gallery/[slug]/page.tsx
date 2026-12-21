import { notFound } from "next/navigation";
import { Page } from "@/components/common";
import { fa } from "@/lib/events";
import { AlbumPhotos } from "../albums";
import { albums } from "../data";

const local = albums.filter((a) => a.photos.length);
export const generateStaticParams = () => local.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };

async function getAlbum({ params }: Props) {
  const { slug } = await params;
  return local.find((album) => album.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return { title: "گالری عکس | " + (await getAlbum(props)).title };
}

export default async function AlbumPage(props: Props) {
  const album = await getAlbum(props);
  return (
    <Page title={album.title} parent={["گالری عکس", "/gallery"]}>
      <div className="albumDetails">
        <span>{album.date} · {fa(album.photos.length)} عکس</span>
        {album.id > 0 && <a className="inline" href={"/irnog/" + album.id}>صفحهٔ همایش</a>}
      </div>
      <AlbumPhotos album={album} />
    </Page>
  );
}
