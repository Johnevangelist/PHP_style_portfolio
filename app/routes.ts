import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("about", "routes/about.tsx"),
  route("research", "routes/research.tsx"),
  route("publications", "routes/publications.tsx"),
  route("contact", "routes/contact.tsx"),
] satisfies RouteConfig;
