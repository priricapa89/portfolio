import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("about", "routes/about.tsx"),
  route("AIinfra", "routes/aiinfra.tsx"),
  route("engagements/:slug", "routes/engagements.tsx"),
  route("gallery", "routes/gallery.tsx"),
  route("claude-community-boston", "routes/claude-community-boston.tsx"),
  route("nembc", "routes/nembc.tsx"),
  route("privacy", "routes/privacy.tsx"),
  route("terms", "routes/terms.tsx"),
  route("cookies", "routes/cookies.tsx"),
  route("refunds", "routes/refunds.tsx"),
  route("image-copyright", "routes/image-copyright.tsx"),
  // Pricapa Capital (linked in the top menu; still marked noindex).
  route("capital", "routes/capital/layout.tsx", [
    index("routes/capital/home.tsx"),
    route("research", "routes/capital/research.tsx"),
    route("research/:id", "routes/capital/thesis.tsx"),
    route("series/:id", "routes/capital/series.tsx"),
    route("about", "routes/capital/about.tsx"),
    route(":section", "routes/capital/section.tsx"),
  ]),
  route("api/contact", "routes/api.contact.ts"),
  route("api/community", "routes/api.community.ts"),
] satisfies RouteConfig;
