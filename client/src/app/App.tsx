import '@/shared/styles/global.css';
import { useTheme } from '@/features/theme/useTheme';

export default function App() {
  const { theme, setTheme } = useTheme();

  return (
    <div className='w-4xl card mx-auto'>
      <button
        className="btn btn-secondary"
        onClick={() =>
          setTheme(theme === "dark" ? "light" : "dark")
        }
      >
        Switch to {theme === "dark" ? "light" : "dark"}
      </button>
    </div>
  )
}