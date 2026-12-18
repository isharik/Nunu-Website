import {useEffect, useRef, useState} from 'react';
import {useInView, useReducedMotion} from 'framer-motion';
import {ArrowUpRight} from 'lucide-react';

// Scene boundaries in the 49.4-second film, including the inserted handloom scene. Keep captions tied to media
// time so they stay in sync during buffering and on each loop.
const steps = [
  {start: 0, title: 'Gathering fine fibres', text: 'Herders gently comb the goats’ soft winter undercoat, gathering the fibres for pashmina.'},
  {start: 10, title: 'Selecting soft fibres', text: 'An artisan picks out the coarse hairs by hand, leaving a tuft of fine pashmina.'},
  {start: 20, title: 'Spinning into yarn', text: 'As the wheel turns, the spinner draws out the fibres and twists them into yarn.'},
  {start: 31.4, title: 'Weaving the shawl', text: 'The shuttle carries yarn between the stretched threads as the artisan weaves the cloth on a handloom.'},
  {start: 39.9, title: 'Finishing the weave', text: 'The woven shawl is washed and spread flat for stitching.'},
  {start: 44, title: 'Embroidering the border', text: 'The needle traces a flowering border, one small stitch at a time.'},
];

export default function ShawlFilm() {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const visible = useInView(frame, {amount: 0.45});
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const pausedByUser = useRef(false);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);
  const [index, setIndex] = useState(0);
  const step = steps[index];

  function play(player: HTMLVideoElement) {
    void player.play().catch(error => {
      if (error.name !== 'AbortError') setBlocked(true);
    });
  }

  useEffect(() => {
    const player = video.current!;
    const phone = window.matchMedia('(max-width:700px)');
    const footer = document.getElementById('footer');
    let atFooter = false;
    const update = () => {
      if (!visible || document.hidden || atFooter) player.pause();
      else if (!reduced && !pausedByUser.current) play(player);
    };
    // Pause as the phone footer takes over, even if part of the film is still visible.
    const observer = new IntersectionObserver(([entry]) => {
      atFooter = phone.matches && entry.intersectionRatio >= 0.5;
      update();
    }, {threshold: 0.5});
    const watchFooter = () => {
      observer.disconnect();
      atFooter = false;
      if (phone.matches && footer) observer.observe(footer);
      update();
    };
    watchFooter();
    phone.addEventListener('change', watchFooter);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      phone.removeEventListener('change', watchFooter);
      document.removeEventListener('visibilitychange', update);
      player.pause();
    };
  }, [visible, reduced]);

  function togglePlayback() {
    const player = video.current!;
    if (failed) {
      setFailed(false);
      player.load();
    }
    pausedByUser.current = !player.paused;
    if (player.paused) play(player);
    else player.pause();
  }

  const toggleLabel = failed ? 'Retry film' : playing ? 'Pause film' : 'Play film';
  return (
    <aside className="shawl-story" aria-labelledby="shawl-film-title">
      <header>
        <div className="eyebrow">
          <span>From fibre to shawl</span>
          <span>0{index + 1} / 0{steps.length}</span>
        </div>
        <h3 key={index} id="shawl-film-title">{step.title}</h3>
      </header>
      <div className="shawl-player" ref={frame}>
        <div className="shawl-screen">
          <video ref={video} src="/films/shawl-journey-six-steps-v2.mp4" poster="/images/shawl-journey.webp"
            width="1024" height="576" loop playsInline muted disablePictureInPicture disableRemotePlayback preload="none"
            aria-label="An illustrated journey from combing a goat’s coat to embroidering a shawl"
            aria-describedby="shawl-steps"
            onTimeUpdate={event => {
              const time = event.currentTarget.currentTime;
              const next = steps.reduce((current, step, i) => time >= step.start ? i : current, 0);
              setIndex(next);
              const ending = event.currentTarget.duration - time < .55;
              event.currentTarget.classList.toggle('shawl-ending', ending);
            }}
            onPlay={() => { setPlaying(true); setBlocked(false); }} onPause={() => setPlaying(false)}
            onError={() => { setFailed(true); setPlaying(false); }} />
          <button type="button" className="shawl-toggle" onClick={togglePlayback} aria-label={toggleLabel}>
            {visible && !playing && (reduced || pausedByUser.current || blocked || failed) && <span>{toggleLabel}</span>}
          </button>
          <span className="shawl-dissolve" aria-hidden="true" key={index}/>
        </div>
        <p className="shawl-caption" key={index}>
          {failed ? 'The film couldn’t load. Tap the image to try again.' : step.text}
        </p>
      </div>
      <ol className="sr-only" id="shawl-steps">
        {steps.map(s => <li key={s.start}>{s.title}. {s.text}</li>)}
      </ol>
      <a href="https://kathua.nic.in/odopbasohli-paintings-pashmina/" target="_blank" rel="noreferrer">
        The traditional pashmina process <ArrowUpRight size={13}/>
      </a>
    </aside>
  );
}
