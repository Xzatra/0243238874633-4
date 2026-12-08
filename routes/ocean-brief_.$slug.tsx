import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock3 } from "lucide-react";
import { ArticleBody, EditorialCta, editorialWrap } from "@/components/OceanBriefEditorial";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { OceanBriefSignup } from "@/components/OceanBriefSignup";
import { ArticleShare } from "@/components/ArticleShare";
import { Button } from "@/components/ui/button";
import { oceanStories } from "@/lib/ocean-brief";

export const Route = createFileRoute("/ocean-brief_/$slug")({
  loader: ({ params }) => {
    const story = oceanStories.find(item => item.slug === params.slug);
    if (!story) throw notFound();
    return story;
  },
  head: ({ loaderData: story }) => ({ meta: [
    { title: story ? `${story.title} · The Ocean Brief™` : "Article unavailable · The Ocean Brief™" },
    { name: "description", content: story?.deck ?? "Explore marine industry insight from Global Ocean Intelligence." },
    { property: "og:title", content: story?.title ?? "Article unavailable · The Ocean Brief™" },
    { property: "og:description", content: story?.deck ?? "The Ocean Brief by Global Ocean Intelligence." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(!story || story.placeholder ? [{ name: "robots", content: "noindex" }] : []),
    ...(story?.image.startsWith("https://") ? [{ property: "og:image", content: story.image }, { name: "twitter:image", content: story.image }] : []),
  ] }),
  component: OceanArticlePage,
});

function OceanArticlePage() {
  const story = Route.useLoaderData();
  return <main className="min-h-screen bg-surface-white text-ink"><SiteHeader />
    <article>
      <header className={`${editorialWrap} pt-8 pb-10 md:pt-12 md:pb-14`}>
        <Button asChild variant="link" className="h-auto px-0 text-sm text-muted-foreground hover:text-accent"><Link to="/ocean-brief"><ArrowLeft />The Ocean Brief™</Link></Button>
        <div className="mt-9 border-t-2 border-ink pt-7 md:mt-12"><p className="text-xs font-semibold uppercase tracking-normal text-brand-red">{story.category}{story.placeholder ? " · Placeholder article" : ""}</p>
          <h1 className="mt-5 max-w-5xl text-4xl leading-[1.08] tracking-normal md:text-6xl">{story.title}</h1>
          <p className="mt-7 max-w-4xl text-lg leading-relaxed text-muted-foreground md:text-xl">{story.deck}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold uppercase tracking-normal text-muted-foreground"><span className="inline-flex items-center gap-2"><Clock3 className="size-4" />{story.readTime}</span><span>Global Ocean Intelligence™</span></div>
        </div>
      </header>
      <div className={editorialWrap}><img src={story.image} alt={story.alt} width={1365} height={768} className="aspect-video w-full object-contain bg-muted" /></div>
      <ArticleBody story={story} />
      <div className={editorialWrap}><ArticleShare slug={story.slug} title={story.title} /></div>
    </article>
    <div className={editorialWrap}><OceanBriefSignup source={`/ocean-brief/${story.slug}`} /></div>
    <EditorialCta story={story} />
    <SiteFooter />
  </main>;
}