import { AuthForm } from "@/components/auth";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Create Account",
  "Access your Shriji Art account.",
  "/register",
  true,
);
export default function Page() {
  return <AuthForm mode="register" />;
}
