"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Heart, DollarSign, CheckCircle } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { apiGet, apiPost, getApiErrorMessage } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import type { Payment, PaginationMeta } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function FundingClient() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [totalFunding, setTotalFunding] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showCheckout, setShowCheckout] = useState(false);
  const [amount, setAmount] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const toastShown = useRef(false);

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    try {
      const [paymentsRes, totalRes] = await Promise.all([
        apiGet<Payment[]>(`/payments?page=${page}&limit=10`),
        apiGet<{ total: number }>("/payments/total"),
      ]);
      setPayments(paymentsRes.data);
      setMeta(paymentsRes.meta ?? null);
      setTotalFunding(totalRes.data.total);
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { fetchPayments(); }, [fetchPayments]);

  useEffect(() => {
    if (toastShown.current) return;
    const success = searchParams.get("success");
    const canceled = searchParams.get("canceled");
    const sessionId = searchParams.get("session_id");
    if (success === "true") {
      toastShown.current = true;
      toast.success("Payment successful! Thank you for your contribution.");
      if (sessionId) {
        apiPost("/payments/verify-session", { sessionId })
          .then(() => fetchPayments())
          .catch(() => {
            setTimeout(() => fetchPayments(), 2000);
          });
      } else {
        setTimeout(() => fetchPayments(), 2000);
      }
    }
    if (canceled === "true") {
      toastShown.current = true;
      toast.info("Payment was canceled.");
    }
  }, [searchParams, fetchPayments]);

  const handleCheckout = async () => {
    const numAmount = Number(amount);
    if (!numAmount || numAmount < 1) { toast.error("Enter a valid amount (minimum ৳1)"); return; }
    setCheckoutLoading(true);
    try {
      const res = await apiPost<{ url: string }>("/payments/checkout", { amount: numAmount });
      window.location.href = res.url;
    } catch (err) {
      toast.error(getApiErrorMessage(err));
      setCheckoutLoading(false);
    }
  };

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          {searchParams.get("success") === "true" && (
            <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-500/5 p-4 dark:border-green-800">
              <CheckCircle className="size-5 text-green-600 dark:text-green-400" />
              <p className="text-sm font-medium text-green-700 dark:text-green-300">Payment successful! Thank you for your generous contribution.</p>
            </div>
          )}

          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Fund Blood Donation</h1>
            <p className="mt-2 text-muted-foreground">Support blood donation campaigns with your contribution.</p>
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Funding Raised</CardTitle>
                <DollarSign className="size-5 text-muted-foreground" />
              </CardHeader>
              <CardContent><p className="text-3xl font-bold">{formatCurrency(totalFunding)}</p></CardContent>
            </Card>
            <Card className={user ? "" : "sm:col-span-2"}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Support the Cause</CardTitle>
                <Heart className="size-5 text-primary" />
              </CardHeader>
              <CardContent>
                {user ? (
                  <Button size="lg" className="w-full" onClick={() => setShowCheckout(true)}><Heart className="mr-2 size-5" />Contribute Now</Button>
                ) : (
                  <p className="text-sm text-muted-foreground">Please <a href="/login" className="font-medium text-primary hover:underline">log in</a> to make a contribution.</p>
                )}
              </CardContent>
            </Card>
          </div>

          {loading ? (
            <div className="rounded-xl border border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Donor</TableHead><TableHead>Amount</TableHead><TableHead>Date</TableHead><TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell><Skeleton className="h-4 w-28" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-14" /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : payments.length === 0 ? (
            <p className="py-12 text-center text-muted-foreground">No contributions yet. Be the first!</p>
          ) : (
            <>
              <div className="rounded-xl border border-border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Donor</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payments.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium">{p.userName ?? "Anonymous"}</TableCell>
                        <TableCell>{formatCurrency(p.amount)}</TableCell>
                        <TableCell>{new Date(p.createdAt).toLocaleDateString()}</TableCell>
                        <TableCell className="capitalize">{p.status}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {meta && meta.pages > 1 && (
                <div className="mt-6 flex items-center justify-center gap-2">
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

      <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Make a Contribution</DialogTitle>
            <DialogDescription>Enter the amount you&apos;d like to donate. You&apos;ll be redirected to Stripe for secure payment.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input type="number" min={1} placeholder="Amount in BDT (৳)" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCheckout(false)}>Cancel</Button>
            <Button onClick={handleCheckout} disabled={checkoutLoading}>{checkoutLoading && <Loader2 className="mr-1 size-4 animate-spin" />}Proceed to Payment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
