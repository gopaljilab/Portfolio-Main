import { useId } from "react";
import type { MascotId } from "./skillsData";

const ink = "#151113", paper = "#fff7e5", lime = "#bafa00", violet = "#c9b2ee";

function Smile({ x = 90, y = 90, closed = false, glasses = false }) {
  return <g transform={`translate(${x} ${y})`} fill={ink} strokeWidth="2.6">
    {glasses ? <path d="M-37-8H37Q33 14 18 8Q6 5 4-4H-4Q-9 12-23 9Q-34 8-37-8Z" /> :
      closed ? <path d="M-23-5q1 15 12 5M10-4q5 13 12 0" fill="none" /> :
      [-14,14].map(cx => <g key={cx}><ellipse cx={cx} rx="4.3" ry="7" /><circle cx={cx-1} cy="-3" r="2" fill={paper} stroke="none"/></g>)}
    <path d="M-7 10q7 9 15 0" fill="none"/>
    {glasses && <path d="M-26-4l-4 4m9-4-5 6M24-4l-4 4" stroke={paper} strokeWidth="1.6"/>}
  </g>;
}

function Glove({ x, y, angle = 0, wave = false }: { x: number; y: number; angle?: number; wave?: boolean }) {
  return <g transform={`translate(${x} ${y}) rotate(${angle})`} fill={paper} strokeWidth="2.5">
    <path d={wave ? "M-9 7Q-18 3-17-6Q-14-11-8-3L-11-18Q-10-25-5-22L0-11L3-23Q9-27 10-21L8-9Q18-14 15-3L9 8Z" :
      "M-10 7Q-18 0-13-9Q-11-13-7-11Q-4-18 2-14Q9-17 11-10Q17-8 13 0L8 8Z"}/>
    <path d="M-11-2q9-8 14 0l-5 3m-5-11 1 4m7-7v5m7-3-1 5" fill="none" strokeWidth="1.7"/>
    <rect x="-10" y="6" width="20" height="6" rx="3"/>
  </g>;
}

function Shoes({ dots }: { dots: string }) {
  return <>{[false,true].map(right => <g key={String(right)} transform={right ? "translate(180 0) scale(-1 1)" : undefined}>
    <path d="M75 110Q58 130 66 147" strokeWidth="11" fill="none"/>
    <path d="M68 127l-2 7" stroke={paper} strokeWidth="1.5"/>
    <g fill={paper} strokeWidth="2.7">
      <path d="M55 139q10-8 19-2l2 9-19 1Z"/>
      <path d="M75 145Q83 163 68 164L38 163Q25 158 35 147Q43 136 55 142L59 145Q65 141 75 145Z"/>
      <path fill={dots} d="M35 158Q56 158 76 149L77 159Q69 170 35 162Z"/>
      <path d="M36 157Q54 161 76 154M52 143l-3 5m9-3-3 5" strokeWidth="1.8" fill="none"/>
    </g>
  </g>)}</>;
}

function Body({ id, dots }: { id: MascotId; dots: string }) {
  switch (id) {
    case "react":
      return <>
        {[0,60,120].map(angle => <g key={angle} transform={`rotate(${angle} 90 84)`} fill="none">
          <ellipse cx="90" cy="84" rx="24" ry="63" strokeWidth="12"/>
          <ellipse cx="90" cy="84" rx="24" ry="63" stroke={lime} strokeWidth="6"/>
        </g>)}
        <circle cx="90" cy="84" r="22" fill={ink}/>
        <g fill={paper} stroke="none"><ellipse cx="82" cy="81" rx="5" ry="8"/><ellipse cx="98" cy="81" rx="5" ry="8"/></g>
        <path d="M83 82v3m16-3v3M85 95q5 5 11 0" stroke={paper} fill="none"/>
        <path d="M83 82v3m16-3v3" strokeWidth="5"/>
      </>;
    case "js":
      return <g transform="rotate(-3 90 80)">
        <path d="M42 30H134L146 41V129L130 135H48Z" fill={dots}/>
        <rect x="38" y="30" width="96" height="98" rx="9" fill={paper}/>
        <path d="M39 49H133V38Q132 30 123 30H47Q38 30 39 40Z" fill={violet}/>
        {[48,59,70,114,124].map(x => <circle key={x} cx={x} cy="40" r="3" fill={x>100?lime:paper} strokeWidth="2"/>)}
        <rect x="52" y="57" width="68" height="58" rx="5" fill={lime}/>
        <text x="86" y="101" fontSize="44">JS</text>
        <path d="M65 121h42"/>
      </g>;
    case "ts":
      return <>
        <path d="M90 19L145 35Q146 110 90 139Q34 113 35 35Z" fill={paper}/>
        <path d="M90 19L35 35Q34 110 90 139Z" fill={dots}/>
        <path d="M90 30L134 43Q132 104 90 127Q47 105 46 43Z" fill={ink}/>
        <path d="M53 51L88 40" stroke={paper} strokeWidth="2"/>
        <text x="90" y="92" fontSize="43" fill={lime}>TS</text>
      </>;
    case "wind":
      return <g transform="rotate(-9 90 80)">
        <path d="M29 59Q49 4 102 35Q133 54 159 31Q139 83 96 65Q57 44 29 59ZM18 112Q41 63 91 92Q133 114 154 85Q136 147 83 119Q44 99 18 112Z" fill={lime}/>
        <path d="M44 47Q70 33 102 54T149 45Q134 82 90 62Q60 46 44 47M40 101Q68 91 89 109T144 104Q121 138 86 119Z" fill={dots} stroke="none"/>
        <Smile y={73} glasses/>
      </g>;
    case "java":
      return <g transform="rotate(-7 90 100)">
        <path d="M128 82C168 58 170 109 127 112L126 102C153 98 157 78 130 93Z" fill={paper}/>
        <path d="M32 119Q89 107 144 121Q141 140 87 140T32 119Z" fill={paper}/>
        <path d="M44 76Q45 134 90 129Q133 129 136 76Z" fill={paper}/>
        <path d="M46 84Q57 124 113 122Q52 149 46 84" fill={dots} stroke="none"/>
        <ellipse cx="90" cy="76" rx="46" ry="10" fill={paper}/>
        <ellipse cx="90" cy="78" rx="37" ry="5" fill={ink}/>
        <path d="M78 79C92 62 48 49 81 30Q97 23 89 10C129 30 77 41 89 58Q98 73 78 79ZM96 75C108 60 83 54 112 38Q117 54 109 60Q110 75 96 75Z" fill={lime}/>
        <Smile y={99} closed/>
      </g>;
    case "spring":
      return <>
        <path d="M62 26H118L147 77L119 128H61L33 77Z" fill={lime}/>
        <path d="M35 77l36 40h52l-5 11H61Z" fill={dots} stroke="none"/>
        <path d="M74 103Q42 63 94 53Q115 49 117 39Q141 117 74 103Z" fill={paper}/>
        <path d="M55 124Q77 92 110 63Q85 95 81 102L69 108Z" fill={ink} strokeWidth="2"/>
      </>;
    case "api":
    case "aws":
      return <>
        <path d="M47 108C1 100 20 48 54 55C60 6 125 10 130 53C170 47 176 108 135 108Z" fill={paper}/>
        <path d="M25 65Q19 90 50 96H131Q155 95 157 76Q169 110 127 107H45Q16 105 25 65" fill={dots} stroke="none"/>
        <text x="90" y="84" fontSize="35">{id==="api"?"API":"AWS"}</text>
        {id==="api" ? <g fill={lime}>
          <path d="M66 104h13v20h8l-15 17-15-17h9Z"/>
          <path d="M102 139h13v-20h8l-15-17-15 17h9Z"/>
        </g> : <><ellipse cx="90" cy="112" rx="44" ry="25" fill={violet}/><Smile y={107} glasses/></>}
      </>;
    case "postgres":
      return <>
        {[false,true].map(right => <g key={String(right)} transform={right?"translate(180 0) scale(-1 1)":undefined}>
          <path d="M74 49C22 2 3 66 29 105Q51 139 73 91Z" fill={violet}/>
          <path d="M60 51Q12 25 32 89T65 79Z" fill={dots} strokeWidth="2"/>
        </g>)}
        <path d="M54 83Q27 26 91 26Q152 28 125 86L106 111L73 109Z" fill={violet}/>
        <path d="M63 83q-1 20-14 26 22 3 28-18m39-8q1 20 14 26-22 3-28-18" fill={paper}/>
        <path d="M75 78Q77 151 113 130Q131 119 115 112Q94 132 103 79" fill={violet}/>
        <path d="M78 94l10 2m-7 7 10 2m-6 7 9 1M61 61l8-4m40 0 8 4" strokeWidth="2"/>
        <ellipse cx="66" cy="72" rx="3" ry="6"/><ellipse cx="112" cy="72" rx="3" ry="6"/>
      </>;
    case "sql":
      return <>
        {[86,57,28].map(y => <g key={y} transform={`translate(0 ${y})`}>
          <path d="M47 12V37C47 56 133 56 133 37V12" fill={violet}/>
          <path d="M47 14V37Q48 47 68 47V17" fill={dots} stroke="none"/>
          <ellipse cx="90" cy="12" rx="43" ry="12" fill={y===28?violet:lime}/>
        </g>)}
        <Smile y={63}/>
        <g transform="rotate(12 130 92)">
          <path d="M112 79h36v49h-36Z" fill={paper}/>
          <path d="M120 90h20m-20 8h12m-12 9h19m-19 9h15" strokeWidth="2"/>
        </g>
      </>;
    case "docker":
      return <>
        {[0,1,2,3,4,5,6].map((i) => <g key={i} transform={`translate(${[23,46,69,92,46,69,69][i]} ${i<4?70:i<6?48:26})`}>
          <rect width="23" height="22" rx="2" fill={lime}/><path d="M8 9v5m6-5v5" strokeWidth="2"/>
        </g>)}
        <path d="M17 91H109Q137 87 132 70Q120 48 137 49L149 61Q178 42 167 70Q161 82 147 81Q127 145 73 142Q21 139 17 91Z" fill={violet}/>
        <path d="M25 116Q93 151 139 96Q115 142 72 142Q41 138 25 116Z" fill={paper}/>
        <circle cx="53" cy="105" r="4"/><path d="M42 113q6 8 14 0M18 151q10 10 23 0 12 10 26 0 12 10 24 0 11 10 24 0 12 10 24 0 12 10 20 0" fill="none"/>
      </>;
    case "git":
      return <>
        <path d="M69 96Q34 136 94 137Q139 134 109 96Z"/>
        <path d="M44 55L42 21Q60 23 74 37Q88 34 106 37Q124 22 138 21L136 55Q168 107 90 108Q13 106 44 55Z"/>
        <path d="M90 66C53 37 35 99 90 99S126 39 90 66Z" fill={paper}/>
        <Smile y={77}/>
        <path d="M26 113L81 119Q119 121 151 95M82 119Q113 124 139 140" stroke={lime} strokeWidth="5" fill="none"/>
        {[[26,113],[81,119],[151,95],[139,140]].map(([cx,cy])=><circle key={cx} cx={cx} cy={cy} r="7" fill={lime}/>)}
      </>;
  }
}

export function SkillMascot({ id, label }: { id: MascotId; label?: string }) {
  const pattern = useId();
  const dots = `url(#${pattern})`;
  const wave = id==="wind" || id==="js";
  const raised = wave || id==="java";
  return (
    <svg className="arc-mascot" viewBox="0 0 180 180" role={label ? "img" : undefined}
      aria-label={label} aria-hidden={!label} stroke={ink} fill={ink} strokeWidth="3.3" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <pattern id={pattern} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
          <circle cx="1" cy="1" r="1.05" stroke="none"/>
        </pattern>
      </defs>
      {id!=="docker" && <>
        <Shoes dots={dots}/>
        {id!=="postgres" && <g>
          <path d={wave?"M58 97Q19 109 18 73":"M59 85Q17 81 21 110"} fill="none" strokeWidth="7"/>
          <path d={raised?"M119 97Q161 110 161 66":"M121 85Q163 81 159 110"} fill="none" strokeWidth="7"/>
          <Glove x={20} y={wave?68:117} angle={wave?-16:195} wave={wave}/>
          <Glove x={159} y={raised?59:117} angle={raised?16:166} wave={wave}/>
        </g>}
      </>}
      <Body id={id} dots={dots}/>
    </svg>
  );
}
