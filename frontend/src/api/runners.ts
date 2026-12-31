import type { Runner } from '@/types/runner';
import { API_BASE_URL } from './workflows';

// null means the backend has no runner data to offer (it is not in mock mode)
export async function fetchRunners(): Promise<Runner[] | null> {
  const response = await fetch(`${API_BASE_URL}/api/runners`);
  if (response.status === 501) return null;
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
  return response.json();
}
