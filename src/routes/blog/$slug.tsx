import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogArticle } from "@/components/site/BlogArticle";
import { blogPosts } from "@/components/site/blog-data";
import { pageHead, breadcrumbLd, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = blogPosts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
  },
  head: ({ params }) => {
    const post = blogPosts.find((p) => p.slug === params.slug);
    return {
      ...pageHead({
        title: post ? `${post.title} | Najah Web` : "Article | Najah Web",
        description: post?.description ?? "Article du blog Najah Web.",
        path: `/blog/${params.slug}`,
      }),
      scripts: post
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                headline: post.title,
                description: post.description,
                datePublished: post.date,
                dateModified: post.date,
                inLanguage: "fr",
                author: { "@type": "Organization", name: "Najah Web" },
                publisher: { "@type": "Organization", name: "Najah Web" },
                mainEntityOfPage: `${SITE_URL}/blog/${params.slug}`,
              }),
            },
            ...(post.faqs
              ? [
                  {
                    type: "application/ld+json",
                    children: JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "FAQPage",
                      mainEntity: post.faqs.map((f) => ({
                        "@type": "Question",
                        name: f.q,
                        acceptedAnswer: { "@type": "Answer", text: f.a },
                      })),
                    }),
                  },
                ]
              : []),
            {
              type: "application/ld+json",
              children: JSON.stringify(
                breadcrumbLd([
                  { name: "Accueil", path: "/" },
                  { name: "Blog", path: "/blog" },
                  { name: post.title, path: `/blog/${params.slug}` },
                ]),
              ),
            },
          ]
        : [],
    };
  },
  component: BlogPage,
});

function BlogPage() {
  const { slug } = Route.useParams();
  return <BlogArticle slug={slug} />;
}
