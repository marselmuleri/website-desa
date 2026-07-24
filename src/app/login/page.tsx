import { LoginPage } from "@/components/login-page";

export default async function LoginRoute({
  searchParams,
}: {
  searchParams?: Promise<{ error?: string }>;
}) {
  const resolvedSearchParams = await searchParams;

  return (
    <LoginPage
      error={resolvedSearchParams?.error === "invalid" ? "Akun tidak cocok. Periksa username dan password admin." : undefined}
    />
  );
}
