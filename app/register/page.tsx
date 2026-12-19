"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Droplet, Loader2, Upload, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { getApiErrorMessage, getApiFieldErrors } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import locationData from "@/data/bangladesh-locations.json";

type District = { name: string; upazilas: string[] };

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [district, setDistrict] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const districts = locationData as District[];
  const upazilas = useMemo(() => districts.find((d) => d.name === district)?.upazilas ?? [], [district, districts]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setErrors({});
    setLoading(true);

    try {
      let avatarUrl: string | undefined;
      if (avatarFile) {
        const imgbbKey = process.env.NEXT_PUBLIC_IMAGEBB_API_KEY;
        if (imgbbKey) {
          const imgForm = new FormData();
          imgForm.append("image", avatarFile);
          const imgRes = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbKey}`, { method: "POST", body: imgForm });
          const imgJson = await imgRes.json() as { success: boolean; data?: { url?: string } };
          if (imgJson.success && imgJson.data?.url) avatarUrl = imgJson.data.url;
        }
      }
      await register({
        name: form.get("name") as string,
        email: form.get("email") as string,
        password: form.get("password") as string,
        confirm_password: form.get("confirm_password") as string,
        bloodGroup: form.get("bloodGroup") as string,
        district: form.get("district") as string,
        upazila: form.get("upazila") as string,
        avatar: avatarUrl,
      });
      toast.success("Registration successful!");
      router.push("/dashboard");
    } catch (err) {
      const fieldErrors = getApiFieldErrors(err);
      if (fieldErrors) setErrors(fieldErrors);
      toast.error(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-10">
      <div className="w-full max-w-lg space-y-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Droplet className="size-5" />
            </span>
            Blood Donation
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight">Create an account</h1>
          <p className="text-sm text-muted-foreground">Join as a voluntary blood donor</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" name="name" required placeholder="Your full name" />
              {errors.name && <p className="text-xs text-destructive">{errors.name[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required placeholder="you@example.com" />
              {errors.email && <p className="text-xs text-destructive">{errors.email[0]}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Avatar (optional)</Label>
            <div className="flex items-center gap-4">
              {avatarPreview ? (
                <img src={avatarPreview} alt="Preview" className="size-12 rounded-full border border-border object-cover" />
              ) : (
                <div className="flex size-12 items-center justify-center rounded-full border border-dashed border-border bg-muted">
                  <Upload className="size-5 text-muted-foreground" />
                </div>
              )}
              <div>
                <label className="cursor-pointer text-sm font-medium text-primary hover:underline">
                  {avatarPreview ? "Change photo" : "Upload a photo"}
                  <input type="file" accept="image/*" className="sr-only" onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setAvatarFile(file);
                      setAvatarPreview(URL.createObjectURL(file));
                    }
                  }} />
                </label>
                <p className="text-xs text-muted-foreground">JPG, PNG, GIF up to 5MB</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bloodGroup">Blood Group</Label>
            <select id="bloodGroup" name="bloodGroup" required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="district">District</Label>
              <select id="district" name="district" required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" value={district} onChange={(e) => setDistrict(e.target.value)}>
                <option value="">Select district</option>
                {districts.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="upazila">Upazila</Label>
              <select id="upazila" name="upazila" required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <option value="">Select upazila</option>
                {upazilas.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input id="password" name="password" type={showPassword ? "text" : "password"} required placeholder="Min 8 characters" className="pr-10" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground" tabIndex={-1}>
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-destructive">{errors.password[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm_password">Confirm Password</Label>
              <div className="relative">
                <Input id="confirm_password" name="confirm_password" type={showConfirm ? "text" : "password"} required placeholder="Re-enter password" className="pr-10" />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground" tabIndex={-1}>
                  {showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {errors.confirm_password && <p className="text-xs text-destructive">{errors.confirm_password[0]}</p>}
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading && <Loader2 className="size-4 animate-spin" />}
            Create Account
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
