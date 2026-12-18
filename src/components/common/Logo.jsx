export default function Logo({ light = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8'
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl'

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Custom SVG inspired by the ReadyRoute pin-with-cross brand mark */}
      <svg
        viewBox="0 0 40 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={iconSize}
        aria-hidden="true"
      >
        <path
          d="M20 2C10.0589 2 2 10.0589 2 20C2 31.5 16.2 41.2 18.9 42.9C19.57 43.33 20.43 43.33 21.1 42.9C23.8 41.2 38 31.5 38 20C38 10.0589 29.9411 2 20 2Z"
          fill="#D92D3F"
        />
        <circle cx="20" cy="19" r="11" fill="#FFFFFF" />
        <path
          d="M17.5 12.5H22.5V16.5H26.5V21.5H22.5V25.5H17.5V21.5H13.5V16.5H17.5V12.5Z"
          fill="#101C35"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${textSize} ${
            light ? 'text-white' : 'text-[#101C35]'
          }`}
        >
          Ready<span className="text-[#D92D3F]">Route</span>
        </span>
      </div>
    </div>
  )
}
