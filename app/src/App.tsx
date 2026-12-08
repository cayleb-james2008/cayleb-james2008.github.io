import { ThemeProvider } from "@/chrome/theme";
import { Layout } from "@/chrome/Layout";
import { Apps } from "@/pages/Apps";
import { Home } from "@/pages/Home";
import { ProjectPage } from "@/pages/Project";
import { Resume } from "@/pages/Resume";
import { Work } from "@/pages/Work";

// One bundle for every page: each HTML file names its page in data-page on #root, and this picks the screen.
function Page() {
  const root = document.getElementById("root");
  const page = root?.dataset.page ?? "home";
  if (page === "work") return <Work />;
  if (page === "apps") return <Apps />;
  if (page === "resume") return <Resume />;
  if (page === "project") return <ProjectPage slug={root?.dataset.slug ?? ""} />;
  return <Home />;
}

export default function App() {
  return (
    <ThemeProvider>
      <Layout>
        <Page />
      </Layout>
    </ThemeProvider>
  );
}
