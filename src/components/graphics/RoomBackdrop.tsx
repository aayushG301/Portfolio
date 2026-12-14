import s from './RoomBackdrop.module.css';

const GLYPHS = [
  { ch: '</>', left: '8%', top: '18%' },
  { ch: '{ }', left: '34%', top: '74%' },
  { ch: '=>', left: '57%', top: '26%' },
  { ch: '[ ]', left: '78%', top: '70%' },
  { ch: '&&', left: '92%', top: '22%' },
  { ch: '0x', left: '46%', top: '52%' },
];

/**
 * Three stacked layers that drift at different speeds when the camera pans, which is what
 * makes the screen feel like a room rather than a flat page. `data-depth` is how far
 * (in % of the layer's own width) the layer travels during the pan.
 */
export function RoomBackdrop() {
  return (
    <div className={s.backdrop} data-backdrop aria-hidden="true">
      <div className={`${s.layer} ${s.far}`} data-depth="12" />
      <div className={`${s.layer} ${s.mid}`} data-depth="26">
        <span className={s.floor} />
        <span className={s.seam} style={{ left: '30%' }} />
        <span className={s.seam} style={{ left: '62%' }} />
      </div>
      <div className={`${s.layer} ${s.near}`} data-depth="46">
        {GLYPHS.map((g) => (
          <span key={g.ch} className={s.glyph} style={{ left: g.left, top: g.top }}>
            {g.ch}
          </span>
        ))}
      </div>
      <div className={s.vignette} />
    </div>
  );
}
