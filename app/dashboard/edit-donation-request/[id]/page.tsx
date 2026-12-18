import { EditRequestClient } from "./edit-request-client";

export const instant = false;

export default async function EditDonationRequestPage(props: PageProps<"/dashboard/edit-donation-request/[id]">) {
  const { id } = await props.params;
  return <EditRequestClient id={id} />;
}
