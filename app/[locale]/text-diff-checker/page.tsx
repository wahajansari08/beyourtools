import type { Metadata } from "next";
import { localizeMetadata } from "@/lib/i18n-content";
import { getGeneralTool } from "@/lib/general-tools-config";
import { notFound } from "next/navigation";
import GeneralToolPageShell, { generalToolMetadata } from "@/components/general/GeneralToolPageShell";
import TextDiffClient from "./TextDiffClient";

const __enMetadata: Metadata = generalToolMetadata(getGeneralTool("text-diff-checker")!);

export default function Page() {
  const tool = getGeneralTool("text-diff-checker");
  if (!tool) notFound();
  return <GeneralToolPageShell tool={tool} client={<TextDiffClient />} />;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return localizeMetadata(locale, "text-diff-checker", __enMetadata);
}
