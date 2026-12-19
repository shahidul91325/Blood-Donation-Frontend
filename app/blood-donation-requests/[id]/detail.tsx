"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Droplets, MapPin, Calendar, Building2, Clock, ArrowLeft, HeartHandshake } from "lucide-react";
import { apiGet, apiPatch, getApiErrorMessage } from "@/lib/api";
import { formatStatus } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import type { DonationRequest } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400",
  inprogress: "bg-blue-500/15 text-blue-700 dark:text-blue-400",
  done: "bg-green-500/15 text-green-700 dark:text-green-400",
  canceled: "bg-red-500/15 text-red-700 dark:text-red-400",
};

export function DonationRequestDetail({ id }: { id: string }) {
  const router = useRouter();
  const { user } = useAuth();
  const [request, setRequest] = useState<DonationRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDonate, setShowDonate] = useState(false);
  const [donating, setDonating] = useState(false);

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const res = await apiGet<DonationRequest>(`/donation-requests/${id}`);
        setRequest(res.data);
      } catch (err) {
        toast.error(getApiErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    fetchRequest();
  }, [id]);

  const handleDonate = async () => {
    setDonating(true);
    try {
      await apiPatch(`/donation-requests/${id}/donate`, {});
      toast.success("Thank you! You volunteered to donate blood.");
      setShowDonate(false);
      const res = await apiGet<DonationRequest>(`/donation-requests/${id}`);
      setRequest(res.data);
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setDonating(false);
    }
  };

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        {loading ? (
          <div className="flex justify-center py-24"><Loader2 className="size-10 animate-spin text-muted-foreground" /></div>
        ) : !request ? (
          <div className="py-24 text-center"><p className="text-muted-foreground">Request not found.</p><Button variant="outline" className="mt-4" onClick={() => router.back()}>Go Back</Button></div>
        ) : (
          <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
            <Button variant="ghost" onClick={() => router.back()} className="mb-6"><ArrowLeft className="mr-2 size-4" />Back</Button>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-2xl"><Droplets className="size-6 text-primary" />{request.bloodGroup} Blood Needed</CardTitle>
                  <Badge variant="secondary" className={STATUS_COLORS[request.status] ?? ""}>{formatStatus(request.status)}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-lg border border-border p-4">
                    <Building2 className="size-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Hospital</p>
                      <p className="font-medium">{request.hospitalName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg border border-border p-4">
                    <MapPin className="size-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Location</p>
                      <p className="font-medium">{request.recipientUpazila}, {request.recipientDistrict}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg border border-border p-4">
                    <Calendar className="size-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Date</p>
                      <p className="font-medium">{request.donationDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg border border-border p-4">
                    <Clock className="size-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Time</p>
                      <p className="font-medium">{request.donationTime}</p>
                    </div>
                  </div>
                </div>

                {request.fullAddress && (
                  <div className="rounded-lg border border-border p-4">
                    <p className="mb-1 text-xs text-muted-foreground">Full Address</p>
                    <p>{request.fullAddress}</p>
                  </div>
                )}

                {request.requestMessage && (
                  <div className="rounded-lg border border-border p-4">
                    <p className="mb-1 text-xs text-muted-foreground">Message</p>
                    <p>{request.requestMessage}</p>
                  </div>
                )}

                <div className="text-sm text-muted-foreground">
                  <p>Recipient: <span className="font-medium text-foreground">{request.recipientName}</span></p>
                  <p>Requested by: <span className="font-medium text-foreground">{request.requesterName}</span></p>
                </div>

                {(request.status === "inprogress" || request.status === "done") && request.donorName && (
                  <div className="rounded-lg border border-green-200 bg-green-500/5 p-4 dark:border-green-800">
                    <p className="mb-1 text-xs text-muted-foreground">Donor</p>
                    <p className="font-medium">{request.donorName}</p>
                    {request.donorEmail && <p className="text-sm text-muted-foreground">{request.donorEmail}</p>}
                  </div>
                )}

                {user && request.status === "pending" && user.id !== request.requesterId && (
                  <Button size="lg" className="w-full" onClick={() => setShowDonate(true)}><HeartHandshake className="mr-2 size-5" />Donate Blood</Button>
                )}

                {user && request.status === "pending" && user.id === request.requesterId && (
                  <p className="text-center text-sm text-muted-foreground">This is your own request. You cannot donate to it.</p>
                )}

                {user && (request.status === "inprogress" || request.status === "done") && request.donorId === user.id && (
                  <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-center">
                    <p className="font-medium text-primary">You have already volunteered to donate for this request.</p>
                  </div>
                )}

                {!user && request.status === "pending" && (
                  <div className="rounded-lg border border-primary/20 bg-primary/5 p-5 text-center">
                    <HeartHandshake className="mx-auto mb-2 size-8 text-primary" />
                    <p className="font-medium text-foreground">Want to help save a life?</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Sign in to your account to volunteer as a blood donor for this request. Your one donation can make a difference.
                    </p>
                    <Button className="mt-3" onClick={() => router.push(`/login?redirect=/blood-donation-requests/${id}`)}>Sign In to Donate</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </main>
      <SiteFooter />

      <Dialog open={showDonate} onOpenChange={setShowDonate}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Donation</DialogTitle>
            <DialogDescription>You are volunteering to donate <strong>{request?.bloodGroup}</strong> blood at <strong>{request?.hospitalName}</strong>.</DialogDescription>
          </DialogHeader>
          {user && (
            <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-4">
              <div>
                <p className="text-xs text-muted-foreground">Your Name</p>
                <p className="font-medium">{user.name}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Your Email</p>
                <p className="font-medium">{user.email}</p>
              </div>
            </div>
          )}
          <p className="text-sm text-muted-foreground">The request status will change to &ldquo;In Progress&rdquo; and your contact info will be shared with the requester.</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDonate(false)}>Cancel</Button>
            <Button onClick={handleDonate} disabled={donating}>{donating && <Loader2 className="mr-1 size-4 animate-spin" />}Confirm Donation</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
