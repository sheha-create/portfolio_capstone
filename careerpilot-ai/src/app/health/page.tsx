import { Activity, CheckCircle2, AlertCircle } from 'lucide-react';

export const dynamic = 'force-dynamic';

interface TodoData {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

async function getHealthData(): Promise<TodoData | null> {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/1', {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return (await res.json()) as TodoData;
  } catch (error) {
    console.error('Failed to fetch health check endpoint:', error);
    return null;
  }
}

export default async function HealthPage() {
  const data = await getHealthData();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400 border border-emerald-500/20">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">System Health Check</h1>
            <p className="text-sm text-slate-400">External endpoint integration & Server Component data fetch test</p>
          </div>
        </div>

        {data ? (
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" /> System Operational
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold">
            <AlertCircle className="w-4 h-4" /> Service Disrupted
          </span>
        )}
      </div>

      <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Target Endpoint</p>
            <p className="text-sm font-mono text-brand-300 mt-0.5">https://jsonplaceholder.typicode.com/todos/1</p>
          </div>
          <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md font-mono">
            GET 200 OK
          </span>
        </div>

        {data ? (
          <div className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800">
                <span className="text-slate-500">ID:</span> <span className="text-white font-mono font-bold">{data.id}</span>
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800">
                <span className="text-slate-500">User ID:</span> <span className="text-white font-mono font-bold">{data.userId}</span>
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800">
                <span className="text-slate-500">Status:</span>{' '}
                <span className={data.completed ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                  {data.completed ? 'Completed' : 'Pending'}
                </span>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-400 mb-2">Raw JSON Response</p>
              <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto">
                {JSON.stringify(data, null, 2)}
              </pre>
            </div>
          </div>
        ) : (
          <p className="text-sm text-red-400">Failed to load health check data from JSONPlaceholder.</p>
        )}
      </div>
    </main>
  );
}
