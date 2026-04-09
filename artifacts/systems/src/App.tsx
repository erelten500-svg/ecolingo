/* App root — routing and global progress state */
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { loadProgress, UserProgress } from "./data/progress";
import { Home } from "./pages/Home";
import { Course } from "./pages/Course";
import { Lesson } from "./pages/Lesson";
import { Completion } from "./pages/Completion";

const queryClient = new QueryClient();

/* Route wrappers need their own component to use useParams */
function CourseRoute({ progress }: { progress: UserProgress }) {
  return <Course progress={progress} />;
}

function LessonRoute({
  progress,
  onProgress,
  lessonId,
}: {
  progress: UserProgress;
  onProgress: (p: UserProgress) => void;
  lessonId: string;
}) {
  return (
    <Lesson lessonId={lessonId} progress={progress} onProgress={onProgress} />
  );
}

function CompletionRoute({
  progress,
  lessonId,
}: {
  progress: UserProgress;
  lessonId: string;
}) {
  return <Completion lessonId={lessonId} progress={progress} />;
}

function AppRoutes() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  function handleProgress(updated: UserProgress) {
    setProgress(updated);
  }

  return (
    /* Max 480px — mobile-first layout centered on desktop */
    <div className="min-h-screen bg-background">
      <div className="max-w-[480px] mx-auto min-h-screen relative bg-background shadow-2xl">
        <Switch>
          <Route path="/">
            <Home progress={progress} />
          </Route>
          <Route path="/course/:courseId">
            {() => <CourseRoute progress={progress} />}
          </Route>
          <Route path="/lesson/:lessonId">
            {(params) => (
              <LessonRoute
                lessonId={params.lessonId}
                progress={progress}
                onProgress={handleProgress}
              />
            )}
          </Route>
          <Route path="/completion/:lessonId">
            {(params) => (
              <CompletionRoute
                lessonId={params.lessonId}
                progress={progress}
              />
            )}
          </Route>
          <Route>
            <div className="min-h-screen flex items-center justify-center">
              <p className="text-muted-foreground">Page not found.</p>
            </div>
          </Route>
        </Switch>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <AppRoutes />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
