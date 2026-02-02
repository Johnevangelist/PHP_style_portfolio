import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("about", "routes/about.tsx"),
  route("publications", "routes/publications.tsx"),
  route("patents", "routes/patents.tsx"),
  route("awards", "routes/awards.tsx"),
  route("research", "routes/research.tsx"),
  route("contact", "routes/contact.tsx"),
] satisfies RouteConfig;
