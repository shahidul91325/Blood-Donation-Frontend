"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Pencil, Save, X, Loader2, Camera } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { apiPatch, getApiErrorMessage } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/types";
import type { User } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import locationData from "@/data/bangladesh-locations.json";

type District = { name: string; upazilas: string[] };

export function ProfileClient() {
  const { user, refreshUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [form, setForm] = useState({
    name: user?.name ?? "",
    bloodGroup: user?.bloodGroup ?? "",
    district: user?.district ?? "",
    upazila: user?.upazila ?? "",
  });

  const districts = locationData as District[];
  const upazilas = useMemo(() => districts.find((d) => d.name === form.district)?.upazilas ?? [], [form.district, districts]);

  if (!user) return null;

  const handleEdit = () => {
    setForm({ name: user.name, bloodGroup: user.bloodGroup, district: user.district, upazila: user.upazila });
    setEditing(true);
  };

  const handleCancel = () => setEditing(false);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const imgbbKey = process.env.NEXT_PUBLIC_IMAGEBB_API_KEY;
      if (!imgbbKey) {
        toast.error("Image upload is not configured");
        return;
      }
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbKey}`, { method: "POST", body: formData });
      const json = await res.json() as { success: boolean; data?: { url?: string } };
      if (!json.success || !json.data?.url) {
        toast.error("Image upload failed");
        return;
      }
      await apiPatch<User>("/users/me", { avatar: json.data.url });
      await refreshUser();
      toast.success("Avatar updated!");
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setUploadingAvatar(false);
      e.target.value = "";
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await apiPatch<User>("/users/me", form);
      await refreshUser();
      setEditing(false);
      toast.success("Profile updated!");
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
        {!editing ? (
          <Button variant="outline" size="sm" onClick={handleEdit}><Pencil className="mr-2 size-4" />Edit</Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleCancel}><X className="mr-1 size-4" />Cancel</Button>
            <Button size="sm" onClick={handleSave} disabled={loading}>{loading ? <Loader2 className="mr-1 size-4 animate-spin" /> : <Save className="mr-1 size-4" />}Save</Button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Avatar className="size-16">
            <AvatarImage src={user.avatar ?? undefined} alt={user.name} />
            <AvatarFallback className="text-lg">{user.name.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <label className="absolute -bottom-1 -right-1 flex size-7 cursor-pointer items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground transition-colors hover:bg-primary/90">
            {uploadingAvatar ? <Loader2 className="size-3.5 animate-spin" /> : <Camera className="size-3.5" />}
            <input type="file" accept="image/*" className="sr-only" onChange={handleAvatarUpload} disabled={uploadingAvatar} />
          </label>
        </div>
        <div>
          <p className="font-medium">{user.name}</p>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
      </div>

      <div className="space-y-4 rounded-xl border border-border p-6">
        <div className="space-y-2">
          <Label>Email</Label>
          <Input value={user.email} disabled className="bg-muted/50" />
        </div>

        <div className="space-y-2">
          <Label>Full Name</Label>
          <Input value={editing ? form.name : user.name} disabled={!editing} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
        </div>

        <div className="space-y-2">
          <Label>Blood Group</Label>
          <select value={editing ? form.bloodGroup : user.bloodGroup} disabled={!editing} onChange={(e) => setForm((p) => ({ ...p, bloodGroup: e.target.value }))} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50">
            {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>District</Label>
            <select value={editing ? form.district : user.district} disabled={!editing} onChange={(e) => setForm((p) => ({ ...p, district: e.target.value, upazila: "" }))} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50">
              <option value="">Select district</option>
              {districts.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <Label>Upazila</Label>
            <select value={editing ? form.upazila : user.upazila} disabled={!editing} onChange={(e) => setForm((p) => ({ ...p, upazila: e.target.value }))} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50">
              <option value="">Select upazila</option>
              {upazilas.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
