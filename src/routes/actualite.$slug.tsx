import { createFileRoute, notFound } from "@tanstack/react-router";
import { pageMeta, jsonLd, articleLd, breadcrumbLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FinalCTA } from "@/components/site/sections";
import { postBySlug, type BlogPost } from "@/data/blog";

const formatDate = (value: string) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("fr-MA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const Route = createFileRoute("/actualite/$slug")({
  loader: ({ params }) => {
    const post = postBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Article introuvable" }, { name: "robots", content: "noindex" }] };
    }
    const p = loaderData.post;
    return {
      ...pageMeta({
        title: `${p.title} | SOS Antinuisibles`,
        description: p.excerpt,
        path: `/actualite/${params.slug}`,
        type: "article",
      }),
      scripts: [
        jsonLd(
          articleLd({
            headline: p.title,
            description: p.excerpt,
            url: `/actualite/${params.slug}`,
            datePublished: p.date,
          }),
        ),
        jsonLd(
          breadcrumbLd([
            { name: "Accueil", item: "/" },
            { name: "Actualité", item: "/actualite" },
            { name: p.title, item: `/actualite/${params.slug}` },
          ]),
        ),
      ],
    };
  },
  component: Page,
});

function Page() {
  const p = Route.useLoaderData().post as BlogPost;
  return (
    <>
      <Breadcrumbs items={[{ label: "Actualité", to: "/actualite" }, { label: p.title }]} />
      <article className="container-page section max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-local">{p.category}</p>
        <h1 className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">{p.title}</h1>
        <p className="mt-2 text-xs text-muted-foreground">{formatDate(p.date)}</p>
        <p className="mt-3 text-sm text-muted-foreground">{p.excerpt}</p>
        <div className="mt-8 space-y-8">
          {p.sections.map((s) => (
            <section key={s.h2}>
              <h2 className="text-xl font-bold text-navy">{s.h2}</h2>
              {s.paragraphs.map((t) => (
                <p key={t} className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {t}
                </p>
              ))}
              {s.list && (
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {s.list.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>
      <FinalCTA />
    </>
  );
}
