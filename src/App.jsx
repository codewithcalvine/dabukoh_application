import "./index.css";
import Hero from "./components/hero.jsx";
import Overview from "./components/overview.jsx";
import Services from "./components/Services.jsx";
import useScrollSmoother from "./hooks/useScrollSmoother.jsx";

export default function App() {
  const isSmootherReady = useScrollSmoother({
    smooth: 1.2,
    effects: true,
    smoothTouch: 0.1,
  });

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <Hero isSmootherReady={isSmootherReady} />
        <Overview isSmootherReady={isSmootherReady}/>
        <Services isSmootherReady={isSmootherReady}/>
      </div>
    </div>
  );
}