"use client";

import { Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui";
import { generateWebsiteAction } from "@/server/actions/websites";

/** Starts research (when not done yet) and the website build for one request. */
export function GenerateForRequest({ businessId, hasResearch }: { businessId: string; hasResearch: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <Button
      variant="primary"
      size="sm"
      loading={pending}
      onClick={() =>
        start(async () => {
          const r = await generateWebsiteAction(businessId, { withResearch: !hasResearch });
          if (!r.ok) return void toast.error(r.error);
          toast.success(hasResearch ? "Website generation started" : "Research and website generation started");
          router.refresh();
        })
      }
    >
      <Sparkles className="h-3.5 w-3.5" /> Generate website
    </Button>
  );
}
