import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Check, ChevronDown, type LucideIcon } from 'lucide-react';

interface ScopeDropdownProps {
  icon: LucideIcon;
  allLabel: string;
  options: string[];
  value: string | null;
  onChange: (value: string | null) => void;
}

// Radix radio values are strings, so "all" needs one that no repo or group can be named
const ALL = '';

const itemClass =
  'flex cursor-pointer items-center justify-between gap-4 rounded-md px-2 py-1.5 text-sm outline-none data-[highlighted]:bg-interactive';

export function ScopeDropdown({
  icon: Icon,
  allLabel,
  options,
  value,
  onChange,
}: ScopeDropdownProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="flex h-9 max-w-[220px] cursor-pointer items-center gap-2 rounded-full border bg-surface px-3 text-sm font-medium text-ink-muted outline-none hover:bg-interactive focus-visible:ring-2 focus-visible:ring-focus">
        <Icon className="size-4 shrink-0" />
        <span className="truncate">{value ?? allLabel}</span>
        <ChevronDown className="size-4 shrink-0" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="start"
          sideOffset={4}
          className="z-50 max-h-80 min-w-[220px] overflow-y-auto rounded-lg border bg-surface p-1 text-ink shadow-lg"
        >
          <DropdownMenu.RadioGroup
            value={value ?? ALL}
            onValueChange={(next) => onChange(next === ALL ? null : next)}
          >
            {[ALL, ...options].map((option) => (
              <DropdownMenu.RadioItem key={option} value={option} className={itemClass}>
                {option === ALL ? allLabel : option}
                <DropdownMenu.ItemIndicator>
                  <Check className="size-4" />
                </DropdownMenu.ItemIndicator>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
