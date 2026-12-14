import { SplitText } from '@/components/ui/SplitText';
import s from './IntroScene.module.css';

export function IntroScene() {
  return (
    <section id="home" className={s.scene} data-scene="intro" aria-label="Welcome">
      <h1 className={s.text} data-intro-text>
        <span className={s.hello}>
          <SplitText text="Hello," />
        </span>
        <span className={s.welcome}>
          <SplitText text="Welcome" />
        </span>
        <span className={s.sub} data-intro-sub>
          Let me show you how I build.<br></br><br></br>
          Scroll to begin.
        </span>
      </h1>
      <div className={s.hint} data-scroll-hint>
        <span className={s.hintLine} />
        <span>Scroll to begin</span>
      </div>
    </section>
  );
}
