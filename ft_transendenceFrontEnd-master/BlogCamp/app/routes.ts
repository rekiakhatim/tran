import { type RouteConfig, index, route } from "@react-router/dev/routes";



export default [
    index("routes/landingPage.tsx"),

    route("authenticate", "routes/AuthPage.tsx"),



] satisfies RouteConfig;
