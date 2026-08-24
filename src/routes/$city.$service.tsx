import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isCitySlug } from "@/data/cities";
import { isPublishedCityService, localizedServiceParam } from "@/lib/city-urls";

export const Route = createFileRoute("/$city/$service")({
  beforeLoad: ({ params }) => {
    if (!isCitySlug(params.city) || !isPublishedCityService(params.city, params.service)) {
      throw notFound();
    }
    throw redirect({
      to: "/$city",
      params: { city: localizedServiceParam(params.service, params.city) },
    });
  },
  component: () => null,
});
