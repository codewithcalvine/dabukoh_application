import "./index.css";
import Hero from "./components/hero.jsx";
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
      </div>
    </div>
  );
}