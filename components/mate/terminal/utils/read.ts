export async function read<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(path, { signal: AbortSignal.any([signal, AbortSignal.timeout(10000)]) });
  if (!response.ok) throw new Error('Unavailable');
  const data = await response.json();
  if (!data || data.unavailable || data.error) throw new Error('Unavailable');
  return data;
}
