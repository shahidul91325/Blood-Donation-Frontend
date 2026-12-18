"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Plus, Loader2, Trash2, Eye, XCircle, Pencil, CheckCircle } from "lucide-react";
import { apiGet, apiDelete, getApiErrorMessage, apiPatch } from "@/lib/api";
import { formatStatus } from "@/lib/utils";
import type { DonationRequest, PaginationMeta } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400",
  inprogress: "bg-blue-500/15 text-blue-700 dark:text-blue-400",
  done: "bg-green-500/15 text-green-700 dark:text-green-400",
  canceled: "bg-red-500/15 text-red-700 dark:text-red-400",
};

export function MyRequestsClient() {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<DonationRequest | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: "10" });
      if (status) params.set("status", status);
      const res = await apiGet<DonationRequest[]>(`/donation-requests/mine?${params}`);
      setRequests(res.data);
      setMeta(res.meta ?? null);
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page, status]);

  useEffect(() => { fetchRequests(); }, [fetchRequests]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await apiDelete(`/donation-requests/${deleteTarget.id}`);
      toast.success("Request deleted");
      setDeleteTarget(null);
      fetchRequests();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const handleCancel = async (id: string) => {
    try {
      await apiPatch(`/donation-requests/${id}/status`, { status: "canceled" });
      toast.success("Request canceled");
      fetchRequests();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const handleDone = async (id: string) => {
    try {
      await apiPatch(`/donation-requests/${id}/status`, { status: "done" });
      toast.success("Request marked as done");
      fetchRequests();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">My Donation Requests</h1>
        <Button render={<Link href="/dashboard/create-donation-request" />}><Plus className="mr-2 size-4" />New Request</Button>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">Filter:</span>
        {["", "pending", "inprogress", "done", "canceled"].map((s) => (
          <button key={s} onClick={() => { setStatus(s); setPage(1); }} className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${status === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>{s ? formatStatus(s) : "All"}</button>
        ))}
      </div>

      {loading ? (
        <div className="rounded-xl border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Blood Group</TableHead><TableHead>Hospital</TableHead><TableHead>Location</TableHead><TableHead>Date</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-4 w-10" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-28" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-16 rounded-full" /></TableCell>
                  <TableCell><Skeleton className="ml-auto h-8 w-20" /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : requests.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-12 text-center">
          <p className="text-muted-foreground">No donation requests found.</p>
          <Button render={<Link href="/dashboard/create-donation-request" />} className="mt-4" variant="outline"><Plus className="mr-2 size-4" />Create One</Button>
        </div>
      ) : (
        <>
          <div className="rounded-xl border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Blood Group</TableHead>
                  <TableHead>Hospital</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium">{r.bloodGroup}</TableCell>
                    <TableCell>{r.hospitalName}</TableCell>
                    <TableCell>{r.recipientUpazila}, {r.recipientDistrict}</TableCell>
                    <TableCell>{r.donationDate}</TableCell>
                    <TableCell><Badge variant="secondary" className={STATUS_COLORS[r.status] ?? ""}>{formatStatus(r.status)}</Badge></TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" render={<Link href={`/blood-donation-requests/${r.id}`} />} title="View"><Eye className="size-4" /></Button>
                        {r.status === "pending" && (
                          <>
                            <Button variant="ghost" size="icon" render={<Link href={`/dashboard/edit-donation-request/${r.id}`} />} title="Edit"><Pencil className="size-4" /></Button>
                            <Button variant="ghost" size="icon" onClick={() => handleCancel(r.id)} title="Cancel"><XCircle className="size-4 text-orange-500" /></Button>
                            <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(r)} title="Delete"><Trash2 className="size-4 text-destructive" /></Button>
                          </>
                        )}
                        {r.status === "inprogress" && (
                          <>
                            <Button variant="ghost" size="icon" onClick={() => handleDone(r.id)} title="Mark as Done"><CheckCircle className="size-4 text-green-600" /></Button>
                            <Button variant="ghost" size="icon" onClick={() => handleCancel(r.id)} title="Cancel"><XCircle className="size-4 text-orange-500" /></Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {meta && meta.pages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
              <span className="text-sm text-muted-foreground">Page {meta.page} of {meta.pages}</span>
              <Button variant="outline" size="sm" disabled={page >= meta.pages} onClick={() => setPage(page + 1)}>Next</Button>
            </div>
          )}
        </>
      )}

      <Dialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Donation Request</DialogTitle>
            <DialogDescription>This action cannot be undone. Are you sure you want to delete this request?</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete} disabled={deleting}>{deleting && <Loader2 className="mr-1 size-4 animate-spin" />}Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
