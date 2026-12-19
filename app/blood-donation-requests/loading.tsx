import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LoadingSpinner } from "@/components/loading-spinner";

export default function DonationRequestsLoading() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <LoadingSpinner />
      </main>
      <SiteFooter />
    </>
  );
}
