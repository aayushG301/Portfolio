import s from './SplitText.module.css';

interface Props {
  text: string;
}

/** Splits text into words and characters so GSAP can animate every letter. Screen readers get the original text. */
export function SplitText({ text }: Props) {
  const words = text.split(' ');
  return (
    <span className={s.split} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} className={s.word} aria-hidden="true">
          {Array.from(word).map((char, ci) => (
            <span key={ci} className={s.char} data-char>
              {char}
            </span>
          ))}
          {wi < words.length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </span>
  );
}
