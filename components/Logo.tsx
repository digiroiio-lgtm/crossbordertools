/** YourGrowthTools logo: the mark (magnifier + growth bars) and the wordmark.
 *  `dark` swaps the navy bar and text to white for navy backgrounds. */
export function Logo({ dark = false, large = false, className = "" }: { dark?: boolean; large?: boolean; className?: string }) {
  const navy = dark ? "#ffffff" : "#0f1b39";
  const overlap = dark ? "#c6ecc2" : "#0a142e";
  const id = dark ? "lgd" : "lgl";
  return (
    <span className={`inline-flex items-center ${large ? "gap-2.5" : "gap-2"} ${className}`}>
      <svg viewBox="60 76 440 422" aria-hidden className={`${large ? "h-8 min-[360px]:h-9 min-[400px]:h-10 sm:h-12" : "h-9"} w-auto shrink-0`}>
        <defs>
          <circle id={`${id}c`} cx="190" cy="370" r="84" />
          <rect id={`${id}g`} x="218" y="188" width="167" height="264" rx="83" />
          <path id={`${id}n`} d="M330 452V163a83 83 0 0 1 166 0v229a60 60 0 0 1-60 60z" />
          <clipPath id={`${id}kc`}><use href={`#${id}c`} /></clipPath>
          <clipPath id={`${id}kg`}><use href={`#${id}g`} /></clipPath>
        </defs>
        <path d="M136 424 78 480" stroke="#9fff0e" strokeWidth="27" strokeLinecap="round" />
        <use href={`#${id}c`} fill="#9fff0e" />
        <use href={`#${id}g`} fill="#2eb426" />
        <use href={`#${id}g`} fill="#167f08" clipPath={`url(#${id}kc)`} />
        <use href={`#${id}n`} fill={navy} />
        <use href={`#${id}n`} fill={overlap} clipPath={`url(#${id}kg)`} />
      </svg>
      <span className={`whitespace-nowrap ${large ? "text-[1rem] min-[360px]:text-[1.1rem] min-[400px]:text-[1.25rem] sm:text-[1.6rem]" : "text-[1.2rem]"} font-semibold leading-none tracking-tight ${dark ? "text-white" : "text-[#0f1b39]"}`}>
        Your <span className="font-extrabold">Growth</span> Tools
      </span>
    </span>
  );
}
