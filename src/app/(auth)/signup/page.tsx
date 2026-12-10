import { AuthForm } from "../auth-form";
import { signup } from "../actions";

export const metadata = { title: "Create account" };

export default function SignupPage() {
  return (
    <AuthForm
      title="Create your account"
      subtitle="Print your first label in a few minutes. No card needed."
      action={signup}
      submit="Create account"
      pending="Creating account…"
      fields={[
        { name: "name", label: "Your name", autoComplete: "name" },
        { name: "company", label: "Business name", autoComplete: "organization" },
        { name: "email", label: "Email", type: "email", autoComplete: "email" },
        { name: "password", label: "Password (8+ characters)", type: "password", autoComplete: "new-password" },
      ]}
      footer={{ text: "Already have an account?", linkText: "Sign in", href: "/login" }}
    />
  );
}
