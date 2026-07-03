import { LoginPage } from "@/components/login-page";

export default function LoginRoute({
  searchParams,
}: {
  searchParams?: { error?: string };
}) {
  return (
    <LoginPage
      error={searchParams?.error === "invalid" ? "Akun tidak cocok. Periksa username dan password admin." : undefined}
    />
  );
}
