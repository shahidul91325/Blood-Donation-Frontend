"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2, ShieldCheck, ShieldOff, UserCog, Crown, MoreVertical } from "lucide-react";
import { apiGet, apiPatch, getApiErrorMessage } from "@/lib/api";
import type { User, PaginationMeta } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type ActionDialog = {
  user: User;
  action: "block" | "unblock" | "promote" | "demote" | "make-admin";
};

export function AllUsersClient() {
  const [users, setUsers] = useState<User[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [dialog, setDialog] = useState<ActionDialog | null>(null);
  const [acting, setActing] = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: "10" });
      if (statusFilter) params.set("status", statusFilter);
      const res = await apiGet<User[]>(`/users?${params}`);
      setUsers(res.data);
      setMeta(res.meta ?? null);
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleAction = async () => {
    if (!dialog) return;
    setActing(true);
    try {
      const { user: u, action } = dialog;
      if (action === "block" || action === "unblock") {
        await apiPatch(`/users/${u.id}/status`, { status: action === "block" ? "blocked" : "active" });
      } else if (action === "make-admin") {
        await apiPatch(`/users/${u.id}/role`, { role: "admin" });
      } else {
        await apiPatch(`/users/${u.id}/role`, { role: action === "promote" ? "volunteer" : "donor" });
      }
      toast.success(`User ${action}ed successfully`);
      setDialog(null);
      fetchUsers();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setActing(false);
    }
  };

  const getDialogMessage = () => {
    if (!dialog) return "";
    const { user: u, action } = dialog;
    switch (action) {
      case "block": return `Block ${u.name}? They won't be able to create donation requests.`;
      case "unblock": return `Unblock ${u.name}? They will regain full access.`;
      case "promote": return `Promote ${u.name} to Volunteer? They'll be able to manage donation requests.`;
      case "demote": return `Demote ${u.name} back to Donor?`;
      case "make-admin": return `Make ${u.name} an Admin? They will have full platform access.`;
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">All Users</h1>

      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">Filter:</span>
        {["", "active", "blocked"].map((s) => (
          <button key={s} onClick={() => { setStatusFilter(s); setPage(1); }} className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${statusFilter === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>{s ? s.charAt(0).toUpperCase() + s.slice(1) : "All"}</button>
        ))}
      </div>

      {loading ? (
        <div className="rounded-xl border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead><TableHead>Blood Group</TableHead><TableHead>Location</TableHead><TableHead>Role</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><div className="flex items-center gap-3"><Skeleton className="size-8 rounded-full" /><div className="space-y-1"><Skeleton className="h-4 w-24" /><Skeleton className="h-3 w-32" /></div></div></TableCell>
                  <TableCell><Skeleton className="h-4 w-10" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-28" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-16 rounded-full" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-14 rounded-full" /></TableCell>
                  <TableCell><Skeleton className="ml-auto h-8 w-20" /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : users.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-12 text-center">
          <p className="text-muted-foreground">No users found.</p>
        </div>
      ) : (
        <>
          <div className="rounded-xl border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Blood Group</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="size-8">
                          <AvatarImage src={u.avatar ?? undefined} alt={u.name} />
                          <AvatarFallback className="text-xs">{u.name.charAt(0).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{u.name}</p>
                          <p className="text-xs text-muted-foreground">{u.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{u.bloodGroup}</TableCell>
                    <TableCell>{u.upazila}, {u.district}</TableCell>
                    <TableCell><Badge variant="outline" className="capitalize">{u.role}</Badge></TableCell>
                    <TableCell><Badge variant="secondary" className={u.status === "active" ? "bg-green-500/15 text-green-700 dark:text-green-400" : "bg-red-500/15 text-red-700 dark:text-red-400"}>{u.status}</Badge></TableCell>
                    <TableCell className="text-right">
                      {u.role !== "admin" ? (
                        <DropdownMenu>
                          <DropdownMenuTrigger className="inline-flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-muted">
                            <MoreVertical className="size-4" />
                          </DropdownMenuTrigger>

                          <DropdownMenuContent align="end">
                            {u.status === "active" ? (
                              <DropdownMenuItem onClick={() => setDialog({ user: u, action: "block" })} className="text-destructive">
                                <ShieldOff className="mr-2 size-4" />Block User
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem onClick={() => setDialog({ user: u, action: "unblock" })}>
                                <ShieldCheck className="mr-2 size-4 text-green-600" />Unblock User
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            {u.role === "donor" && (
                              <DropdownMenuItem onClick={() => setDialog({ user: u, action: "promote" })}>
                                <UserCog className="mr-2 size-4" />Make Volunteer
                              </DropdownMenuItem>
                            )}
                            {u.role === "volunteer" && (
                              <DropdownMenuItem onClick={() => setDialog({ user: u, action: "demote" })}>
                                <UserCog className="mr-2 size-4 text-orange-500" />Demote to Donor
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem onClick={() => setDialog({ user: u, action: "make-admin" })}>
                              <Crown className="mr-2 size-4 text-amber-500" />Make Admin
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      ) : (
                        <span className="text-xs text-muted-foreground">-</span>
                      )}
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

      <Dialog open={!!dialog} onOpenChange={() => setDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="capitalize">{dialog?.action} User</DialogTitle>
            <DialogDescription>{getDialogMessage()}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialog(null)}>Cancel</Button>
            <Button onClick={handleAction} disabled={acting} variant={dialog?.action === "block" ? "destructive" : "default"}>{acting && <Loader2 className="mr-1 size-4 animate-spin" />}Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
