import { AuthForm } from "@/components/auth";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Sign In",
  "Access your Shriji Art account.",
  "/login",
  true,
);
export default function Page() {
  return <AuthForm mode="login" />;
}
