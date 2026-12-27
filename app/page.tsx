import Script from "next/script";

const SIGNIN = `${process.env.NEXT_PUBLIC_APP_URL || "https://platform.arqflo.ai"}/signin`;

/* The landing page, from the design prototype. A server component on purpose: public/landing.js drives these
   elements directly (by id and class), so React must not re-render them. */
export default function LandingPage() {
  return (
    <>
<header className="top">
<a className="logo" href="#" aria-label="ArqFlo home">
<Logo />
</a>
<nav aria-label="Main">
<a href="#coverage">Coverage</a>
<a href="#report">Report</a>
</nav>
<a className="btn m si" href={SIGNIN}>Sign in</a>
<button className="btn p m" data-ask>Request a preview</button>
<button className="burger" aria-label="Menu" aria-expanded="false">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
<path d="M4 8h16M4 16h16"/>
</svg>
</button>
<div className="menu">
<a href="#coverage">Coverage</a>
<a href="#report">Report</a>
<a href={SIGNIN}>Sign in</a>
</div>
</header>
<main>
<div className="story">
<div className="stage">
<canvas id="gl" role="img" aria-label="A model city with one empty lot. As you scroll, pages of code and loose building parts gather over the lot, become the shape the rules allow, fill with homes, and open up to show structure, pipes and parking.">
</canvas>
<div className="line">
<h1>What can you build here?</h1>
<p>Feasibility for architects, from an empty lot to a full report.</p>
</div>
<div className="line">
<h2>The answer is scattered.</h2>
<p>Zoning, structure, MEP and parking, each in its own place.</p>
</div>
<div className="line">
<h2>Arq finds its shape.</h2>
<p>Arq reads the code and draws what it allows.</p>
</div>
<div className="line">
<h2>Then fills it with homes.</h2>
</div>
<div className="line">
<h2>And makes it all work.</h2>
<p>Structure, MEP and parking, together from day one.</p>
</div>
<div className="line">
<h2>Push it. The rules push back.</h2>
</div>
<div className="line">
<h2>Every part knows its source.</h2>
</div>
<div className="line">
<h2>Which lot is yours?</h2>
<button className="btn p" data-ask>Request a preview</button>
</div>
<button className="grip" role="slider" aria-label="Building height" aria-orientation="vertical" aria-valuemin={3} aria-valuemax={27} aria-valuenow={27}>
<svg width="16" height="24" viewBox="0 0 16 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
<path d="M3 8l5-5 5 5M3 16l5 5 5-5"/>
</svg>
<b>
</b>
<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true">
<path d="M2.5 8L9 2.5 15.5 8v7.5h-13z"/>
</svg>
</button>
<div className="pins">
</div>
<nav className="rail" aria-label="Story">
<button aria-label="Empty lot">
</button>
<button aria-label="Scattered code">
</button>
<button aria-label="Allowed shape">
</button>
<button aria-label="Homes">
</button>
<button aria-label="Structure, MEP and parking">
</button>
<button aria-label="Push the height">
</button>
<button aria-label="Sources">
</button>
<button aria-label="City">
</button>
</nav>
<div className="dusk">
</div>
<div className="hint" aria-hidden="true">
</div>
</div>
</div>
<div className="after" data-theme="dark">
<section id="coverage">
<div className="wrap duo">
<div>
<h2>It starts in Miami.</h2>
<p className="p">Every city writes its own rules. ArqFlo is built to learn them, one city at a time.</p>
  <div className="pick" id="cities" role="tablist" aria-label="Cities" aria-orientation="vertical">
<button role="tab">
<b>Miami</b>
<span>Miami 21. First, in January 2027.</span>
</button>
<button role="tab">
<b>New York</b>
<span>NYC Zoning Resolution. Next.</span>
</button>
<button role="tab">
<b>Houston</b>
<span>A city without zoning. After that.</span>
</button>
<button role="tab">
<b>Your city</b>
<span>Where should we go from there?</span>
</button>
</div>
  <button className="tl" data-ask>Ask about your city</button>
</div>
  <div className="see">
<canvas id="c-city" role="img" aria-label="Model of the selected city with one lot being built">
</canvas>
</div>
</div>
</section>
<section id="report">
<div className="wrap duo flip">
<div>
<h2>A report that shows its working.</h2>
<p className="p">Floor plans, unit count, parking, structure and MEP, all in one place. Every number says where it came from.</p>
  <div className="pick" id="kinds" role="tablist" aria-label="Kinds of number" aria-orientation="vertical">
<button role="tab">
<b>Rule</b>
<span>Set by the code, like the height limit.</span>
</button>
<button role="tab">
<b>Decision</b>
<span>Set by you, like the mix of homes.</span>
</button>
<button role="tab">
<b>Assumption</b>
<span>Still to confirm, like a parking reduction.</span>
</button>
</div>
</div>
  <div className="see">
<canvas id="c-rep" role="img" aria-label="A building standing up out of the pages of its report">
</canvas>
<span className="flag">Rule</span>
<span className="flag">Decision</span>
<span className="flag w">Assumption</span>
</div>
</div>
</section>
<section className="mid" id="control">
<div className="wrap">
<h2>Arq drafts. You decide.</h2>
<p className="p">Drag the bar and the homes follow. Arq’s draft stays marked, in case you want it back.</p>
  <div className="see">
<canvas id="c-mix" role="img" aria-label="A building whose homes change colour with the mix">
</canvas>
</div>
  <div className="bar">
</div>
<div className="key">
</div>
<button className="tl" id="undo">Back to Arq’s draft</button>
</div>
</section>
<section className="mid" id="video">
<div className="wrap">
<h2>See ArqFlo at work.</h2>
  {/* arqflo-demo.mp4 and arqflo-demo.jpg sit beside this page; the video only loads when played */}
  <div className="film" id="film" data-src="arqflo-demo.mp4">
<img src="arqflo-demo.jpg" alt="" loading="lazy" />
<button aria-label="Play the ArqFlo demo, 2 minutes">
<i>
<svg width="44" height="44" viewBox="0 0 52 52">
<path fill="currentColor" fillRule="evenodd" d="M26 1.625L47.125 50.375L26 39L4.875 50.375L26 1.625ZM28.8438 15.34L41.2588 43.9888L28.8438 37.3019V15.34Z"/>
</svg>
</i>
<span>Play demo, 2 min</span>
</button>
</div>
</div>
</section>
<section id="next">
<div className="wrap duo">
<div>
<h2>It grows with your design.</h2>
<p className="p">The feasibility study comes first. The next stages add detail to the same building.</p>
  <div className="pick" id="stages" role="tablist" aria-label="Design stages" aria-orientation="vertical">
<button role="tab">
<b>Feasibility study</b>
<span>First, in January 2027.</span>
</button>
<button role="tab">
<b>Schematic design</b>
<span>Next.</span>
</button>
<button role="tab">
<b>Design development</b>
<span>After that.</span>
</button>
</div>
</div>
  <div className="see">
<canvas id="c-next" role="img" aria-label="One building gaining detail at each design stage">
</canvas>
</div>
</div>
</section>
<section className="fin">
<div className="wrap">
<div>
<h2>Show us your lot.</h2>
<p className="p">Send an address and we’ll show you ArqFlo on a site you know.</p>
</div>
<form className="addr" id="addr">
<label htmlFor="ad">Site address</label>
<div>
<input id="ad" autoComplete="off" placeholder="Street, city, state" />
<button className="btn p">Request a preview</button>
</div>
</form>
</div>
</section>
<footer>
<div className="wrap">
<a className="logo" href="#" aria-label="Back to the start">
<Logo />
</a>
<a href="#" data-todo>Privacy</a>
<a href="#" data-todo>Terms</a>
<a href={SIGNIN}>Sign in</a>
<span>© {new Date().getFullYear()} ArqFlo</span>
</div>
</footer>
</div>
</main>

<dialog id="dlg" aria-labelledby="dt">
<button className="x" data-close aria-label="Close">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
<path d="M6 6l12 12M18 6L6 18"/>
</svg>
</button>
<div id="ask">
<h2 id="dt">Request a preview</h2>
<form id="rf">
<label>Site address <span>(optional)</span>
<input name="site" autoComplete="off" />
</label>
<label>Full name<input name="name" required autoComplete="name" />
</label>
<label>Company<input name="company" required autoComplete="organization" />
</label>
<label>Work email<input name="email" type="email" required autoComplete="email" />
</label>
<p className="err" id="err" role="alert" hidden>Something went wrong. Please email <a href="mailto:eric@arqflo.ai">eric@arqflo.ai</a> directly.</p>
<button className="btn p">Request a preview</button>
</form>
</div>
<div id="ok" hidden>
<h2>Request received</h2>
<p>We’ll be in touch within 1–2 business days.</p>
<button className="btn p" data-close>Close</button>
</div>
</dialog>
      <Script src="/landing.js" strategy="afterInteractive" />
    </>
  );
}

function Logo() {
  return (
    <>
      <svg width="25" height="25" viewBox="0 0 52 52" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M26 1.625L47.125 50.375L26 39L4.875 50.375L26 1.625ZM28.8438 15.34L41.2588 43.9888L28.8438 37.3019V15.34Z"/></svg>
      <svg width="88" height="18" viewBox="0 0 172 35" aria-hidden="true"><path fill="currentColor" d="M-4.38802e-05 33.8101L10.12 0.690057H19.458L29.578 33.8101H23.138L14.122 4.60006H15.318L6.43996 33.8101H-4.38802e-05ZM6.07196 26.9101V21.0681H23.552V26.9101H6.07196ZM32.3203 33.8101V0.690057H46.3043C46.6263 0.690057 47.0557 0.70539 47.5923 0.736057C48.1443 0.751391 48.635 0.797391 49.0643 0.874058C51.0423 1.18072 52.66 1.83239 53.9173 2.82906C55.19 3.82572 56.1253 5.08306 56.7233 6.60106C57.3213 8.10372 57.6203 9.78272 57.6203 11.6381C57.6203 14.4134 56.9303 16.7901 55.5503 18.7681C54.1703 20.7307 52.0083 21.9421 49.0643 22.4021L46.3043 22.5861H38.5763V33.8101H32.3203ZM50.9963 33.8101L44.4643 20.3321L50.9043 19.0901L58.0804 33.8101H50.9963ZM38.5763 16.7441H46.0283C46.3503 16.7441 46.703 16.7287 47.0863 16.6981C47.4697 16.6674 47.8223 16.6061 48.1443 16.5141C48.9877 16.2841 49.6393 15.9007 50.0993 15.3641C50.5593 14.8121 50.8737 14.2064 51.0423 13.5471C51.2263 12.8724 51.3183 12.2361 51.3183 11.6381C51.3183 11.0401 51.2263 10.4114 51.0423 9.75206C50.8737 9.07739 50.5593 8.47172 50.0993 7.93506C49.6393 7.38306 48.9877 6.99206 48.1443 6.76206C47.8223 6.67006 47.4697 6.60872 47.0863 6.57806C46.703 6.54739 46.3503 6.53206 46.0283 6.53206H38.5763V16.7441ZM87.6548 34.5001L77.9948 24.8861L81.8588 21.0221L91.4728 30.6361L87.6548 34.5001ZM75.9708 34.5001C72.6588 34.5001 69.7991 33.7794 67.3918 32.3381C64.9998 30.8967 63.1521 28.8804 61.8488 26.2891C60.5608 23.6977 59.9168 20.6847 59.9168 17.2501C59.9168 13.8154 60.5608 10.8024 61.8488 8.21106C63.1521 5.61972 64.9998 3.60339 67.3918 2.16206C69.7991 0.720724 72.6588 5.79357e-05 75.9708 5.79357e-05C79.2828 5.79357e-05 82.1348 0.720724 84.5268 2.16206C86.9341 3.60339 88.7818 5.61972 90.0698 8.21106C91.3731 10.8024 92.0248 13.8154 92.0248 17.2501C92.0248 20.6847 91.3731 23.6977 90.0698 26.2891C88.7818 28.8804 86.9341 30.8967 84.5268 32.3381C82.1348 33.7794 79.2828 34.5001 75.9708 34.5001ZM75.9708 28.6121C78.0714 28.6427 79.8194 28.1904 81.2148 27.2551C82.6101 26.3197 83.6528 24.9934 84.3428 23.2761C85.0481 21.5587 85.4008 19.5501 85.4008 17.2501C85.4008 14.9501 85.0481 12.9567 84.3428 11.2701C83.6528 9.58339 82.6101 8.27239 81.2148 7.33706C79.8194 6.40172 78.0714 5.91872 75.9708 5.88806C73.8701 5.85739 72.1221 6.30972 70.7268 7.24506C69.3314 8.18039 68.2811 9.50672 67.5758 11.2241C66.8858 12.9414 66.5408 14.9501 66.5408 17.2501C66.5408 19.5501 66.8858 21.5434 67.5758 23.2301C68.2811 24.9167 69.3314 26.2277 70.7268 27.1631C72.1221 28.0984 73.8701 28.5814 75.9708 28.6121ZM95.2361 33.8101V0.690057H115.476V6.94606H101.492V14.1221H112.716V20.3781H101.492V33.8101H95.2361ZM118.709 33.8101V0.690057H124.965V27.9681H139.225V33.8101H118.709ZM155.071 34.5001C151.759 34.5001 148.899 33.7794 146.492 32.3381C144.1 30.8967 142.252 28.8804 140.949 26.2891C139.661 23.6977 139.017 20.6847 139.017 17.2501C139.017 13.8154 139.661 10.8024 140.949 8.21106C142.252 5.61972 144.1 3.60339 146.492 2.16206C148.899 0.720724 151.759 5.79357e-05 155.071 5.79357e-05C158.383 5.79357e-05 161.235 0.720724 163.627 2.16206C166.034 3.60339 167.882 5.61972 169.17 8.21106C170.473 10.8024 171.125 13.8154 171.125 17.2501C171.125 20.6847 170.473 23.6977 169.17 26.2891C167.882 28.8804 166.034 30.8967 163.627 32.3381C161.235 33.7794 158.383 34.5001 155.071 34.5001ZM155.071 28.6121C157.172 28.6427 158.92 28.1904 160.315 27.2551C161.71 26.3197 162.753 24.9934 163.443 23.2761C164.148 21.5587 164.501 19.5501 164.501 17.2501C164.501 14.9501 164.148 12.9567 163.443 11.2701C162.753 9.58339 161.71 8.27239 160.315 7.33706C158.92 6.40172 157.172 5.91872 155.071 5.88806C152.97 5.85739 151.222 6.30972 149.827 7.24506C148.432 8.18039 147.381 9.50672 146.676 11.2241C145.986 12.9414 145.641 14.9501 145.641 17.2501C145.641 19.5501 145.986 21.5434 146.676 23.2301C147.381 24.9167 148.432 26.2277 149.827 27.1631C151.222 28.0984 152.97 28.5814 155.071 28.6121Z"/></svg>
    </>
  );
}
