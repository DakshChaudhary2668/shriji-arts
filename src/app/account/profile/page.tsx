import { ProfileForm } from "@/components/account";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Account Details",
  "Edit your local Shriji Art demo profile.",
  "/account/profile",
  true,
);
export default function Profile() {
  return <ProfileForm />;
}
