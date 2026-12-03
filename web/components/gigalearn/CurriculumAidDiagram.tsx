export function CurriculumAidDiagram({ slug }: { slug: string }) {
  if (slug === "motion-graph") return (
    <figure className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-3">
      <svg viewBox="0 0 460 280" role="img" aria-label="Distance–time graph. The line goes from zero to 12 metres in four seconds." className="block w-full">
        <g stroke="#cbd5e1" strokeDasharray="4 5" fill="none">
          <path d="M109 44H381V214 M109 101H381 M109 158H381 M177 44V214 M245 44V214 M313 44V214" />
        </g>
        <path d="M109 35V214H400" stroke="#0f172a" strokeWidth="3" fill="none" />
        <path d="M109 214L381 44" stroke="#6d28d9" strokeWidth="5" />
        <circle cx="109" cy="214" r="5" fill="#6d28d9" />
        <circle cx="381" cy="44" r="6" fill="#6d28d9" />
        <g fill="#0f172a" fontFamily="system-ui, sans-serif" fontSize="16">
          <text x="81" y="50">12</text><text x="88" y="107">8</text><text x="88" y="164">4</text>
          <text x="96" y="238">0</text><text x="173" y="238">1</text><text x="241" y="238">2</text><text x="309" y="238">3</text><text x="377" y="238">4</text>
          <text x="216" y="265" fontWeight="bold">Time (s)</text>
          <text transform="translate(31 189) rotate(-90)" fontWeight="bold">Distance (m)</text>
        </g>
      </svg>
      <figcaption className="px-2 text-sm text-slate-700">A straight line rising from the origin represents steady speed.</figcaption>
    </figure>
  );

  if (slug === "science-circuit") return (
    <figure className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-3">
      <svg viewBox="0 0 460 235" role="img" aria-label="Closed circuit with one cell, a closed switch and a lamp, joined by wire." className="block w-full">
        <g stroke="#172554" strokeWidth="4" fill="none">
          <path d="M218 48H75V169H193 M239 48H385V169H242" />
          <path d="M218 25V72 M239 34V63 M193 169H204 M231 169H242" />
          <path d="M204 169H231" />
          <circle cx="385" cy="110" r="22" fill="#fef3c7" />
          <path d="M370 95L400 125 M400 95L370 125" />
        </g>
        <circle cx="204" cy="169" r="4" fill="#172554" /><circle cx="231" cy="169" r="4" fill="#172554" />
        <g fill="#0f172a" fontFamily="system-ui, sans-serif" fontSize="17" fontWeight="600">
          <text x="193" y="90">Cell</text><text x="176" y="37">+</text><text x="252" y="37">−</text>
          <text x="90" y="110">Wire</text><text x="306" y="117">Lamp</text>
          <text x="164" y="204">Closed switch</text>
        </g>
      </svg>
      <figcaption className="px-2 text-sm text-slate-700">Circuit symbols show how the parts connect. The closed switch completes the loop.</figcaption>
    </figure>
  );

  return null;
}
