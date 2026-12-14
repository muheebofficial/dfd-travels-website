import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, PageHero, PostCard } from "@/components/ui";
import { blogPosting } from "@/lib/jsonld";
import { getPost, getPosts } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { fmtDate, mdToHtml, readingMinutes } from "@/lib/utils";

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) return {};
  return pageMeta({
    title: p.title,
    description: p.excerpt,
    path: `/blog/${p.slug}`,
    image: p.cover,
    type: "article",
    publishedTime: p.published_at || p.created_at,
    modifiedTime: p.updated_at,
  });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, all] = await Promise.all([getPost(slug), getPosts(4)]);
  if (!p) notFound();
  const more = all.filter((x) => x.id !== p.id).slice(0, 3);

  return (
    <>
      <JsonLd data={blogPosting(p)} />
      <PageHero title={p.title} intro={p.excerpt} crumbs={[{ name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }]}>
        <p className="mt-6 text-sm text-navy-200">
          By {p.author} · <time dateTime={p.published_at || p.created_at}>{fmtDate(p.published_at || p.created_at)}</time> · {readingMinutes(p.content)} min read
        </p>
      </PageHero>
      <article className="container-x mt-14 max-w-3xl">
        <div className="prose-dfd" dangerouslySetInnerHTML={{ __html: mdToHtml(p.content) }} />
        <div className="mt-12 rounded-2xl border border-gold-200 bg-gold-50 p-7">
          <h2 className="text-xl font-semibold">Need help with your trip?</h2>
          <p className="mt-2 text-sm leading-7 text-navy-700">Our team can answer questions about flights, visas and packages.</p>
          <Link href="/contact" className="btn btn-navy mt-4">Talk to an advisor</Link>
        </div>
      </article>
      {more.length > 0 && (
        <section className="container-x mt-20">
          <h2 className="text-2xl font-semibold">Keep reading</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">{more.map((m) => <div key={m.id} className="relative"><PostCard p={m} /></div>)}</div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
