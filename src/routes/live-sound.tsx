import { Link } from "wouter-preact";
import "./live-sound.scss";

import educationPng from "../assets/education.png";
import educationWebp from "../assets/education.webp";
import fohMonitorPng from "../assets/foh-monitor.png";
import fohMonitorWebp from "../assets/foh-monitor.webp";
import systemDesignPng from "../assets/system-design.png";
import systemDesignWebp from "../assets/system-design.webp";

export const LiveSoundRoute = () => (
  <main className="live-sound page">
    <h1 style={{ color: "#75a56b" }}>live sound</h1>

    <details>
      <summary>FOH / monitors</summary>
      <span>
        <picture>
          <source type="image/webp" srcset={fohMonitorWebp} />
          <img
            src={fohMonitorPng}
            alt="Front of house at EWE Arena, Germany"
          />
        </picture>
        <p>
          I freelance as a FOH/Mon engineer, often handling RF coordination or
          Ableton playback as well. Empowering artists to realize their sonic
          vision and feel comfortable onstage is my passion.
        </p>
        <p>
          In recent years I've toured internationally with artists including Büşra 
          Kayıkçı, Blumengarten, KAFVKA, C’est Karma, Edo Saiya, Salomea, and
          Tuvaband. In 2025, I mixed FOH for Feuerwerk der Turnkunst, a circus arena tour (up to 12,000 
          cap.) across 22 cities with a 360° PA. I've also mixed stages in 
          Rock am Ring/Rock im Park, Highfield Festival, Elbphilharmonie 
          Hamburg, Vienna Konzerthaus, Meguro Persimmon Hall, among others. 
          </p>
          <p>
          With my experience as a tech specialist at Ableton, I'm passionate about
          Live in the context of playback engineering, and creating robust MIDI/plug-in
          setups for bands.
        </p>
        <p>
          My work ethic towards detail and expression is largely influenced by
          my{" "}
          <Link href="/music" style={{ color: "#fa9292" }}>
            musical background
          </Link>
          .
        </p>
      </span>
    </details>

    <details>
      <summary>PA system design</summary>
      <span>
        <picture>
          <source type="image/webp" srcset={systemDesignWebp} />
          <img
            src={systemDesignPng}
            alt="d&b SL system seminar in Sindelfingen"
          />
        </picture>
        <p>
          I've designed small scale L-Acoustics systems for local arts festivals
          such as Kontraklang and Territory Disrupt.
        </p>
        <p>
          I've completed
          seminars with d&b and was a 2025 grant winner 
          for the L-Acoustics System System Expert trainings (Variable Curvature Line Source,
          Sub-Low Frequencies, Loudspeaker System Calibration).
        </p>
      </span>
    </details>
    <details>
      <summary>education</summary>
      <span>
        <picture>
          <source type="image/webp" srcset={educationWebp} />
          <img src={educationPng} alt="Soundsysters PA workshop in Berlin" />
        </picture>
        <p>
          In 2025, I presented my talk, Bypass the Bullsh*t: Getting into 
          Live Sound at the SAE Convention in Köln.
          With the feminist sound crew, Soundsysters, I've taught PA, Recording,
          and DJ workshops for several years. I've also facilitated skillsharing sessions for our
          crew to exchange practical industry knowledge and get hands-on
          practice with mixing. In festival settings, I've guided teams
          of sound technicians and stagehands to learn the ropes of PA and stage
          management on the job.
        </p>
        <p>So far I've led workshops in the following topics:</p>
        <ul>
          <li>PA setup and signal flow</li>
          <li>Live mixing techniques</li>
          <li>Recording & Music production</li>
          <li>DJing</li>
          <li>Career skills for FLINTA*</li>
        </ul>
      </span>
    </details>
    <br />
  </main>
);
