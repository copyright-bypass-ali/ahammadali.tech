import { LogoMark } from "./Logo";

/**
 * First-visit title card: the aLi mark appears, its red dot flies in, lands on the i, then zooms
 * until it fills the screen and dissolves into the page. Pure CSS, about 2 seconds, once per
 * browser session (the boot script adds .seen-intro), and skipped with reduced motion or no JS.
 */
export function IntroCard() {
  return (
    <div className="intro-card" aria-hidden="true">
      <div className="intro-stage">
        <LogoMark className="intro-mark" title="" />
        <span className="intro-flash" />
      </div>
    </div>
  );
}
