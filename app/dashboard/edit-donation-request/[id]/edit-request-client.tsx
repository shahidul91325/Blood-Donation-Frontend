"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { apiGet, apiPatch, getApiErrorMessage, getApiFieldErrors } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/types";
import type { DonationRequest } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import locationData from "@/data/bangladesh-locations.json";

type District = { name: string; upazilas: string[] };

export function EditRequestClient({ id }: { id: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    recipientName: "",
    recipientDistrict: "",
    recipientUpazila: "",
    hospitalName: "",
    fullAddress: "",
    bloodGroup: "",
    donationDate: "",
    donationTime: "",
    requestMessage: "",
  });

  const districts = locationData as District[];
  const upazilas = useMemo(() => districts.find((d) => d.name === form.recipientDistrict)?.upazilas ?? [], [form.recipientDistrict, districts]);

  const fetchRequest = useCallback(async () => {
    try {
      const { data } = await apiGet<DonationRequest>(`/donation-requests/${id}`);
      setForm({
        recipientName: data.recipientName,
        recipientDistrict: data.recipientDistrict,
        recipientUpazila: data.recipientUpazila,
        hospitalName: data.hospitalName,
        fullAddress: data.fullAddress,
        bloodGroup: data.bloodGroup,
        donationDate: data.donationDate,
        donationTime: data.donationTime,
        requestMessage: data.requestMessage,
      });
    } catch (err) {
      toast.error(getApiErrorMessage(err));
      router.push("/dashboard/my-donation-requests");
    } finally {
      setLoading(false);
    }
  }, [id, router]);

  useEffect(() => { fetchRequest(); }, [fetchRequest]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setSaving(true);
    try {
      await apiPatch<DonationRequest>(`/donation-requests/${id}`, form);
      toast.success("Donation request updated!");
      router.push("/dashboard/my-donation-requests");
    } catch (err) {
      const fe = getApiFieldErrors(err);
      if (fe) {
        const flat: Record<string, string> = {};
        for (const [k, v] of Object.entries(fe)) flat[k] = v[0] ?? "";
        setFieldErrors(flat);
      } else {
        toast.error(getApiErrorMessage(err));
      }
    } finally {
      setSaving(false);
    }
  };

  const set = (key: string, value: string) => setForm((p) => ({ ...p, [key]: value }));

  if (loading) {
    return <div className="flex justify-center py-12"><Loader2 className="size-8 animate-spin text-muted-foreground" /></div>;
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Edit Donation Request</h1>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border p-6">
        <div className="space-y-2">
          <Label>Recipient Name</Label>
          <Input value={form.recipientName} onChange={(e) => set("recipientName", e.target.value)} placeholder="Name of the person who needs blood" required />
          {fieldErrors.recipientName && <p className="text-sm text-destructive">{fieldErrors.recipientName}</p>}
        </div>

        <div className="space-y-2">
          <Label>Blood Group Needed</Label>
          <select value={form.bloodGroup} onChange={(e) => set("bloodGroup", e.target.value)} required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
            <option value="">Select blood group</option>
            {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
          </select>
          {fieldErrors.bloodGroup && <p className="text-sm text-destructive">{fieldErrors.bloodGroup}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>District</Label>
            <select value={form.recipientDistrict} onChange={(e) => { set("recipientDistrict", e.target.value); set("recipientUpazila", ""); }} required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
              <option value="">Select district</option>
              {districts.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
            </select>
            {fieldErrors.recipientDistrict && <p className="text-sm text-destructive">{fieldErrors.recipientDistrict}</p>}
          </div>
          <div className="space-y-2">
            <Label>Upazila</Label>
            <select value={form.recipientUpazila} onChange={(e) => set("recipientUpazila", e.target.value)} required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
              <option value="">Select upazila</option>
              {upazilas.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
            {fieldErrors.recipientUpazila && <p className="text-sm text-destructive">{fieldErrors.recipientUpazila}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Hospital Name</Label>
          <Input value={form.hospitalName} onChange={(e) => set("hospitalName", e.target.value)} placeholder="e.g. Dhaka Medical College Hospital" required />
          {fieldErrors.hospitalName && <p className="text-sm text-destructive">{fieldErrors.hospitalName}</p>}
        </div>

        <div className="space-y-2">
          <Label>Full Address</Label>
          <Input value={form.fullAddress} onChange={(e) => set("fullAddress", e.target.value)} placeholder="Full hospital/location address" required />
          {fieldErrors.fullAddress && <p className="text-sm text-destructive">{fieldErrors.fullAddress}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Donation Date</Label>
            <Input type="date" value={form.donationDate} onChange={(e) => set("donationDate", e.target.value)} required />
            {fieldErrors.donationDate && <p className="text-sm text-destructive">{fieldErrors.donationDate}</p>}
          </div>
          <div className="space-y-2">
            <Label>Donation Time</Label>
            <Input type="time" value={form.donationTime} onChange={(e) => set("donationTime", e.target.value)} required />
            {fieldErrors.donationTime && <p className="text-sm text-destructive">{fieldErrors.donationTime}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Request Message</Label>
          <Textarea value={form.requestMessage} onChange={(e) => set("requestMessage", e.target.value)} rows={3} placeholder="Why is blood needed? Any additional details... (min 10 characters)" required />
          {fieldErrors.requestMessage && <p className="text-sm text-destructive">{fieldErrors.requestMessage}</p>}
        </div>

        <div className="flex gap-3">
          <Button type="button" variant="outline" className="flex-1" onClick={() => router.push("/dashboard/my-donation-requests")}>Cancel</Button>
          <Button type="submit" className="flex-1" disabled={saving}>{saving && <Loader2 className="mr-2 size-4 animate-spin" />}Update Request</Button>
        </div>
      </form>
    </div>
  );
}
