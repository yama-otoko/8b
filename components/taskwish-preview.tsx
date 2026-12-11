// Static rendering of TaskWish Cloud's landing heroActor and DrawActor layout.
// Source: taskwish-cloud/src/screens/landing/landing.tsx and draw-resource/.
export function TaskwishPreview() {
  return (
    <figure className="taskwish-visual taskwish-workflow-preview">
      <div className="taskwish-canvas-label">Your company, on one canvas</div>
      <svg className="taskwish-source-workflow" viewBox="0 0 556 200" role="img" aria-labelledby="taskwish-workflow-title taskwish-workflow-description">
        <title id="taskwish-workflow-title">TaskWish support agent workflow</title>
        <desc id="taskwish-workflow-description">Support agent. On Gmail new email, generate text to triage the request. Static preview of the TaskWish landing workflow.</desc>
        <g fill="#f4f6f2" fontFamily="Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" textAnchor="middle">
          <rect x="20" y="25" width="100" height="100" rx="24" fill="#22272b" stroke="#59636c" strokeWidth="1.8" />
          <image href="/taskwish/support-agent.svg" x="36" y="41" width="68" height="68" />
          <text x="70" y="153" fontSize="16" fontWeight="600">Support agent</text>
          <text x="188" y="75" dominantBaseline="central" fontSize="18">On</text>
          <rect x="261" y="40" width="70" height="70" rx="16" fill="#22272b" stroke="#ffffff99" />
          <image href="/taskwish/gmail.svg" x="277" y="56" width="38" height="38" />
          <text x="296" y="138" fontSize="16" fontWeight="600">New email</text>
          <path d="M363 75.5h19m-7-8.5 7.5 8.5-7.5 8.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="421" y="40" width="70" height="70" rx="16" fill="#22272b" stroke="#ffffff99" />
          <image href="/taskwish/generate-text.svg" x="421" y="40" width="70" height="70" />
          <text x="456" y="138" fontSize="16" fontWeight="600">Generate text</text>
          <text x="456" y="161" fontSize="14" fill="#a4abb0">Triage request</text>
          <path d="M536 66v19m-9.5-9.5h19" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
      <figcaption className="taskwish-canvas-footer"><span>Build visually</span><span>Run anywhere</span></figcaption>
    </figure>
  );
}
