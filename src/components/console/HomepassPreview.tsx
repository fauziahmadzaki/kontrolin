import { consoleStyles as c } from './consoleClasses'

const ROADS = [
  { d: 'M-20 96 C 80 76 152 112 248 88 S 400 48 480 72', width: 14 },
  { d: 'M170 -20 C 150 64 194 142 174 226 S 142 310 154 350', width: 11 },
  { d: 'M-20 250 C 106 214 250 270 480 204', width: 14 },
  { d: 'M336 -20 C 310 80 354 164 326 350', width: 9 },
  { d: 'M244 -20 C 248 50 292 96 286 178', width: 6 },
]

const BLOCKS = [
  'M22 24h86l12 48-74 20-34-26z',
  'M138 18h74l18 34-56 28-42-22z',
  'M370 22h72l10 36-58 14-38-22z',
  'M22 132l70-20 34 28-22 44-70 6-22-30z',
  'M268 118l52-16 22 52-48 28-42-30z',
  'M372 104l68-22 28 44-48 28-56-16z',
  'M30 268l64-18 32 26-14 42-74 2-18-28z',
  'M188 266l64-22 34 30-18 42-72 4-22-30z',
  'M356 246l64-22 34 34-24 50-68 0-20-34z',
]

const PARKS = [
  'M74 52l28-6 8 26-28 10z',
  'M286 200l34-12 12 26-34 16z',
  'M404 34l32-8 10 22-34 10z',
]

const CONNECTED: Array<[number, number]> = [
  // Cluster A — top left
  [42, 48], [54, 44], [66, 52], [78, 46], [90, 54], [48, 62], [60, 66],
  [72, 60], [84, 68], [96, 64], [42, 74],
  // Cluster B — top centre
  [196, 40], [208, 36], [220, 44], [232, 38], [244, 46], [202, 54],
  [214, 58], [226, 52], [238, 58],
  // Cluster C — top right
  [366, 36], [378, 32], [390, 40], [402, 34], [414, 42], [426, 36],
  [362, 88], [374, 84], [386, 92], [398, 86], [410, 94],
  // Cluster D — left middle
  [42, 136], [54, 132], [66, 140], [78, 134], [90, 142], [48, 150],
  [60, 156], [72, 150], [84, 158], [96, 152], [54, 172], [66, 178],
  [42, 186],
  // Cluster E — centre (served by ODP-KLT-01)
  [198, 126], [210, 120], [222, 128], [234, 122], [246, 130], [204, 140],
  [242, 148], [254, 140], [210, 164], [238, 164], [200, 184], [214, 190],
  [230, 184], [246, 190], [258, 180],
  // Cluster F — right middle
  [366, 150], [378, 144], [390, 152], [402, 146], [414, 154], [426, 148],
  [372, 164], [384, 170], [396, 162], [408, 170], [420, 164], [432, 172],
  // Cluster G — bottom left
  [40, 266], [52, 262], [64, 270], [76, 264], [88, 272], [46, 282],
  [58, 288], [70, 282], [82, 290], [94, 284], [52, 300], [66, 306], [80, 300],
  // Cluster H — bottom centre (served by ODP-KLT-02)
  [200, 276], [212, 270], [224, 278], [236, 272], [248, 280], [260, 274],
  [206, 290], [218, 296], [230, 290], [242, 298], [254, 292], [266, 286],
  [236, 312],
  // Cluster I — bottom right
  [354, 254], [366, 248], [378, 256], [390, 250], [402, 258], [414, 252],
  [426, 260], [360, 270], [372, 276], [384, 268], [396, 276], [408, 270],
  [420, 278], [432, 272], [372, 294], [386, 300], [398, 292], [410, 300],
  [424, 294],
]

const PASSED: Array<[number, number]> = [
  // Cluster A
  [102, 48], [102, 66], [52, 78], [68, 78], [84, 80], [34, 36],
  // Cluster B
  [190, 64], [206, 68], [222, 66], [240, 72], [250, 40], [184, 34],
  // Cluster C
  [352, 46], [340, 58], [422, 90], [434, 84], [430, 102], [442, 68],
  // Cluster D
  [108, 128], [120, 138], [108, 162], [120, 172], [78, 170], [92, 176],
  [60, 190], [76, 192], [102, 188], [122, 158], [30, 156],
  // Cluster E
  [262, 114], [270, 130], [266, 148], [242, 204], [222, 206], [200, 204],
  [184, 150], [184, 178],
  // Cluster F
  [360, 182], [374, 186], [388, 182], [402, 188], [418, 182], [434, 188],
  // Cluster G
  [100, 268], [108, 280], [96, 298], [108, 302], [38, 302], [112, 260],
  // Cluster H
  [270, 272], [280, 288], [264, 304], [192, 280], [188, 302], [250, 312],
  // Cluster I
  [442, 260], [352, 286], [360, 300], [440, 286], [374, 312], [392, 314],
  [444, 276],
]

const NODES = [
  {
    name: 'ODP-KLT-01',
    x: 186,
    y: 112,
    labelX: 194,
    labelY: 100,
    links: [
      [198, 126],
      [210, 120],
      [204, 140],
    ] as Array<[number, number]>,
    selected: false,
  },
  {
    name: 'ODP-KLT-02',
    x: 270,
    y: 268,
    labelX: 278,
    labelY: 256,
    links: [
      [266, 286],
      [260, 274],
      [254, 292],
      [280, 288],
    ] as Array<[number, number]>,
    selected: true,
  },
  {
    name: 'ODP-KLT-03',
    x: 346,
    y: 124,
    labelX: 354,
    labelY: 112,
    links: [
      [366, 150],
      [360, 182],
      [362, 88],
    ] as Array<[number, number]>,
    selected: false,
  },
  {
    name: 'ODP-KLT-04',
    x: 130,
    y: 204,
    labelX: 138,
    labelY: 192,
    links: [
      [120, 172],
      [122, 158],
      [108, 188],
    ] as Array<[number, number]>,
    selected: false,
  },
]

const ODP_CAPACITY = [
  { name: 'ODP-KLT-01', used: 14, total: 16, tone: 'blue' },
  { name: 'ODP-KLT-02', used: 9, total: 16, tone: 'blue', selected: true },
  { name: 'ODP-KLT-03', used: 15, total: 16, tone: 'warning' },
]

export function HomepassPreview() {
  return (
    <div className="space-y-3">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className={c.label}>Peta jaringan · Area Klaten</p>
          <h3 className={`${c.heading} mt-1`}>Homepass Manager</h3>
        </div>
        <span className={c.chip}>4 ODP aktif</span>
      </header>

      <div className="grid gap-3 md:grid-cols-[1.22fr_1fr]">
        <div className={`${c.card} relative h-[240px] overflow-hidden sm:h-[280px] md:h-auto md:min-h-[340px]`}>
          <svg
            viewBox="0 0 460 330"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label="Peta sebaran homepass Klaten: 48.210 rumah terlewati, 21.884 terhubung, dengan empat titik ODP."
          >
            <rect width="460" height="330" fill="#e8e9e3" />

            <g fill="#dfe0d9">
              {BLOCKS.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <g fill="#d3dfcd">
              {PARKS.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>

            <g fill="none" strokeLinecap="round">
              {ROADS.map((road) => (
                <path
                  key={`edge-${road.d}`}
                  d={road.d}
                  stroke="#d2d3cc"
                  strokeWidth={road.width}
                />
              ))}
              {ROADS.map((road) => (
                <path
                  key={`road-${road.d}`}
                  d={road.d}
                  stroke="#fbfbf8"
                  strokeWidth={road.width - 3.5}
                />
              ))}
            </g>

            {/* Coverage dots — passed homes */}
            <g>
              {PASSED.map(([x, y], index) => (
                <circle
                  key={`passed-${index}`}
                  cx={x}
                  cy={y}
                  r="2.2"
                  fill="#fbfbfa"
                  stroke="#8f96a3"
                  strokeWidth="0.9"
                />
              ))}
            </g>

            {/* Coverage dots — connected homes */}
            <g>
              {CONNECTED.map(([x, y], index) => (
                <circle
                  key={`connected-${index}`}
                  cx={x}
                  cy={y}
                  r="2.3"
                  fill="#2e63f6"
                  opacity="0.9"
                />
              ))}
            </g>

            {/* Feeder links */}
            <g fill="none" stroke="#2e63f6" strokeLinecap="round">
              {NODES.map((node) =>
                node.links.map(([x, y]) => (
                  <path
                    key={`${node.name}-${x}-${y}`}
                    d={`M${node.x} ${node.y} L${x} ${y}`}
                    strokeWidth={node.selected ? 1.1 : 0.8}
                    strokeDasharray="3 3"
                    opacity={node.selected ? 0.65 : 0.3}
                  />
                )),
              )}
            </g>

            {/* ODP nodes */}
            {NODES.map((node) => (
              <g key={node.name}>
                {node.selected ? (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="13"
                    fill="none"
                    stroke="#2e63f6"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                ) : null}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="5.4"
                  fill={node.selected ? '#2e63f6' : '#fbfbfa'}
                  stroke={node.selected ? '#fbfbfa' : '#2e63f6'}
                  strokeWidth="2"
                />
                {!node.selected ? (
                  <circle cx={node.x} cy={node.y} r="1.6" fill="#2e63f6" />
                ) : null}

                <g transform={`translate(${node.labelX} ${node.labelY})`}>
                  <rect
                    width="56"
                    height="16"
                    rx="4"
                    fill={node.selected ? '#2e63f6' : '#0b0c0e'}
                    opacity={node.selected ? 1 : 0.9}
                  />
                  <text
                    x="5"
                    y="10.8"
                    fill="#ffffff"
                    fontSize="6.8"
                    fontFamily="'Geist Mono Variable', ui-monospace, monospace"
                    fontWeight="500"
                    letterSpacing="0.02em"
                  >
                    {node.name}
                  </text>
                </g>
              </g>
            ))}
          </svg>

          {/* Legend */}
          <div className="absolute top-3 left-3 flex items-center gap-3 rounded-md border border-[#dfdfda] bg-surface/92 px-2.5 py-1.5 font-mono text-[8.5px] text-[#555960] shadow-sm backdrop-blur-sm">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="size-1.5 rounded-full bg-signal"
                aria-hidden="true"
              />
              Terhubung
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="size-1.5 rounded-full border border-[#8f96a3] bg-white"
                aria-hidden="true"
              />
              Terlewati
            </span>
          </div>

          {/* Selected ODP callout */}
          <div className="absolute bottom-3 left-3 hidden rounded-md border border-[#dfdfda] bg-surface/95 px-2.5 py-2 shadow-sm backdrop-blur-sm sm:block">
            <p className="font-mono text-[8.5px] font-medium tracking-[0.04em] text-ink">
              ODP-KLT-02
            </p>
            <p className="mt-0.5 text-[9.5px] text-[#5f6269]">
              9 dari 16 port terpakai · Peluang 7 pasang
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-1 md:gap-3">
            <div className={`${c.card} p-3`}>
              <p className={c.label}>Rumah terlewati</p>
              <p className="mt-2 text-[17px] leading-none font-semibold tracking-[-0.035em] text-ink tabular-nums">
                48.210
              </p>
              <p className="mt-2 text-[9.5px] leading-[1.35] text-[#63666d]">
                <span className="font-medium text-success">+6,4%</span> tahun
                ini
              </p>
            </div>

            <div className={`${c.card} p-3`}>
              <div className="flex items-center justify-between gap-2">
                <p className={c.label}>Terhubung</p>
                <span className="font-mono text-[9px] font-medium text-signal-deep">
                  45,4%
                </span>
              </div>
              <p className="mt-2 text-[17px] leading-none font-semibold tracking-[-0.035em] text-ink tabular-nums">
                21.884
              </p>
              <div className={`${c.progress} mt-2.5`}>
                <span className={c.progressBar} style={{ width: '45.4%' }} />
              </div>
              <p className="mt-1.5 text-[9.5px] leading-[1.35] text-[#63666d]">
                9.120 prospek siap ditawarkan
              </p>
            </div>
          </div>

          <div className={`${c.card} flex-1 p-3`}>
            <div className="flex items-center justify-between gap-2">
              <p className={c.label}>Kapasitas ODP</p>
              <span className="font-mono text-[8.5px] text-[#686b72]">
                Port terpakai
              </span>
            </div>
            <div className="mt-3 space-y-2.5">
              {ODP_CAPACITY.map((odp) => {
                const percent = Math.round((odp.used / odp.total) * 100)
                return (
                  <div
                    key={odp.name}
                    className={
                      odp.selected
                        ? '-mx-1.5 rounded-[6px] bg-signal-soft/60 px-1.5 py-1'
                        : 'px-0 py-1'
                    }
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[9px] font-medium tracking-[0.02em] text-[#3f4248]">
                        {odp.name}
                      </span>
                      <span className="font-mono text-[8.5px] text-[#63666d] tabular-nums">
                        {odp.used}/{odp.total}
                      </span>
                    </div>
                    <div className={`${c.progress} mt-1.5`}>
                      <span
                        className={`block h-full rounded-full ${
                          odp.tone === 'warning' ? 'bg-warning' : 'bg-signal'
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
