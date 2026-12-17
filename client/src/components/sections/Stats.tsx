import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "@fontsource/poppins/latin-900.css";
import { FaGithub } from "react-icons/fa";
import "./rewind.css";
import { LEETCODE } from "@/data/leetCodeActivity";

// Viewports into the supplied 2304 × 1105 Rewind export. Keep the original
// activity cells and badge artwork without inferring daily submission counts.
function RewindArt({ box, className }: {
  box: [number, number, number, number];
  className: string;
}) {
  return (
    <svg aria-hidden="true" viewBox={box.join(" ")} className={className}>
      <image href="/codolio-rewind-2026.png" width="2304" height="1105" />
    </svg>
  );
}

const traits = ["Marathoner", "Weekender", "Practitioner", "Builder"];
const activity = [
  ["207", "active days"],
  ["48", "day streak"],
  ["Wed", "power day"],
];

export function Stats() {
  return (
    <section id="rewind" aria-labelledby="rewind-title" className="border-b border-border bg-white py-12 dark:bg-background md:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="rewind">
          <div className="rewind-heading">
            <h2 id="rewind-title">My 2026 in Code</h2>
            <a href="/codolio-rewind-2026.png" target="_blank" rel="noopener noreferrer"
              title="View original report" className="flex items-center gap-[0.32em]">
              <span>Cod<span className="text-[#fa7900] dark:text-orange-400">olio</span></span>
              <span className="sr-only">Rewind</span>
              <RewindArt box={[1858, 36, 259, 46]} className="w-[4.62em] dark:invert dark:mix-blend-screen" />
              2026
            </a>
          </div>

          <div className="rewind-grid">
            <div className="rewind-card rewind-profile text-[#5b3423] dark:text-[#ffdfc4]">
              <div className="flex items-center gap-[0.8em]">
                <RewindArt box={[75, 141, 134, 134]} className="size-[4.75em] shrink-0 rounded-full" />
                <div>
                  <h3 className="text-[1.14em] font-bold">Gopal Gupta</h3>
                  <p className="mt-[0.5em] text-[0.88em] text-[#864c39] dark:text-[#f5bc99]">2026 Rewind</p>
                </div>
              </div>
              <div>
                <h3 className="rewind-caption">Coding DNA</h3>
                <p className="my-[0.52em] inline-block rounded-[0.55em] bg-[#f87b00] px-[0.8em] py-[0.44em] font-black tracking-[0.09em] text-[#361b05] dark:bg-[#ff993b] dark:text-[#34200f]">M · W · P · B</p>
                <ul className="grid grid-cols-2 gap-x-1 gap-y-[0.5em] text-[0.93em]">
                  {traits.map(trait => (
                    <li key={trait}><b className="mr-[0.5em] font-black text-[#a34600] dark:text-orange-300">{trait[0]}</b>{trait}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="rewind-caption mb-[0.4em]">Connected platforms</h3>
                <a href={LEETCODE.profile} target="_blank" rel="noopener noreferrer"
                  aria-label="Eight connected platforms. View LeetCode profile" className="block w-[83%] rounded-lg">
                  <RewindArt box={[78, 582, 526, 59]} className="w-full rounded-lg dark:bg-[#ffddbd] dark:p-1" />
                </a>
              </div>
              <div className="rewind-score">
                <p className="rewind-number text-[#bc5400] dark:text-[#ffa355]">710</p>
                <p className="font-bold">Codolio C-Score</p>
              </div>
            </div>

            <div className="rewind-card rewind-activity bg-white text-[#705c51] dark:bg-[#1e3029] dark:text-[#d7eddf]">
              <dl className="grid grid-cols-3 text-center">
                {activity.map(([value, label]) => (
                  <div key={label} className="flex flex-col-reverse gap-[0.25em]">
                    <dt>{label}</dt>
                    <dd className={`rewind-number ${value === "Wed" ? "text-[#199c91] dark:text-[#64ded1]" : "text-[#3a8c53] dark:text-[#85df9c]"}`}>{value}</dd>
                  </div>
                ))}
              </dl>
              <RewindArt box={[833, 295, 890, 121]} className="w-full dark:[filter:invert(1)_hue-rotate(180deg)_brightness(1.65)] dark:mix-blend-screen" />
            </div>

            <div className="rewind-card rewind-peak bg-[#e5f5e9] text-[#365c41] dark:bg-[#213c2c] dark:text-[#cef2d6]">
              <h3>Peak day</h3>
              <div>
                <p className="rewind-number mb-[0.12em] text-[#388b51] dark:text-[#84e59e]">APR 6</p>
                <p>43 submissions</p>
              </div>
            </div>

            <a href="https://github.com/gopaljilab" target="_blank" rel="noopener noreferrer"
              className="rewind-card rewind-github bg-[#dcf5f2] text-[#255f5a] dark:bg-[#153936] dark:text-[#c0f4ed]">
              <span className="flex items-center gap-[0.4em]"><FaGithub className="text-[#202321] dark:text-white" aria-hidden="true" /> GitHub · Builder</span>
              <strong className="rewind-number text-[#11877d] dark:text-[#55e0cf]">1,300</strong>
              <span>contributions</span>
            </a>

            <div className="rewind-details">
              <div className="rewind-card bg-[#fff3c7] text-[#564424] dark:bg-[#423719] dark:text-[#ffe7ae]">
                <h3>Codolio Rank</h3>
                <p><strong className="rewind-number mb-[0.18em] text-[2em] text-[#996505] dark:text-[#ffce5d]">Top 22%</strong>
                  <span className="block text-[0.93em] leading-tight">#1 at Bangalore Technological Institute - [BTI]</span>
                </p>
              </div>
              <div className="rewind-card bg-[#fff3f0] text-[#734236] dark:bg-[#422b29] dark:text-[#ffd5cd]">
                <h3 className="flex items-center justify-between">#1 Platform <FaGithub aria-hidden="true" className="text-[2em] text-black dark:text-white" /></h3>
                <p><strong className="rewind-number mb-[0.25em] text-[1.28em] text-[#b64125] dark:text-[#ff957b]">GitHub</strong>1,300<br /> contributions</p>
              </div>
              <div className="rewind-card bg-[#fff6df] text-[#7e5120] dark:bg-[#3c3222] dark:text-[#ffe1a8]">
                <h3>1 badge</h3>
                <RewindArt box={[1592, 951, 78, 84]} className="rewind-badge w-[2.8em]" />
              </div>
              <div className="rewind-card bg-[#edf9f6] text-[#295956] dark:bg-[#223d39] dark:text-[#c4f3ed]">
                <h3>Personality</h3>
                <p><strong className="rewind-number mb-[0.25em] text-[1.28em] text-[#09756d] dark:text-[#62dfce]">Architect</strong>DEV · BUILD</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
