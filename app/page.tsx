'use client';

import { useState } from 'react';
import { RequestEditor } from '@/components/RequestEditor';
import { ResponseDisplay } from '@/components/ResponseDisplay';
import { RequestHistory } from '@/components/RequestHistory';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Send, History, Zap } from 'lucide-react';

export default function Page() {
  const [response, setResponse] = useState<any>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleResponse = (data: any) => {
    setResponse(data);
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 border border-primary/20">
                <Zap className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-foreground">
                  REST Client
                </h1>
              </div>
            </div>
            <p className="text-xs text-muted-foreground hidden sm:block">
              HTTP Request Builder
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto px-6 lg:px-8 py-6">
        <Tabs defaultValue="client" className="w-full">
          <TabsList className="inline-flex h-10 items-center justify-center rounded-lg bg-muted/50 p-1 mb-6 border border-border/40">
            <TabsTrigger value="client" className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium">
              <Send className="w-4 h-4" />
              Client
            </TabsTrigger>
            <TabsTrigger value="history" className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium">
              <History className="w-4 h-4" />
              History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="client" className="mt-0">
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
              {/* Request Editor and Response */}
              <div className="xl:col-span-3 space-y-6">
                <RequestEditor onResponse={handleResponse} />
                <ResponseDisplay response={response} />
              </div>

              {/* History Sidebar */}
              <div className="xl:col-span-2 hidden xl:block">
                <RequestHistory refreshTrigger={refreshTrigger} compact />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="history" className="mt-0">
            <RequestHistory refreshTrigger={refreshTrigger} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
