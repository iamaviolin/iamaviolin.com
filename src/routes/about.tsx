import { Link } from "wouter-preact";
import aboutPng from "../assets/about.png";
import aboutWebp from "../assets/about.webp";

import "./about.scss";

export const AboutRoute = () => (
  <main className="about page">
    <h1 style={{ color: "#ffff75" }}>about</h1>

    <section>
      <picture className="about-hero" alt="Kathleen Chen as monitor engineer">
        <source type="image/webp" srcset={aboutWebp} />
        <img
          src={aboutPng}
          alt="Kathleen Chen working monitors, looking quite cheerful!"
        />
      </picture>
      <div>
        <p>Hi there/Hallöchen/你好！👋</p>
        <p>
          I’m a live sound engineer from California, now based in Berlin,
          Germany.
        </p>
        <p>
          After trying various hats in the music industry, I'm now
          focused on mixing concerts/events and helping performers sound their
          best onstage. Since 2019, I’ve had the pleasure of touring
          internationally as a FOH/Monitor engineer and playback engineer. 
          Otherwise, I am leading the Technical Support Team for software products at Ableton. 
          </p>
          <p>
          Previously, I studied violin performance and audio production, and 
          graduated from Berklee College of Music in 2017.
        </p>
        <p>
          Representation in event technology has some ways to go. I've been
          working with local sound crew Soundsysters to teach and support
          women, trans, and non-binary people interested in audio.
        </p>
         <p style={{ textAlign: "center", color: "orange", fontSize: "125%" }}>
        <a 
          href="https://www.l-acoustics.com/stories/women-in-pro-audio-kathleen-chen/" 
        target="_blank" 
        rel="noopener noreferrer">
        check out my interview with L-Acoustics
        </a>
        <p>
        <a 
          href="https://soundgirls.org/category/blog/kathleen-chen/" 
        target="_blank" 
        rel="noopener noreferrer">
        read my blogposts for SoundGirls
        </a>
        </p>      
        <p style={{ textAlign: "center", color: "orange", fontSize: "125%" }}>
          <Link href="/contact">say hello</Link>
        </p>
      </div>
    </section>
    <br />
  </main>
);
