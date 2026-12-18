"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Loader2, Droplets, MapPin, Calendar, Building2 } from "lucide-react";
import { apiGet, getApiErrorMessage } from "@/lib/api";
import { formatStatus } from "@/lib/utils";
import type { DonationRequest, PaginationMeta } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function BloodDonationRequestsPage() {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiGet<DonationRequest[]>(`/donation-requests/public?page=${page}&limit=9`);
      setRequests(res.data);
      setMeta(res.meta ?? null);
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { fetchRequests(); }, [fetchRequests]);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Blood Donation Requests</h1>
            <p className="mt-2 text-muted-foreground">People need your help. Find a request and donate blood to save a life.</p>
          </div>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <CardContent className="space-y-4 p-6">
                    <div className="flex items-center justify-between"><Skeleton className="h-8 w-16 rounded-full" /><Skeleton className="h-5 w-14 rounded-full" /></div>
                    <Skeleton className="h-5 w-32" />
                    <div className="space-y-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-1/2" /></div>
                    <Skeleton className="h-10 w-full rounded-md" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : requests.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-16 text-center">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10">
                <Droplets className="size-7 text-primary" />
              </div>
              <p className="text-lg font-medium">No pending requests</p>
              <p className="mt-1 text-sm text-muted-foreground">There are no active donation requests at the moment. Check back later.</p>
            </div>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {requests.map((r) => (
                  <Card key={r.id} className="group overflow-hidden transition-all hover:shadow-lg hover:-translate-y-0.5">
                    <CardContent className="space-y-4 p-6">
                      <div className="flex items-center justify-between">
                        <Badge className="bg-primary/10 text-primary text-lg font-bold px-3 py-1"><Droplets className="mr-1 size-4" />{r.bloodGroup}</Badge>
                        <Badge variant="secondary" className="bg-yellow-500/15 text-yellow-700 dark:text-yellow-400">{formatStatus(r.status)}</Badge>
                      </div>
                      <p className="font-semibold">For: {r.recipientName}</p>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2"><Building2 className="size-4 shrink-0" /><span className="truncate">{r.hospitalName}</span></div>
                        <div className="flex items-center gap-2"><MapPin className="size-4 shrink-0" /><span>{r.recipientUpazila}, {r.recipientDistrict}</span></div>
                        <div className="flex items-center gap-2"><Calendar className="size-4 shrink-0" /><span>Needed by {r.donationDate}</span></div>
                      </div>
                      {r.requestMessage && <p className="line-clamp-2 text-sm text-muted-foreground">{r.requestMessage}</p>}
                      <Button className="w-full" render={<Link href={`/blood-donation-requests/${r.id}`} />}>View Details</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {meta && meta.pages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
                  <span className="text-sm text-muted-foreground">Page {meta.page} of {meta.pages}</span>
                  <Button variant="outline" size="sm" disabled={page >= meta.pages} onClick={() => setPage(page + 1)}>Next</Button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
