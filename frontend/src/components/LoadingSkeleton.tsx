import { Card } from './ui/card';

export function LoadingSkeleton() {
  return (
    <Card className="h-40 w-[600px] max-w-sm bg-subtle border border-outline animate-pulse shadow-lg m-0" />
  );
}
