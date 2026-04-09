/* Simple navigation context — wraps wouter for app-internal navigation */
import { useLocation } from "wouter";

export type Route =
  | { screen: "home" }
  | { screen: "course"; courseId: string }
  | { screen: "lesson"; lessonId: string }
  | { screen: "completion"; lessonId: string };

export function encodeRoute(route: Route): string {
  if (route.screen === "home") return "/";
  if (route.screen === "course") return `/course/${route.courseId}`;
  if (route.screen === "lesson") return `/lesson/${route.lessonId}`;
  if (route.screen === "completion") return `/completion/${route.lessonId}`;
  return "/";
}

export function useNavigate() {
  const [, setLocation] = useLocation();

  return function navigate(
    screen: Route["screen"],
    id?: string
  ) {
    if (screen === "home") setLocation("/");
    else if (screen === "course" && id) setLocation(`/course/${id}`);
    else if (screen === "lesson" && id) setLocation(`/lesson/${id}`);
    else if (screen === "completion" && id) setLocation(`/completion/${id}`);
  };
}
