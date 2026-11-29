/**
 * A pinned, scroll-scrubbed title sequence for the motto. MotionRoot drives it; without motion
 * (no JS, reduced motion) the lines simply sit stacked and readable.
 */
export function Manifesto() {
  return (
    <section aria-labelledby="manifesto-title" className="manifesto" data-manifesto>
      <h2 id="manifesto-title" className="sr-only">
        My approach: Think beyond the limitations. Build the system. Make it work.
      </h2>
      <div className="manifesto-stage" aria-hidden="true">
        <div className="m-grid" />
        <p className="m-kicker font-mono">my approach, in three sentences</p>
        <div className="m-line m-a" data-m="a">
          <span data-split-chars>Think beyond</span>
          <span data-split-chars className="m-outline">the limitations.</span>
        </div>
        <div className="m-line m-b" data-m="b">
          <span data-split-chars>Build the</span>
          <span data-split-chars className="text-accent">system.</span>
        </div>
        <div className="m-fill" data-m="fill" />
        <div className="m-line m-c" data-m="c">
          <span data-split-chars>Make it</span>
          <span data-split-chars>work.</span>
        </div>
      </div>
    </section>
  );
}
