import { ThemeProvider } from '../ThemeProvider';
import ThemeToggle from '../ThemeToggle';

export default function ThemeToggleExample() {
  return (
    <ThemeProvider>
      <div className="p-4 flex gap-4 items-center">
        <span>Theme Toggle:</span>
        <ThemeToggle />
      </div>
    </ThemeProvider>
  );
}