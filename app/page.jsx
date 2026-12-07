import Navigation from "../components/navigation";
import LoadingScreen from "../components/loading-screen";
import {
  Hero,
  About,
  Experience,
  Work,
  Leadership,
  Capabilities,
  Contact,
} from "../components/portfolio";
import portfolio from "../data/portfolio.json";

export default function Home() {
  return (
    <div id="top">
      <LoadingScreen />
      <noscript>
        <style>{".loading-screen { display: none }"}</style>
      </noscript>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navigation name={portfolio.profile.name} />
      <main id="main" className="wrap">
        <Hero />
        <About />
        <Experience />
        <Work />
        <Leadership />
        <Capabilities />
        <Contact />
      </main>
      <footer className="wrap footer meta">
        <span>
          © {new Date().getFullYear()} {portfolio.profile.name}
        </span>
        <a href="#top">Back to top</a>
      </footer>
    </div>
  );
}
