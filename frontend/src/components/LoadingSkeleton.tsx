import { Card } from './ui/card';

export function LoadingSkeleton() {
  return (
    <Card className="min-h-40 animate-pulse bg-subtle shadow-none motion-reduce:animate-none" />
  );
}
