import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { Button } from './ui/button';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  const Icon = theme === 'dark' ? Sun : Moon;

  return (
    <Button
      variant="outline"
      size="icon"
      className="cursor-pointer rounded-full bg-surface"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <Icon />
    </Button>
  );
}
