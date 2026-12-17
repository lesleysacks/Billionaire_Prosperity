import { SAMPLE_MODE } from "../data/sample.js";

/** Small label that marks placeholder content. Hidden once SAMPLE_MODE is off. */
export default function SampleNote({ children, dark = false }) {
  if (!SAMPLE_MODE) return null;
  return (
    <p className={`sample-note${dark ? " sample-note--dark" : ""}`}>
      <span className="sample-note__tag">Sample</span> {children}
    </p>
  );
}
