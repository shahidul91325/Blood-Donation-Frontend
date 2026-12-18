"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Loader2, Search, Droplets, MapPin, Mail, Users } from "lucide-react";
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
  const upazilas = useMemo(
    () => districts.find((d) => d.name === district)?.upazilas ?? [],
    [district, districts],
  );

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bloodGroup) {
      toast.error("Please select a blood group");
      return;
    }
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

  const handleReset = () => {
    setBloodGroup("");
    setDistrict("");
    setUpazila("");
    setDonors([]);
    setSearched(false);
  };

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          {/* Header */}
          <div className="mb-10 text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10">
              <Droplets className="size-7 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Search Blood Donors
            </h1>
            <p className="mt-2 text-muted-foreground">
              Find voluntary blood donors by blood group and location
            </p>
          </div>

          {/* Search form */}
          <form
            onSubmit={handleSearch}
            className="mx-auto mb-10 max-w-3xl rounded-2xl border border-border bg-card p-6 shadow-sm"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Blood Group *</label>
                <select
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  required
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Select group</option>
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">District</label>
                <select
                  value={district}
                  onChange={(e) => {
                    setDistrict(e.target.value);
                    setUpazila("");
                  }}
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Any district</option>
                  {districts.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Upazila</label>
                <select
                  value={upazila}
                  onChange={(e) => setUpazila(e.target.value)}
                  disabled={!district}
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Any upazila</option>
                  {upazilas.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end gap-2">
                <Button
                  type="submit"
                  disabled={loading}
                  className="h-10 flex-1"
                >
                  {loading ? (
                    <Loader2 className="mr-2 size-4 animate-spin" />
                  ) : (
                    <Search className="mr-2 size-4" />
                  )}
                  Search
                </Button>
                {searched && (
                  <Button
                    type="button"
                    variant="outline"
                    className="h-10"
                    onClick={handleReset}
                  >
                    Reset
                  </Button>
                )}
              </div>
            </div>
          </form>

          {/* Results */}
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <Skeleton className="size-14 rounded-full" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-5 w-28" />
                        <Skeleton className="h-5 w-16 rounded-full" />
                        <Skeleton className="h-4 w-36" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : searched && donors.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-16 text-center">
              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
                <Search className="size-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold">No donors found</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                No active donors match your search for{" "}
                <span className="font-medium text-foreground">
                  {bloodGroup}
                </span>
                {district && (
                  <>
                    {" "}
                    in{" "}
                    <span className="font-medium text-foreground">
                      {district}
                    </span>
                  </>
                )}
                . Try broadening your search by removing the district filter.
              </p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={handleReset}
              >
                Clear Filters
              </Button>
            </div>
          ) : donors.length > 0 ? (
            <>
              <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="size-4" />
                <span>
                  Found{" "}
                  <span className="font-medium text-foreground">
                    {donors.length}
                  </span>{" "}
                  donor{donors.length !== 1 ? "s" : ""}
                </span>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {donors.map((d) => (
                  <Card
                    key={d.id}
                    className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-0.5"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Avatar className="size-14 ring-2 ring-primary/10">
                          <AvatarImage
                            src={d.avatar ?? undefined}
                            alt={d.name}
                          />
                          <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                            {d.name.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-2">
                          <div>
                            <p className="font-semibold">{d.name}</p>
                            <Badge className="mt-1 bg-primary/10 text-primary hover:bg-primary/15">
                              <Droplets className="mr-1 size-3" />
                              {d.bloodGroup}
                            </Badge>
                          </div>
                          <div className="space-y-1 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1.5">
                              <MapPin className="size-3.5 shrink-0" />
                              <span>
                                {d.upazila}, {d.district}
                              </span>
                            </div>
                            {d.email && (
                              <div className="flex items-center gap-1.5">
                                <Mail className="size-3.5 shrink-0" />
                                <span className="truncate">{d.email}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-border p-16 text-center">
              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/5">
                <Droplets className="size-8 text-primary/40" />
              </div>
              <h3 className="text-lg font-semibold">Find Blood Donors</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                Select a blood group and optionally a district to search for
                available donors in your area.
              </p>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
