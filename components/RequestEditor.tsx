'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { Send, Loader2 } from 'lucide-react';

const HTTP_METHODS = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS'] as const;

const METHOD_COLORS: Record<string, string> = {
  GET: 'text-blue-400',
  POST: 'text-emerald-400',
  PUT: 'text-amber-400',
  DELETE: 'text-red-400',
  PATCH: 'text-purple-400',
  HEAD: 'text-slate-400',
  OPTIONS: 'text-slate-400',
};

interface RequestEditorProps {
  onResponse?: (response: any) => void;
}

export function RequestEditor({ onResponse }: RequestEditorProps) {
  const [method, setMethod] = useState<string>('GET');
  const [url, setUrl] = useState<string>('');
  const [headers, setHeaders] = useState<string>('{}');
  const [body, setBody] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendRequest = async () => {
    try {
      setIsLoading(true);

      let parsedHeaders = {};
      let parsedBody = null;

      try {
        parsedHeaders = JSON.parse(headers);
      } catch {
        parsedHeaders = {};
      }

      if (body.trim()) {
        try {
          parsedBody = JSON.parse(body);
        } catch {
          parsedBody = body;
        }
      }

      const response = await fetch('/api/request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          method,
          url,
          headers: parsedHeaders,
          body: parsedBody,
          name: `${method} ${url}`,
        }),
      });

      const data = await response.json();
      onResponse?.(data);
    } catch (error: any) {
      onResponse?.({
        error: error.message || 'Failed to send request',
        statusCode: null,
        response: null,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const isBodyMethod = ['POST', 'PUT', 'PATCH'].includes(method);

  return (
    <Card className="overflow-hidden border border-border/60 shadow-md bg-card">
      {/* Card Header */}
      <div className="px-5 py-4 border-b border-border/40 bg-muted/20">
        <h2 className="text-sm font-semibold text-foreground uppercase tracking-wider">Request Builder</h2>
      </div>

      <div className="p-5 space-y-5">
        {/* Method and URL Row */}
        <div className="flex gap-3">
          <div className="w-[140px]">
            <Label htmlFor="method" className="text-xs font-medium text-muted-foreground mb-1.5 block">
              Method
            </Label>
            <Select value={method} onValueChange={setMethod}>
              <SelectTrigger
                id="method"
                className={`h-10 bg-muted/30 border-border/50 font-semibold text-sm ${METHOD_COLORS[method] || ''}`}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {HTTP_METHODS.map((m) => (
                  <SelectItem key={m} value={m} className={`cursor-pointer font-medium ${METHOD_COLORS[m]}`}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1">
            <Label htmlFor="url" className="text-xs font-medium text-muted-foreground mb-1.5 block">
              URL
            </Label>
            <Input
              id="url"
              placeholder="https://api.example.com/endpoint"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && url && handleSendRequest()}
              className="h-10 bg-muted/30 border-border/50 text-foreground placeholder:text-muted-foreground/40 font-mono text-sm"
            />
          </div>
        </div>

        {/* Headers Section */}
        <div>
          <Label htmlFor="headers" className="text-xs font-medium text-muted-foreground mb-1.5 block">
            Headers <span className="text-muted-foreground/50">(JSON)</span>
          </Label>
          <Textarea
            id="headers"
            placeholder='{"Content-Type": "application/json"}'
            value={headers}
            onChange={(e) => setHeaders(e.target.value)}
            className="h-20 font-mono text-xs bg-muted/30 border-border/50 text-foreground placeholder:text-muted-foreground/30 resize-none leading-relaxed"
          />
        </div>

        {/* Body Section */}
        {isBodyMethod && (
          <div>
            <Label htmlFor="body" className="text-xs font-medium text-muted-foreground mb-1.5 block">
              Body <span className="text-muted-foreground/50">(JSON)</span>
            </Label>
            <Textarea
              id="body"
              placeholder='{"key": "value"}'
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="h-28 font-mono text-xs bg-muted/30 border-border/50 text-foreground placeholder:text-muted-foreground/30 resize-none leading-relaxed"
            />
          </div>
        )}

        {/* Send Button */}
        <Button
          onClick={handleSendRequest}
          disabled={!url || isLoading}
          className="w-full h-11 font-semibold text-sm tracking-wide gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-md shadow-primary/20 transition-all duration-200"
          size="lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send Request
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}
