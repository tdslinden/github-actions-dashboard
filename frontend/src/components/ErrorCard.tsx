import { XCircle } from 'lucide-react';
import { Card } from './ui/card';

interface ErrorCardProps {
  message: string;
}

export function ErrorCard({ message }: ErrorCardProps) {
  return (
    <Card role="alert" className="mb-8 flex w-fit items-center gap-2 px-4 py-3 text-sm shadow-none">
      <XCircle className="size-4 shrink-0 text-failed" />
      <span className="font-semibold">Couldn't refresh</span>
      <span className="text-ink-muted">{message}</span>
    </Card>
  );
}
