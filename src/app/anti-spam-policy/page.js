import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
import AntiSpamPolicy from "../components/anti-spam-policy/Anti-Spam-Page";

export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/anti-spam-policy" },
  title: "Anti Spam Policy | Crescentic Digital",
  description:
    "Crescentic Digital is committed to respectful business relationships and maintaining a zero-tolerance policy against unsolicited bulk emails and spam.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/anti-spam-policy",
  },
  keywords: [
    "Anti-Spam Policy",
    "Crescentic Digital",
    "Email Spam Prevention",
    "Email Marketing Compliance",
    "Consent-Based Communications",
    "Unsubscribe Policy",
    "Email Privacy",
  ],
};

export default function Page() {
  return <AntiSpamPolicy />;
}
