import SiteLink from './SiteLink';
import '../styles/segmentedBridges.css';

/** Display a window of the supplied printed photograph; never synthesize clinical content. */
export function SourcePhoto({ source = 'educational-case-source', viewBox, label, className = '' }: { source?: string; viewBox: string; label: string; className?: string }) {
  return <svg className={`sb-source-photo ${className}`} viewBox={viewBox} role="img" aria-label={label} overflow="hidden">
    <title>{label}</title>
    <image href={`/assets/segmented-bridges/${source}.webp`} width="2047" height="2047" />
  </svg>;
}

export default function SegmentedBridgeFeature() {
  return <aside className="sb-feature" aria-labelledby="segmented-feature-title">
    <div className="sb-feature-photo"><SourcePhoto source="natural-gumline-source" viewBox="755 270 525 325" label="Third-party educational photograph showing a tooth-only restoration at the natural gumline" /><span>Educational example · supplied with permission</span></div>
    <div className="sb-feature-copy"><p className="sb-eyebrow">Another design to explore</p><h2 id="segmented-feature-title">Fixed teeth. Your natural gumline.</h2><p>In selected cases, separate implant-supported bridges can replace teeth without a pink gum-colored portion. Explore segmented bridges and the FP1 approach with NorthStar.</p><SiteLink className="sb-text-link" href="/segmented-full-arch-bridges/">Explore segmented full-arch bridges <span aria-hidden="true">→</span></SiteLink></div>
  </aside>;
}
