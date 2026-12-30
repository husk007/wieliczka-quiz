// Kopalniane tło: solne kryształy, sypiący się pył, wózek na szynach i Skarbnik, który czasem zagląda. Bez zależności, bo używa go też Czytelnia.
const LAMPY = 24;
/** Lampy na belce pod stropem. W czasie pytania są zegarem. */
export const lights = () => `<div class="lights" aria-hidden="true">${'<i></i>'.repeat(LAMPY)}</div>`;
/** Gasną wraz z upływem czasu (fraction 1 → 0). */
export function setLights(fraction) {
  const on = Math.ceil(fraction * LAMPY);
  document.querySelectorAll('.lights i').forEach((b, i) => b.classList.toggle('off', i >= on));
}

/** Znak quizu: skrzyżowane młotki na bryle soli. */
export const znak = `<svg class="znak" viewBox="0 0 120 100" aria-hidden="true" focusable="false">
<path fill="#dfe9e6" d="M60 6 92 26 98 66 60 94 22 66 28 26z"/><path fill="#b9cdc8" d="M60 46 98 66 60 94z"/><path fill="#9db6b0" d="M60 46 22 66 60 94z"/><path fill="#f6faf8" d="M60 6 28 26 60 46z"/><path fill="#cfddd9" d="M60 6 92 26 60 46z"/>
<g fill="#5b3a1e"><path d="M27 91 86 24l6 5-59 67z"/><path d="M93 91 34 24l-6 5 59 67z"/></g>
<g fill="#26383a"><path d="M74 12 101 35 93 45 66 22z"/><path d="M46 12 19 35l8 10 12-10 17-6z"/></g>
</svg>`;

const wozek = `<svg class="wozek" viewBox="0 0 190 80" focusable="false">
<g fill="#3b5055"><circle cx="22" cy="19" r="8"/><path d="M11 15q11-13 22 0l3 2H9z"/><path d="M14 28q12-5 18 4l7 9 14-1v6l-17 1-8-7 1 14 9 8 1 12h-8l-1-9-12-9-6 18H4l7-22z"/></g>
<circle class="lampka" cx="35" cy="14" r="3" fill="#ffd27a"/>
<path fill="#dfe9e6" d="m66 28 12-16 20 4 6 12z"/><path fill="#a9c2bc" d="m98 16 6 12H88z"/><path fill="#c6d6d2" d="m100 28 10-20 24 2 12 18z"/><path fill="#8fada6" d="m134 10 12 18h-22z"/>
<path fill="#4a3019" d="M54 28h104l-9 34H63z"/><path fill="#6a4726" d="M54 28h104l-2 7H56z"/><path fill="#1a2527" d="M75 28h5l3 34h-5zM132 28h5l-3 34h-5z"/>
<g class="kolo"><circle cx="78" cy="67" r="11" fill="#1a2527"/><path stroke="#74888a" stroke-width="2.5" d="M78 57v20M68 67h20"/></g>
<g class="kolo"><circle cx="134" cy="67" r="11" fill="#1a2527"/><path stroke="#74888a" stroke-width="2.5" d="M134 57v20M124 67h20"/></g>
</svg>`;

const skarbnik = `<svg class="skarbnik" viewBox="0 0 120 200" focusable="false">
<path fill="#0a1214" stroke="#3b5055" stroke-width="1.5" d="M54 8Q20 26 24 70L6 200h92L82 78Q90 28 54 8z"/><path fill="#1a2426" d="M55 24q-18 10-16 34 14 10 30 0 4-24-14-34z"/>
<path fill="#c9d3cf" d="M42 56q2 60 14 82 12-24 13-82-14 9-27 0z"/><circle cx="48" cy="47" r="1.8" fill="#ffd27a"/><circle cx="62" cy="47" r="1.8" fill="#ffd27a"/>
<path fill="#0a1214" stroke="#3b5055" stroke-width="1.5" d="m78 84 26 18-4 7-28-9z"/><circle class="blask" cx="104" cy="124" r="15" fill="#ffb84d" opacity=".35"/><path fill="none" stroke="#7a5a30" stroke-width="2" d="M103 104v9"/><path fill="#ffd27a" stroke="#7a5a30" stroke-width="2" d="M97 113h13l2 20H95z"/>
</svg>`;

/** Wnętrze komory za treścią strony. */
export function sky() {
  const box = document.createElement('div'), los = Math.random;
  box.className = 'sky';
  box.setAttribute('aria-hidden', 'true');
  const wiele = (n, f) => Array.from({ length: n }, f).join('');
  box.innerHTML = `<div class="kaszt"></div><div class="kaszt prawy"></div>${skarbnik}
    ${wiele(40, () => { const r = 3 + los() * 8; return `<i style="left:${los() * 100}%;top:${los() * 92}%;width:${r}px;height:${r}px;--k:${Math.round(los() * 90)}deg;animation-duration:${3 + los() * 6}s;animation-delay:${-los() * 9}s"></i>`; })}
    ${wiele(18, () => `<s style="left:${los() * 100}%;animation-duration:${14 + los() * 18}s;animation-delay:${-los() * 32}s"></s>`)}
    <div class="tor">${wozek}</div>`;
  document.body.prepend(box);
}
