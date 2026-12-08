import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EnquiryForm from "@/components/EnquiryForm";
import MaskObject from "@/components/MaskObject";
import SyrupJourney from "@/components/SyrupJourney";
import { EMAIL, IG_HANDLE, IG_URL, PRICE_RANGE, mailto } from "@/lib/site";
import "./home.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return (
    <main id="main" className="home-recut" tabIndex={-1}>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-inner">
          <p className="home-kicker">Joseph The Great / Toronto, Canada</p>
          <h1 id="home-title">Your business called.<br /><em>It wants to be noticed.</em></h1>
          <p className="home-hero-plain">A creative studio for Toronto and GTA small businesses. Reels, Meta ads, websites and AI search.</p>
          <div className="home-portrait-wrap">
            <span className="home-portrait-orbit" aria-hidden="true" />
            <Image src="/joseph.jpg" alt="Joseph, founder of Joseph The Great, wearing his red oval mask" width={1000} height={1250} priority className="home-portrait" />
            <span className="home-portrait-stamp" aria-hidden="true">GOOD IDEAS<br />LOOK STRANGE<br />AT FIRST.</span>
          </div>
          <div className="home-hero-bottom">
            <Link href="/results" className="home-text-link">See results ↗</Link>
            <a href="#start" className="home-text-link">Get 3 free ideas ↘</a>
          </div>
        </div>
      </section>

      <div className="home-story" id="what">
        <SyrupJourney />
        <section className="home-services home-pad" id="offer" aria-labelledby="home-services-title">
          <h2 id="home-services-title">Make the thing.<br /><em>Make it work.</em></h2>
          <div className="home-service-list">
            <div><span>01</span><h3>Short-form video</h3><p>Ideas, filming and editing.</p></div>
            <div><span>02</span><h3>Meta ads</h3><p>Creative, setup and tracking.</p></div>
            <div><span aria-hidden="true">03</span><h3>Websites</h3><p>Focused landing pages. Quoted separately.</p></div>
            <div><span aria-hidden="true">04</span><h3><Link href="/ai-search-toronto">AI search / GEO ↗</Link></h3><p>Make your business easier to find in AI search.</p></div>
          </div>
          <p className="home-pricing"><strong>{PRICE_RANGE} CAD</strong> / month for an agreed ongoing scope. Ad spend is separate.</p>
          <Link className="home-text-link" href="/affordable-marketing-toronto">See pricing and scope ↗</Link>
        </section>
      </div>

      <section className="home-proof home-pad" id="work" aria-labelledby="home-proof-title">
        <h2 id="home-proof-title">Real numbers.</h2>
        <Link href="/results" className="home-text-link">See results and case studies ↗</Link>
      </section>

      <section className="home-founder home-pad" id="joseph" aria-labelledby="home-founder-title">
        <MaskObject />
        <h2 id="home-founder-title">Small studio.<br /><em>Two humans.</em></h2>
        <p className="home-lead">I&apos;m Yusuf, also known as Joseph. I lead the creative and work with my friend Roj, who handles sales, client conversations and operations.</p>
        <Link href="/about-joseph" className="home-text-link">Meet Yusuf and Roj ↗</Link>
      </section>

      <section className="home-contact home-pad" id="start" aria-labelledby="home-contact-title">
        <h2 id="home-contact-title">Let me look at<br /><em>your business.</em></h2>
        <p className="home-lead">Send your Instagram or website for three free ideas. No call required.</p>
        <div className="home-form"><EnquiryForm context="home" /></div>
        <div className="home-contact-alternatives"><a href={IG_URL}>{IG_HANDLE} ↗</a><a href={mailto("3 creative ideas")}>{EMAIL} ↗</a></div>
      </section>
    </main>
  );
}
