import { redirect } from "next/navigation";
import { getAuth } from "@/server/auth";
import { signInAction, signInWithCodeAction } from "@/server/actions/auth";
import { AuthForm } from "../auth-form";

export const metadata = {
  title: "Sign in",
  // Signing in at wearehopi.nl/live: this page can be added to the iPhone home screen as the HOPI app.
  manifest: "/live.webmanifest",
  appleWebApp: { capable: true, title: "HOPI", statusBarStyle: "default" as const },
};

// With a secret sign-in address, /signup does not exist for visitors, so no link to it.
export default async function LoginPage() {
  if (await getAuth()) redirect("/console");
  return <AuthForm mode="login" action={signInAction} codeAction={signInWithCodeAction} signupEnabled={process.env.ALLOW_SIGNUP !== "false" && !process.env.CONTROL_PATH} />;
}
