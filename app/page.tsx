import Script from "next/script";

const SIGNIN = `${process.env.NEXT_PUBLIC_APP_URL || "https://platform.arqflo.ai"}/signin`;

/* The landing page, from the design prototype. A server component on purpose: public/landing.js drives these
   elements directly (by id and class), so React must not re-render them. */
export default function LandingPage() {
  return (
    <>
<header className="top">
<a className="logo" href="#" aria-label="ARQFLO home">
<Logo />
</a>
<nav aria-label="Main">
<a href="arqflo-demo.mp4" data-film>How it works</a>
<a href="#" data-city>Cities</a>
</nav>
<a className="btn m si" href={SIGNIN}>Sign in</a>
<button className="btn p m" data-ask="demo">Request a demo</button>
<button className="burger" aria-label="Menu" aria-expanded="false">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
<path d="M4 8h16M4 16h16"/>
</svg>
</button>
<div className="menu">
<a href="arqflo-demo.mp4" data-film>How it works</a>
<a href="#" data-city>Cities</a>
<a href={SIGNIN}>Sign in</a>
</div>
</header>
<main>
<div className="stage">
<canvas id="gl" role="img" aria-label="A model city with one empty lot. As you scroll, pages of code and loose building parts gather over the lot, become the shape the rules allow, fill with homes, and open up to show structure, pipes and parking.">
</canvas>
<div className="line" data-a="0">
<p className="eye">AI for architects and engineers</p>
<h1>What can you build here?</h1>
<p>Architecture, structure and MEP together, from the first sketch to the last construction drawing. Yes, even the door schedule.</p>
<div className="acts">
<button className="btn p" data-ask="demo">Request a demo</button>
</div>
</div>
<div className="line" data-a="1">
<h2>The answer is complicated.</h2>
<p>Sometimes the answer to a question about the top floor is sitting three levels down in the garage.</p>
</div>
<div className="line long" data-a="2" data-b="4">
<h2>You bring the site. ARQFLO gets your design done.</h2>
<div id="grow" data-at="0">
<p>Zoning has rules. Lots of them. ARQFLO works out what fits.</p>
<p>Units, parking, structure and MEP, all on the same page for once.</p>
</div>
</div>
<div className="line" data-a="5">
<p className="lead">Then, in almost every design review, someone asks:</p>
<h2>“Can we fit a few more?”</h2>
<p id="tip" aria-live="polite">That’s another level of parking. So much for ‘just a few.’</p>
</div>
<div className="line long" data-a="6" id="floorplay">
<h2>Okay, fine. Same count, different mix?</h2>
<p>Go up a few floors and the units get bigger. Come down and they get ‘cozy.’</p>
<table id="mix">
<thead>
<tr>
<th scope="col">Total</th>
<th scope="col" style={{ "--c": "#6a8b74" } as React.CSSProperties}>Studios</th>
<th scope="col" style={{ "--c": "#7d9fb8" } as React.CSSProperties}>One-bedrooms</th>
<th scope="col" style={{ "--c": "#bc9fb2" } as React.CSSProperties}>Two-bedrooms</th>
</tr>
</thead>
<tbody>
<tr>
<td>571 units</td>
<td>
</td>
<td>
</td>
<td>
</td>
</tr>
</tbody>
</table>
</div>
<div className="line long" data-a="7">
<h2>Your design. The whole study. In minutes.</h2>
<p>Floor plans, unit mix and parking, with preliminary structure and MEP. What fits, and what still needs a closer look.</p>
<div className="acts">
<button className="btn p" id="sample">Explore a sample study</button>
<button className="btn o" data-film>See how it works</button>
</div>
</div>
<div className="line long" data-a="8">
<h2>Different site.<br />Same question.<br />What can you<br />build here?</h2>
</div>
<div className="line long" data-a="9">
<h2>We’re starting with multifamily in Miami. Dubai is next.</h2>
<p>Got a site? Bring it.</p>
<div className="acts">
<button className="btn p" data-ask="city">Suggest a city</button>
</div>
</div>
<div className="pins">
</div>
<button className="grip" role="slider" aria-label="Floors" aria-orientation="vertical" aria-valuemin={16} aria-valuemax={26}>
<svg width="10" height="16" viewBox="0 0 16 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<path d="M3 8l5-5 5 5M3 16l5 5 5-5"/>
</svg>
<b>
</b>
</button>
<nav className="rail" aria-label="Story">
<button aria-label="Empty lot">
</button>
<button aria-label="Scattered answers">
</button>
<button aria-label="Zoning envelope">
</button>
<button aria-label="Apartments">
</button>
<button aria-label="Structure, systems and parking">
</button>
<button aria-label="A few more apartments">
</button>
<button aria-label="Change the mix">
</button>
<button aria-label="One study">
</button>
<button aria-label="Miami and beyond">
</button>
</nav>
<div className="dusk">
</div>
<div className="hint" aria-hidden="true">
</div>
</div>
<div className="story">
</div>
<div className="after" data-theme="dark">
<section id="next">
<div className="col">
<h2>From the first sketch through construction drawings.</h2>
<p className="p">Feasibility is where we start, not where we stop.</p>
  <div className="pick" id="stages" role="tablist" aria-label="Design stages" aria-orientation="vertical">
<button role="tab">
<b>First release</b>
<span>Coordinated feasibility studies for multifamily projects in the City of Miami</span>
</button>
<button role="tab">
<b>Up next</b>
<span>Concept design and drawings for local approvals</span>
</button>
<button role="tab">
<b>Our goal</b>
<span>Schematic design, design development and construction drawings</span>
</button>
</div>
</div>
</section>
<section id="questions">
<div className="col">
<h2>Before you ask.</h2>
<dl>
<dt>Is ARQFLO for me?</dt>
<dd>Yes, if you’re an architect, engineer or developer who has ever looked at an empty lot and started doing the math.</dd>
<dt>Is it only for Miami?</dt>
<dd>No. Miami is just where we start. We’re building ARQFLO to work globally.</dd>
<dt>Do I need an active project?</dt>
<dd>No. Curiosity counts. We can use a sample address for your demo, and you’re welcome to explore ARQFLO before you have a project of your own.</dd>
<dt>Which sites does the first release cover?</dt>
<dd>Multifamily sites in the City of Miami. Miami Beach and other South Florida cities have separate rules.</dd>
<dt>What happens when I request a demo?</dt>
<dd>Someone on our team will read your note and get back to you personally by email. We’ll discuss what you’d like to see in a walkthrough.</dd>
</dl>
</div>
</section>
<section className="fin">
<div className="col">
<h2>Bring your questions. We’ll bring the project.</h2>
<p className="p">Tell us what you’re working on, wherever it is.</p>
<div className="acts">
<button className="btn p" data-ask="demo">Request a demo</button>
<button className="btn o" data-ask="news">Sign up for updates</button>
</div>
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
<span>© {new Date().getFullYear()} ARQFLO</span>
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
<h2 id="dt">Tell us a little about you.</h2>
<form id="rf">
<label data-f="city">City<input name="city" required autoComplete="off" />
</label>
<label data-f="name">Full name<input name="name" required autoComplete="name" />
</label>
<label data-f="company">Company<input name="company" required autoComplete="organization" />
</label>
<label data-f="email">Work email<input name="email" type="email" required autoComplete="email" />
</label>
<label data-f="heard">How did you hear about us? <span>(optional)</span>
<input name="heard" autoComplete="off" />
</label>
<fieldset data-f="why">
<legend>What brings you here? <span>(optional)</span>
</legend>
<label>
<input type="checkbox" name="why" value="I have a project in Miami" />I have a project in Miami</label>
<label>
<input type="checkbox" name="why" value="I have a project in another city" />I have a project in another city</label>
<label>
<input type="checkbox" name="why" value="I’m looking at feasibility tools for my team" />I’m looking at feasibility tools for my team</label>
<label>
<input type="checkbox" name="why" value="I’m just looking around" />I’m just looking around</label>
<label>
<input type="checkbox" name="why" value="Something else" id="else" />Something else</label>
<div id="more" hidden>
<input name="other" aria-label="Something else" autoComplete="off" />
</div>
</fieldset>
<label data-f="want">What would you like ARQFLO to do for you? <span>(optional)</span>
<textarea name="want" rows={3} />
</label>
<p className="err" id="err" role="alert" hidden>Something went wrong. Please email <a href="mailto:eric@arqflo.ai">eric@arqflo.ai</a> directly.</p>
<button className="btn p">Request a demo</button>
</form>
</div>
<div id="ok" hidden>
<h2>Request received</h2>
<p>We’ll be in touch within 1–2 business days.</p>
<button className="btn p" data-close>Close</button>
</div>
</dialog>
<dialog id="study" data-theme="dark" aria-labelledby="stt">
<button className="x" data-close aria-label="Close">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
<path d="M6 6l12 12M18 6L6 18"/>
</svg>
</button>
<div className="duo">
<div>
<h2 id="stt">Sample study</h2>
<div className="pick" id="kinds" role="tablist" aria-label="In the study" aria-orientation="vertical">
<button role="tab">
<b>What the site allows</b>
</button>
<button role="tab">
<b>What your team decided</b>
</button>
<button role="tab">
<b>What still needs a closer look</b>
</button>
</div>
</div>
<div className="see">
<canvas id="c-rep" role="img" aria-label="A building standing up out of the pages of its study">
</canvas>
<span className="flag">Site allows</span>
<span className="flag">Team decided</span>
<span className="flag w">Closer look</span>
</div>
</div>
</dialog>
<dialog id="film" data-theme="dark" aria-label="See how it works">
<button className="x" data-close aria-label="Close">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
<path d="M6 6l12 12M18 6L6 18"/>
</svg>
</button>
<div>
</div>
</dialog>
      <Script src="/landing.js" strategy="afterInteractive" />
    </>
  );
}

function Logo() {
  return (
    <>
      <svg width="25" height="25" viewBox="0 0 52 52" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d="M26 1.625L47.125 50.375L26 39L4.875 50.375L26 1.625ZM28.8438 15.34L41.2588 43.9888L28.8438 37.3019V15.34Z"/>
      </svg>
      <svg width="88" height="18" viewBox="0 0 172 35" aria-hidden="true">
      <path fill="currentColor" d="M-4.38802e-05 33.8101L10.12 0.690057H19.458L29.578 33.8101H23.138L14.122 4.60006H15.318L6.43996 33.8101H-4.38802e-05ZM6.07196 26.9101V21.0681H23.552V26.9101H6.07196ZM32.3203 33.8101V0.690057H46.3043C46.6263 0.690057 47.0557 0.70539 47.5923 0.736057C48.1443 0.751391 48.635 0.797391 49.0643 0.874058C51.0423 1.18072 52.66 1.83239 53.9173 2.82906C55.19 3.82572 56.1253 5.08306 56.7233 6.60106C57.3213 8.10372 57.6203 9.78272 57.6203 11.6381C57.6203 14.4134 56.9303 16.7901 55.5503 18.7681C54.1703 20.7307 52.0083 21.9421 49.0643 22.4021L46.3043 22.5861H38.5763V33.8101H32.3203ZM50.9963 33.8101L44.4643 20.3321L50.9043 19.0901L58.0804 33.8101H50.9963ZM38.5763 16.7441H46.0283C46.3503 16.7441 46.703 16.7287 47.0863 16.6981C47.4697 16.6674 47.8223 16.6061 48.1443 16.5141C48.9877 16.2841 49.6393 15.9007 50.0993 15.3641C50.5593 14.8121 50.8737 14.2064 51.0423 13.5471C51.2263 12.8724 51.3183 12.2361 51.3183 11.6381C51.3183 11.0401 51.2263 10.4114 51.0423 9.75206C50.8737 9.07739 50.5593 8.47172 50.0993 7.93506C49.6393 7.38306 48.9877 6.99206 48.1443 6.76206C47.8223 6.67006 47.4697 6.60872 47.0863 6.57806C46.703 6.54739 46.3503 6.53206 46.0283 6.53206H38.5763V16.7441ZM87.6548 34.5001L77.9948 24.8861L81.8588 21.0221L91.4728 30.6361L87.6548 34.5001ZM75.9708 34.5001C72.6588 34.5001 69.7991 33.7794 67.3918 32.3381C64.9998 30.8967 63.1521 28.8804 61.8488 26.2891C60.5608 23.6977 59.9168 20.6847 59.9168 17.2501C59.9168 13.8154 60.5608 10.8024 61.8488 8.21106C63.1521 5.61972 64.9998 3.60339 67.3918 2.16206C69.7991 0.720724 72.6588 5.79357e-05 75.9708 5.79357e-05C79.2828 5.79357e-05 82.1348 0.720724 84.5268 2.16206C86.9341 3.60339 88.7818 5.61972 90.0698 8.21106C91.3731 10.8024 92.0248 13.8154 92.0248 17.2501C92.0248 20.6847 91.3731 23.6977 90.0698 26.2891C88.7818 28.8804 86.9341 30.8967 84.5268 32.3381C82.1348 33.7794 79.2828 34.5001 75.9708 34.5001ZM75.9708 28.6121C78.0714 28.6427 79.8194 28.1904 81.2148 27.2551C82.6101 26.3197 83.6528 24.9934 84.3428 23.2761C85.0481 21.5587 85.4008 19.5501 85.4008 17.2501C85.4008 14.9501 85.0481 12.9567 84.3428 11.2701C83.6528 9.58339 82.6101 8.27239 81.2148 7.33706C79.8194 6.40172 78.0714 5.91872 75.9708 5.88806C73.8701 5.85739 72.1221 6.30972 70.7268 7.24506C69.3314 8.18039 68.2811 9.50672 67.5758 11.2241C66.8858 12.9414 66.5408 14.9501 66.5408 17.2501C66.5408 19.5501 66.8858 21.5434 67.5758 23.2301C68.2811 24.9167 69.3314 26.2277 70.7268 27.1631C72.1221 28.0984 73.8701 28.5814 75.9708 28.6121ZM95.2361 33.8101V0.690057H115.476V6.94606H101.492V14.1221H112.716V20.3781H101.492V33.8101H95.2361ZM118.709 33.8101V0.690057H124.965V27.9681H139.225V33.8101H118.709ZM155.071 34.5001C151.759 34.5001 148.899 33.7794 146.492 32.3381C144.1 30.8967 142.252 28.8804 140.949 26.2891C139.661 23.6977 139.017 20.6847 139.017 17.2501C139.017 13.8154 139.661 10.8024 140.949 8.21106C142.252 5.61972 144.1 3.60339 146.492 2.16206C148.899 0.720724 151.759 5.79357e-05 155.071 5.79357e-05C158.383 5.79357e-05 161.235 0.720724 163.627 2.16206C166.034 3.60339 167.882 5.61972 169.17 8.21106C170.473 10.8024 171.125 13.8154 171.125 17.2501C171.125 20.6847 170.473 23.6977 169.17 26.2891C167.882 28.8804 166.034 30.8967 163.627 32.3381C161.235 33.7794 158.383 34.5001 155.071 34.5001ZM155.071 28.6121C157.172 28.6427 158.92 28.1904 160.315 27.2551C161.71 26.3197 162.753 24.9934 163.443 23.2761C164.148 21.5587 164.501 19.5501 164.501 17.2501C164.501 14.9501 164.148 12.9567 163.443 11.2701C162.753 9.58339 161.71 8.27239 160.315 7.33706C158.92 6.40172 157.172 5.91872 155.071 5.88806C152.97 5.85739 151.222 6.30972 149.827 7.24506C148.432 8.18039 147.381 9.50672 146.676 11.2241C145.986 12.9414 145.641 14.9501 145.641 17.2501C145.641 19.5501 145.986 21.5434 146.676 23.2301C147.381 24.9167 148.432 26.2277 149.827 27.1631C151.222 28.0984 152.97 28.5814 155.071 28.6121Z"/>
      </svg>
    </>
  );
}
