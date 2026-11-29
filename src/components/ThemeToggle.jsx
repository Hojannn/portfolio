import useTheme from '../hooks/useTheme.js'

// Pill toggle from the Figma "Theme Toggle" component: the knob sits under
// the sun in light mode and slides under the moon in dark mode.
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="press relative h-[38px] w-[76px] shrink-0 cursor-pointer rounded-full border border-subtle"
    >
      <span
        className={`absolute top-[3px] left-[3px] size-[30px] rounded-full bg-fg transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isDark ? 'translate-x-[38px]' : ''
        }`}
      />
      <svg
        className={`absolute top-[10px] left-[10px] size-4 transition-colors ${isDark ? 'text-muted' : 'text-bg'}`}
        viewBox="11 11 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21.6667 19C21.6667 20.4728 20.4728 21.6667 19 21.6667C17.5272 21.6667 16.3333 20.4728 16.3333 19C16.3333 17.5272 17.5272 16.3333 19 16.3333C20.4728 16.3333 21.6667 17.5272 21.6667 19Z" />
        <path d="M19 12.3333V13.6667M19 24.3333V25.6667M14.2867 14.2867L15.2267 15.2267M22.7733 22.7733L23.7133 23.7133M12.3333 19H13.6667M24.3333 19H25.6667M15.2267 22.7733L14.2867 23.7133M23.7133 14.2867L22.7733 15.2267" />
      </svg>
      <svg
        className={`absolute top-[10px] left-[48px] size-4 transition-colors ${isDark ? 'text-bg' : 'text-muted'}`}
        viewBox="49 11 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M57 13C56.2043 13.7956 55.7574 14.8748 55.7574 16C55.7574 17.1252 56.2043 18.2044 57 19C57.7956 19.7956 58.8748 20.2426 60 20.2426C61.1252 20.2426 62.2043 19.7956 63 19C63 20.1867 62.6481 21.3467 61.9888 22.3334C61.3295 23.3201 60.3925 24.0892 59.2961 24.5433C58.1997 24.9974 56.9933 25.1162 55.8295 24.8847C54.6656 24.6532 53.5965 24.0818 52.7574 23.2426C51.9182 22.4035 51.3468 21.3344 51.1153 20.1705C50.8838 19.0067 51.0026 17.8003 51.4567 16.7039C51.9108 15.6075 52.6799 14.6705 53.6666 14.0112C54.6533 13.3519 55.8133 13 57 13Z" />
      </svg>
    </button>
  )
}
