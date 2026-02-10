'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, Code2, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

interface ResponseDisplayProps {
  response: {
    statusCode?: number | null;
    response?: string | null;
    responseTime?: number;
    error?: string;
  } | null;
}

export function ResponseDisplay({ response }: ResponseDisplayProps) {
  if (!response) {
    return (
      <Card className="border border-dashed border-border/60 bg-muted/10">
        <div className="flex flex-col items-center justify-center py-16 px-8">
          <div className="w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center mb-4">
            <Code2 className="w-6 h-6 text-muted-foreground/50" />
          </div>
          <p className="text-sm font-medium text-muted-foreground">No Response Yet</p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            Send a request to see the response here
          </p>
        </div>
      </Card>
    );
  }

  const getStatusInfo = (code?: number | null) => {
    if (!code) return { color: 'text-muted-foreground', bg: 'bg-muted/50', icon: AlertCircle, label: 'Error' };
    if (code >= 200 && code < 300) return { color: 'text-emerald-500', bg: 'bg-emerald-500/10 border-emerald-500/20', icon: CheckCircle2, label: 'Success' };
    if (code >= 400 && code < 500) return { color: 'text-amber-500', bg: 'bg-amber-500/10 border-amber-500/20', icon: AlertCircle, label: 'Client Error' };
    if (code >= 500) return { color: 'text-red-500', bg: 'bg-red-500/10 border-red-500/20', icon: XCircle, label: 'Server Error' };
    return { color: 'text-blue-500', bg: 'bg-blue-500/10 border-blue-500/20', icon: AlertCircle, label: 'Info' };
  };

  const statusInfo = getStatusInfo(response.statusCode);
  const StatusIcon = statusInfo.icon;

  const formatJson = (str: string): string => {
    try {
      return JSON.stringify(JSON.parse(str), null, 2);
    } catch {
      return str;
    }
  };

  const formattedBody = response.response ? formatJson(response.response) : '';

  return (
    <Card className="overflow-hidden border border-border/60 shadow-md bg-card">
      {/* Status Bar */}
      <div className="px-5 py-3 border-b border-border/40 bg-muted/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-semibold ${statusInfo.bg} ${statusInfo.color}`}>
            <StatusIcon className="w-3.5 h-3.5" />
            {response.statusCode || 'ERR'}
          </div>
          <span className="text-xs text-muted-foreground">{statusInfo.label}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
          <Clock className="w-3.5 h-3.5" />
          {response.responseTime ? `${response.responseTime.toFixed(0)} ms` : '—'}
        </div>
      </div>

      {/* Response Body */}
      <div className="p-0">
        {response.error ? (
          <div className="m-4 p-4 rounded-lg bg-red-500/5 border border-red-500/20">
            <p className="text-sm font-mono text-red-400 break-all leading-relaxed">{response.error}</p>
          </div>
        ) : (
          <div className="max-h-[500px] overflow-auto">
            <pre className="p-5 text-xs font-mono leading-relaxed text-foreground/85 whitespace-pre-wrap break-all">
              {formattedBody}
            </pre>
          </div>
        )}
      </div>
    </Card>
  );
}
