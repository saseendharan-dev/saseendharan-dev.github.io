// Drawn covers for the blog. All share a 400 x 250 canvas.
const paper = '#f3f1ec', ink = '#2b2b2b'
const Shadow = ({ d }) => <path d={d} fill="#000" opacity=".16" />

const art = {
  freight: ['#8fb7cf', (
    <>
      <rect y="178" width="400" height="72" fill="#3f7391" />
      <path d="M70 158H330L306 204H96Z" fill="#c8452f" />
      <path d="M284 158V112h34v46z" fill={paper} /><path d="M292 122h18v10h-18z" fill="#3f7391" />
      {[['#e2a23b', 88, 134], ['#2f5f7a', 136, 134], ['#4d8a5b', 184, 134], ['#c9c2b4', 232, 134], ['#4d8a5b', 112, 110], ['#e2a23b', 160, 110], ['#2f5f7a', 208, 110]].map(([c, x, y]) => <g key={x + '-' + y}><rect x={x} y={y} width="46" height="22" fill={c} /><path d={`M${x + 11} ${y}v22m12-22v22m12-22v22`} stroke="#000" opacity=".18" /></g>)}
      <path d="M0 196q25-10 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0V250H0Z" fill="#356582" />
      <g transform="translate(232 28) rotate(-10)" fill={paper}><path d="M0 24q4-10 18-10h70q14 2 18 9-4 7-18 8H14Q2 31 0 24Z" /><path d="M46 28 26 54h12l30-26zM50 15 38 0h10l20 15z" fill="#dcd8ce" /><path d="M6 18 0 2h9l12 13z" /></g>
    </>)],
  ticket: ['#d99a7c', (
    <g transform="rotate(-8 200 125)">
      <Shadow d="M82 82H334V194H82Z" />
      <path d="M70 68H322V108a16 16 0 0 0 0 32V180H70V140a16 16 0 0 0 0-32Z" fill={paper} />
      <path d="M246 72V176" stroke={ink} strokeDasharray="5 6" opacity=".35" />
      <path d="M100 100h92M100 118h120M100 136h70" stroke={ink} strokeWidth="5" opacity=".22" />
      <text x="284" y="133" textAnchor="middle" fontSize="28" fill={ink} fontFamily="Instrument Serif, serif" transform="rotate(90 284 124)">No. 60</text>
      <g transform="rotate(-9 160 146)"><rect x="98" y="124" width="122" height="42" fill="none" stroke="#2f7d4f" strokeWidth="4" rx="4" /><text x="159" y="154" textAnchor="middle" fontSize="27" fontWeight="700" fill="#2f7d4f" fontFamily="Fustat Variable, sans-serif">Solved</text></g>
    </g>)],
  route: ['#9fbf9a', (
    <>
      <path d="M52 190C120 190 90 70 168 70S220 180 282 160 320 74 352 62" fill="none" stroke="#000" opacity=".14" strokeWidth="16" transform="translate(4 9)" />
      <path d="M52 190C120 190 90 70 168 70S220 180 282 160 320 74 352 62" fill="none" stroke={paper} strokeWidth="14" />
      <path d="M52 190C120 190 90 70 168 70S220 180 282 160 320 74 352 62" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="8 8" opacity=".5" />
      {[[52, 190, '#c8452f', 'GET', -26], [168, 70, '#e2a23b', 'Controller', -26], [272, 163, '#2f5f7a', 'Service', 38], [352, 62, '#6a4c93', 'Data', -26]].map(([x, y, c, t, o]) => <g key={t}><circle cx={x} cy={y} r="17" fill={c} stroke={paper} strokeWidth="5" /><text x={x} y={y + o} textAnchor="middle" fontSize="17" fontWeight="600" fill={ink} fontFamily="Fustat Variable, sans-serif">{t}</text></g>)}
    </>)],
  error: ['#476a5b', (
    <>
      <g transform="rotate(-9 130 125)"><Shadow d="M72 52H202V214H72Z" /><path d="M62 42H192V204H62Z" fill="#dedad0" /><text x="127" y="122" textAnchor="middle" fontSize="60" fill="#c8452f" fontFamily="Instrument Serif, serif">500</text><path d="M84 146h86M84 160h66M84 174h78" stroke={ink} strokeWidth="4" opacity=".2" /></g>
      <g transform="rotate(6 268 130)"><Shadow d="M214 58H344V220H214Z" /><path d="M204 48H334V210H204Z" fill={paper} /><text x="269" y="90" textAnchor="middle" fontSize="20" fill={ink} fontFamily="Instrument Serif, serif">Order not found</text><path d="M226 116h86M226 130h66" stroke={ink} strokeWidth="4" opacity=".2" /><circle cx="269" cy="170" r="21" fill="#2f7d4f" /><path d="m259 170 7 8 14-16" fill="none" stroke="#fff" strokeWidth="5" /></g>
    </>)],
  query: ['#c4b59d', (
    <>
      <Shadow d="M62 66H280V214H62Z" /><path d="M52 54H270V202H52Z" fill={paper} /><path d="M52 54H270V82H52Z" fill="#336791" />
      {[104, 126, 148, 170, 192].map((y, i) => <path key={y} d={`M68 ${y - 4}h44m18 0h${50 + (i % 3) * 12}m${40 - (i % 3) * 12} 0h28`} stroke={i === 2 ? '#c8452f' : ink} strokeWidth="6" opacity={i === 2 ? 1 : .22} />)}
      <path d="m300 178 44 44" stroke="#5b4632" strokeWidth="16" strokeLinecap="round" /><circle cx="266" cy="142" r="50" fill="#fff" opacity=".35" /><circle cx="266" cy="142" r="50" fill="none" stroke={ink} strokeWidth="9" />
    </>)],
  services: ['#8a82b8', (
    <>
      <Shadow d="M54 78H164V198H54Z" /><rect x="44" y="66" width="110" height="120" rx="8" fill={paper} /><path d="M62 90h74M62 108h50M62 126h64M62 144h40" stroke={ink} strokeWidth="6" opacity=".22" />
      <path d="M172 126h34m-10-9 10 9-10 9" fill="none" stroke={paper} strokeWidth="5" />
      <path d="M256 90 316 90M256 90v76M316 90v76M256 166h60" stroke={paper} strokeWidth="4" strokeDasharray="6 6" />
      {[[232, 66, '#e2a23b'], [292, 66, '#c8452f'], [232, 142, '#2f7d4f'], [292, 142, '#2f5f7a']].map(([x, y, c]) => <g key={c}><rect x={x + 5} y={y + 7} width="50" height="50" rx="8" opacity=".16" /><rect x={x} y={y} width="50" height="50" rx="8" fill={c} /><path d={`M${x + 12} ${y + 20}h26m-26 11h16`} stroke="#fff" strokeWidth="4" opacity=".7" /></g>)}
    </>)],
}

export default function Cover({ name }) {
  const [bg, drawing] = art[name]
  return <svg className="cover" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="250" fill={bg} />{drawing}</svg>
}
