import { JsonLd } from "@/components/JsonLd";
import { CtaBand, PageHero, PostCard } from "@/components/ui";
import { blogIndex, webPage } from "@/lib/jsonld";
import { getPosts, searchPosts } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Travel Blog: Umrah, Visa & Flight Guides",
  description: "Practical travel advice from DFD Travels & Tours: Umrah preparation, visa application tips, cheaper flights and destination guides for Nigerian travellers.",
  path: "/blog",
});

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const term = (q || "").trim().slice(0, 80);
  const posts = term ? await searchPosts(term) : await getPosts();
  return (
    <>
      <JsonLd data={[webPage("CollectionPage", "Travel blog", "/blog", "Travel guides and advice"), blogIndex(posts)]} />
      <PageHero eyebrow="Travel blog" title="Guides and advice before you go" intro="Straightforward tips on Umrah, visas, flights and destinations from our team." crumbs={[{ name: "Blog", path: "/blog" }]} />
      <section className="container-x mt-12">
        <form action="/blog" role="search" className="mx-auto flex max-w-xl gap-3">
          <label htmlFor="q" className="sr-only">Search articles</label>
          <input id="q" name="q" defaultValue={term} placeholder="Search articles…" className="input" />
          <button className="btn btn-navy" type="submit">Search</button>
        </form>
        {posts.length === 0 ? (
          <p className="mt-16 text-center text-navy-600">{term ? `No articles match “${term}”.` : "New articles are on their way."}</p>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => <div key={p.id} className="relative"><PostCard p={p} /></div>)}
          </div>
        )}
      </section>
      <CtaBand />
    </>
  );
}
