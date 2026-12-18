import { AuthForm } from "@/components/auth";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Reset Password",
  "Access your Shriji Art account.",
  "/forgot-password",
  true,
);
export default function Page() {
  return <AuthForm mode="forgot-password" />;
}
