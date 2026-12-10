import { AuthForm } from "../auth-form";
import { login } from "../actions";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthForm
      title="Sign in"
      subtitle="Welcome back."
      action={login}
      submit="Sign in"
      pending="Signing in…"
      fields={[
        { name: "email", label: "Email", type: "email", autoComplete: "email" },
        { name: "password", label: "Password", type: "password", autoComplete: "current-password" },
      ]}
      footer={{ text: "New here?", linkText: "Create an account", href: "/signup" }}
    />
  );
}
