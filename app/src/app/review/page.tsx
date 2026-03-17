import { ReviewClient } from "@/components/ReviewClient";

export default async function ReviewPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const raw = sp.token;
  const token =
    typeof raw === "string" ? raw : Array.isArray(raw) ? raw[0] : undefined;

  return <ReviewClient initialToken={token?.trim() || undefined} />;
}

