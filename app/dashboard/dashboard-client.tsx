"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Users, DollarSign, FileText, Eye, Trash2, PlusCircle, Droplets } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/use-auth";
import { apiGet, apiDelete, getApiErrorMessage } from "@/lib/api";
import { formatStatus, formatCurrency } from "@/lib/utils";
import type { DashboardStats, DonationRequest } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400",
  inprogress: "bg-blue-500/15 text-blue-700 dark:text-blue-400",
  done: "bg-green-500/15 text-green-700 dark:text-green-400",
  canceled: "bg-red-500/15 text-red-700 dark:text-red-400",
};

export function DashboardClient() {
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
    { label: "Total Users", value: String(stats?.totalUsers ?? 0), icon: Users, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-500/10" },
    { label: "Total Funding", value: formatCurrency(stats?.totalFunding ?? 0), icon: DollarSign, color: "text-green-600 dark:text-green-400", bg: "bg-green-500/10" },
    { label: "Donation Requests", value: String(stats?.totalDonationRequests ?? 0), icon: FileText, color: "text-primary", bg: "bg-primary/10" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back, {user?.name}</h1>
        <p className="text-sm text-muted-foreground">Here&apos;s an overview of the platform.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div key={card.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: i * 0.08 }} className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">{card.label}</span>
                <span className={`flex size-10 items-center justify-center rounded-lg ${card.bg}`}>
                  <Icon className={`size-5 ${card.color}`} />
                </span>
              </div>
              <p className="mt-3 text-3xl font-bold tracking-tight">{card.value}</p>
            </motion.div>
          );
        })}
      </div>

      {stats?.statusCounts && (
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-medium">Donation Requests by Status</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: "Pending", value: stats.statusCounts.pending ?? 0 },
                    { name: "In Progress", value: stats.statusCounts.inprogress ?? 0 },
                    { name: "Done", value: stats.statusCounts.done ?? 0 },
                    { name: "Canceled", value: stats.statusCounts.canceled ?? 0 },
                  ].filter((d) => d.value > 0)}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  <Cell fill="var(--color-chart-4)" />
                  <Cell fill="var(--color-chart-1)" />
                  <Cell fill="var(--color-chart-2)" />
                  <Cell fill="var(--color-chart-5)" />
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid var(--color-border)", background: "var(--color-card)" }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}

function DonorHome() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    apiGet<DonationRequest[]>("/donation-requests/recent").then(({ data }) => setRequests(data)).catch(() => {}).finally(() => setLoaded(true));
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Welcome back, {user?.name}</h1>
          <p className="text-sm text-muted-foreground">Manage your blood donation requests.</p>
        </div>
        <Button render={<Link href="/dashboard/create-donation-request" />}><PlusCircle className="mr-2 size-4" />New Request</Button>
      </div>

      {loaded && requests.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-12 text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10">
            <Droplets className="size-7 text-primary" />
          </div>
          <h3 className="text-lg font-medium">No donation requests yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">Create your first donation request to get started.</p>
          <Button render={<Link href="/dashboard/create-donation-request" />} className="mt-4" variant="outline"><PlusCircle className="mr-2 size-4" />Create Request</Button>
        </div>
      ) : requests.length > 0 ? (
        <div className="space-y-4">
          <h2 className="text-lg font-medium">Recent Donation Requests</h2>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Recipient</th>
                  <th className="px-4 py-3 text-left font-medium">Blood Group</th>
                  <th className="px-4 py-3 text-left font-medium">Location</th>
                  <th className="px-4 py-3 text-left font-medium">Date</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((r) => (
                  <tr key={r.id} className="border-t border-border transition-colors hover:bg-muted/30">
                    <td className="px-4 py-3 font-medium">{r.recipientName}</td>
                    <td className="px-4 py-3"><Badge variant="outline">{r.bloodGroup}</Badge></td>
                    <td className="px-4 py-3 text-muted-foreground">{r.recipientUpazila}, {r.recipientDistrict}</td>
                    <td className="px-4 py-3 text-muted-foreground">{r.donationDate}</td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_COLORS[r.status] ?? ""}`}>{formatStatus(r.status)}</span></td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="size-8" render={<Link href={`/blood-donation-requests/${r.id}`} />}><Eye className="size-3.5" /></Button>
                        {r.status === "pending" && (
                          <Button variant="ghost" size="icon" className="size-8 text-destructive" onClick={() => handleDelete(r.id)}><Trash2 className="size-3.5" /></Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Button variant="outline" render={<Link href="/dashboard/my-donation-requests" />}>View All My Requests</Button>
        </div>
      ) : null}
    </div>
  );
}
