'use client';

import React from "react"
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Trash2, RotateCw, Clock, ExternalLink } from 'lucide-react';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

interface HistoryRequest {
  id: number;
  method: string;
  url: string;
  statusCode?: number;
  responseTime?: number;
  timestamp: string;
  name?: string;
}

interface HistoryProps {
  refreshTrigger?: number;
  onSelectRequest?: (request: HistoryRequest) => void;
  compact?: boolean;
}

const METHOD_BADGES: Record<string, string> = {
  GET: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  POST: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  PUT: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  DELETE: 'bg-red-500/15 text-red-400 border-red-500/25',
  PATCH: 'bg-purple-500/15 text-purple-400 border-purple-500/25',
  HEAD: 'bg-slate-500/15 text-slate-400 border-slate-500/25',
  OPTIONS: 'bg-slate-500/15 text-slate-400 border-slate-500/25',
};

export function RequestHistory({ refreshTrigger, onSelectRequest, compact }: HistoryProps) {
  const [requests, setRequests] = useState<HistoryRequest[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<{
    total: number;
    totalPages: number;
  }>({ total: 0, totalPages: 0 });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchHistory();
  }, [page, refreshTrigger]);

  const fetchHistory = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await fetch(`/api/history?page=${page}`);
      const data = await response.json();
      
      if (!response.ok) {
        setError(data.error || 'Failed to fetch history');
        setRequests([]);
        setPagination({ total: 0, totalPages: 0 });
        return;
      }
      
      setRequests(data.requests || []);
      setPagination({
        total: data.pagination?.total || 0,
        totalPages: data.pagination?.totalPages || 0,
      });
    } catch (err) {
      console.error('Failed to fetch history:', err);
      setError('Could not connect to server');
      setRequests([]);
      setPagination({ total: 0, totalPages: 0 });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await fetch(`/api/history?id=${id}`, { method: 'DELETE' });
      fetchHistory();
    } catch (err) {
      console.error('Failed to delete request:', err);
    }
  };

  const getStatusColor = (code?: number) => {
    if (!code) return 'text-muted-foreground';
    if (code >= 200 && code < 300) return 'text-emerald-400';
    if (code >= 400) return 'text-red-400';
    return 'text-amber-400';
  };

  const formatTime = (timestamp: string) => {
    const d = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const truncateUrl = (url: string, max: number = compact ? 30 : 60) => {
    if (url.length <= max) return url;
    return url.substring(0, max) + '…';
  };

  return (
    <Card className="overflow-hidden border border-border/60 shadow-md bg-card h-full">
      {/* Header */}
      <div className="px-5 py-4 border-b border-border/40 bg-muted/20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-foreground uppercase tracking-wider">History</h2>
          <span className="text-[10px] font-medium text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded">
            {pagination.total}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => fetchHistory()}
          className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
          title="Refresh"
        >
          <RotateCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
        </Button>
      </div>

      {/* Content */}
      <div className="p-3">
        {error && (
          <div className="p-3 mb-3 rounded-lg bg-red-500/5 border border-red-500/20 text-xs text-red-400">
            {error}
          </div>
        )}

        {requests.length === 0 && !isLoading && !error && (
          <div className="py-12 text-center">
            <Clock className="w-8 h-8 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No history yet</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Requests will appear here</p>
          </div>
        )}

        {isLoading && requests.length === 0 && (
          <div className="py-12 text-center">
            <RotateCw className="w-5 h-5 text-muted-foreground animate-spin mx-auto mb-2" />
            <p className="text-xs text-muted-foreground">Loading...</p>
          </div>
        )}

        {requests.length > 0 && (
          <div className="space-y-1.5">
            {requests.map((req) => (
              <div
                key={req.id}
                className="group px-3 py-2.5 rounded-lg hover:bg-muted/40 cursor-pointer transition-colors duration-150 border border-transparent hover:border-border/40"
                onClick={() => onSelectRequest?.(req)}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <span className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-bold border ${METHOD_BADGES[req.method] || METHOD_BADGES.GET}`}>
                      {req.method}
                    </span>
                    <span className="text-xs font-mono text-foreground/80 truncate">
                      {truncateUrl(req.url)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {req.statusCode && (
                      <span className={`text-[11px] font-bold tabular-nums ${getStatusColor(req.statusCode)}`}>
                        {req.statusCode}
                      </span>
                    )}
                    <span className="text-[10px] text-muted-foreground/50 hidden sm:inline">
                      {formatTime(req.timestamp)}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => handleDelete(req.id, e)}
                      title="Delete"
                      className="h-6 w-6 p-0 text-muted-foreground/30 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="border-t border-border/40 px-3 py-2">
          <Pagination>
            <PaginationContent className="gap-1">
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setPage(Math.max(1, page - 1))}
                  className={`h-7 text-xs ${page === 1 ? 'pointer-events-none opacity-30' : 'cursor-pointer'}`}
                />
              </PaginationItem>

              {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                let pageNum: number;
                if (pagination.totalPages <= 5) {
                  pageNum = i + 1;
                } else if (page <= 3) {
                  pageNum = i + 1;
                } else if (page >= pagination.totalPages - 2) {
                  pageNum = pagination.totalPages - 4 + i;
                } else {
                  pageNum = page - 2 + i;
                }
                return (
                  <PaginationItem key={pageNum}>
                    <PaginationLink
                      onClick={() => setPage(pageNum)}
                      isActive={page === pageNum}
                      className="h-7 w-7 text-xs cursor-pointer"
                    >
                      {pageNum}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}

              <PaginationItem>
                <PaginationNext
                  onClick={() => setPage(Math.min(pagination.totalPages, page + 1))}
                  className={`h-7 text-xs ${page === pagination.totalPages ? 'pointer-events-none opacity-30' : 'cursor-pointer'}`}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </Card>
  );
}
