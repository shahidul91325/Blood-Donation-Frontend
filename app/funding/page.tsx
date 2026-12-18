import { Suspense } from "react";
import { FundingClient } from "./funding-client";

export const instant = false;

export default function FundingPage() {
  return (
    <Suspense>
      <FundingClient />
    </Suspense>
  );
}
