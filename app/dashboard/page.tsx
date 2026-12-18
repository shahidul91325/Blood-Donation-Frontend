"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Users, DollarSign, FileText, Eye, Pencil, Trash2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { apiGet, apiDelete, getApiErrorMessage } from "@/lib/api";
import type { DashboardStats, DonationRequest } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  inprogress: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  done: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  canceled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
};

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  if (user.role === "admin" || user.role === "volunteer") {
    return <AdminVolunteerHome />;
  }
  return <DonorHome />;
}

function AdminVolunteerHome() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    apiGet<DashboardStats>("/dashboard/stats").then(({ data }) => setStats(data)).catch(() => {});
  }, []);

  const statCards = [
    { label: "Total Users", value: stats?.totalUsers ?? 0, icon: Users, color: "text-blue-600" },
    { label: "Total Funding", value: `$${(stats?.totalFunding ?? 0).toLocaleString()}`, icon: DollarSign, color: "text-green-600" },
    { label: "Donation Requests", value: stats?.totalDonationRequests ?? 0, icon: FileText, color: "text-primary" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Welcome, {user?.name}</h1>
        <p className="text-muted-foreground">Here&apos;s an overview of the platform.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">{card.label}</span>
                <Icon className={`size-5 ${card.color}`} />
              </div>
              <p className="mt-2 text-3xl font-semibold">{card.value}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DonorHome() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<DonationRequest[]>([]);

  useEffect(() => {
    apiGet<DonationRequest[]>("/donation-requests/recent").then(({ data }) => setRequests(data)).catch(() => {});
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this request?")) return;
    try {
      await apiDelete(`/donation-requests/${id}`);
      setRequests((prev) => prev.filter((r) => r.id !== id));
      toast.success("Donation request deleted");
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Welcome, {user?.name}</h1>
        <p className="text-muted-foreground">Manage your blood donation requests.</p>
      </div>

      {requests.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-medium">Recent Donation Requests</h2>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Recipient</th>
                  <th className="px-4 py-3 text-left font-medium">Location</th>
                  <th className="px-4 py-3 text-left font-medium">Blood Group</th>
                  <th className="px-4 py-3 text-left font-medium">Date</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                  <th className="px-4 py-3 text-left font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((r) => (
                  <tr key={r.id} className="border-t border-border hover:bg-muted/30">
                    <td className="px-4 py-3">{r.recipientName}</td>
                    <td className="px-4 py-3">{r.recipientDistrict}, {r.recipientUpazila}</td>
                    <td className="px-4 py-3"><Badge variant="outline">{r.bloodGroup}</Badge></td>
                    <td className="px-4 py-3">{r.donationDate}</td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[r.status] ?? ""}`}>{r.status}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="size-8" render={<Link href={`/blood-donation-requests/${r.id}`} />}><Eye className="size-3.5" /></Button>
                        <Button variant="ghost" size="icon" className="size-8" render={<Link href={`/dashboard/my-donation-requests?edit=${r.id}`} />}><Pencil className="size-3.5" /></Button>
                        <Button variant="ghost" size="icon" className="size-8 text-destructive" onClick={() => handleDelete(r.id)}><Trash2 className="size-3.5" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Button variant="outline" render={<Link href="/dashboard/my-donation-requests" />}>View All My Requests</Button>
        </div>
      )}
    </div>
  );
}
