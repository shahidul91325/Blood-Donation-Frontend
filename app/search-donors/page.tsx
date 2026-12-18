"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Loader2, Search, Droplets, MapPin } from "lucide-react";
import { apiGet, getApiErrorMessage } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/types";
import type { User } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import locationData from "@/data/bangladesh-locations.json";

type District = { name: string; upazilas: string[] };

export default function SearchDonorsPage() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [donors, setDonors] = useState<User[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const districts = locationData as District[];
  const upazilas = useMemo(() => districts.find((d) => d.name === district)?.upazilas ?? [], [district, districts]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bloodGroup) { toast.error("Please select a blood group"); return; }
    setLoading(true);
    try {
      const params = new URLSearchParams({ bloodGroup });
      if (district) params.set("district", district);
      if (upazila) params.set("upazila", upazila);
      const res = await apiGet<User[]>(`/donors/search?${params}`);
      setDonors(res.data);
      setSearched(true);
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <SiteHeader />
    <main className="flex-1">
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Search Blood Donors</h1>
        <p className="mt-2 text-muted-foreground">Find voluntary blood donors by blood group and location.</p>
      </div>

      <form onSubmit={handleSearch} className="mx-auto mb-10 flex max-w-3xl flex-wrap items-end gap-4 rounded-xl border border-border p-6">
        <div className="min-w-[140px] flex-1 space-y-2">
          <label className="text-sm font-medium">Blood Group *</label>
          <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
            <option value="">Select</option>
            {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
          </select>
        </div>
        <div className="min-w-[160px] flex-1 space-y-2">
          <label className="text-sm font-medium">District</label>
          <select value={district} onChange={(e) => { setDistrict(e.target.value); setUpazila(""); }} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
            <option value="">Any</option>
            {districts.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
          </select>
        </div>
        <div className="min-w-[160px] flex-1 space-y-2">
          <label className="text-sm font-medium">Upazila</label>
          <select value={upazila} onChange={(e) => setUpazila(e.target.value)} disabled={!district} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm disabled:opacity-50">
            <option value="">Any</option>
            {upazilas.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
        <Button type="submit" disabled={loading} className="h-10">
          {loading ? <Loader2 className="mr-2 size-4 animate-spin" /> : <Search className="mr-2 size-4" />}Search
        </Button>
      </form>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="flex items-center gap-4 p-6">
                <Skeleton className="size-14 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-28" />
                  <Skeleton className="h-5 w-14 rounded-full" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : searched && donors.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-16 text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-muted">
            <Search className="size-7 text-muted-foreground" />
          </div>
          <p className="text-lg font-medium">No donors found</p>
          <p className="mt-1 text-sm text-muted-foreground">Try a different blood group or location.</p>
        </div>
      ) : donors.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {donors.map((d) => (
            <Card key={d.id} className="transition-all hover:shadow-lg hover:-translate-y-0.5">
              <CardContent className="flex items-center gap-4 p-6">
                <Avatar className="size-14 ring-2 ring-primary/10">
                  <AvatarImage src={d.avatar ?? undefined} alt={d.name} />
                  <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">{d.name.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1.5">
                  <p className="font-semibold">{d.name}</p>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-primary/10 text-primary"><Droplets className="mr-1 size-3" />{d.bloodGroup}</Badge>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="size-3" />{d.upazila}, {d.district}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : null}
    </div>
    </main>
    <SiteFooter />
    </>
  );
}
