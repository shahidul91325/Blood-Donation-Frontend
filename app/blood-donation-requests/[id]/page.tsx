import { DonationRequestDetail } from "./detail";

export const instant = false;

export default async function DonationRequestDetailPage(props: PageProps<"/blood-donation-requests/[id]">) {
  const { id } = await props.params;
  return <DonationRequestDetail id={id} />;
}
