import { route, index, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("blogs", "routes/blogs.tsx"),
  route("blogs/:slug", "routes/blog.tsx"),
  route("project", "routes/project.tsx"),
] satisfies RouteConfig;
