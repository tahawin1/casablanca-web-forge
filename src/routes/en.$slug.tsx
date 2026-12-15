import { createFileRoute, notFound } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/site/ServiceLanding";
import { findLanding } from "@/components/site/landing-pages";
import { landingHead } from "@/lib/landing-seo";

export const Route = createFileRoute("/en/$slug")({
  loader: ({ params }) => {
    const page = findLanding("en", params.slug);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => (loaderData ? landingHead(loaderData) : {}),
  component: Page,
});

function Page() {
  return <ServiceLanding service={Route.useLoaderData()} />;
}
