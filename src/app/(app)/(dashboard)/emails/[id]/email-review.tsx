"use client";

import { Check, FlaskConical, Send, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button, Dialog, Field, Input, Textarea } from "@/components/ui";
import {
  approveAndSendAction,
  queueFollowUpAction,
  rejectEmailAction,
  sendEmailTestAction,
  updateEmailAction,
} from "@/server/actions/emails";

type Res = { ok: true } | { ok: false; error: string };

export function EmailReview({
  email,
  canAdmin,
  checks,
  publishedSource = null,
}: {
  publishedSource?: string | null;
  email: {
    id: string;
    subject: string;
    bodyText: string;
    toEmail: string | null;
    status: string;
    kind: string;
    blockedReason: string | null;
  };
  canAdmin: boolean;
  checks: { label: string; ok: boolean }[];
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [subject, setSubject] = useState(email.subject);
  const [body, setBody] = useState(email.bodyText);
  const [to, setTo] = useState(email.toEmail ?? "");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [testOpen, setTestOpen] = useState(false);
  const [testTo, setTestTo] = useState("");
  const [lawful, setLawful] = useState(false);
  const [isBusiness, setIsBusiness] = useState(false);
  const [published, setPublished] = useState(false);
  // Blocked only for the recorded permission, which can be confirmed in the dialog.
  const blocked = Boolean(email.blockedReason) && !publishedSource;
  const editable = ["draft", "awaiting_approval", "blocked"].includes(
    email.status,
  );
  const dirty =
    subject !== email.subject ||
    body !== email.bodyText ||
    to !== (email.toEmail ?? "");
  const run = (fn: () => Promise<Res>, msg: string, after?: () => void) =>
    start(async () => {
      const r = await fn();
      if (!r.ok) return void toast.error(r.error);
      toast.success(msg);
      after?.();
      router.refresh();
    });

  return (
    <div className="space-y-4">
      <Field label="To">
        <Input
          value={to}
          onChange={(e) => setTo(e.target.value)}
          disabled={!editable}
          placeholder="Recipient (published business address)"
        />
      </Field>
      <Field label="Subject">
        <Input
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          disabled={!editable}
        />
      </Field>
      <Field
        label="Message"
        hint="Plain text. The identification and opt-out footer is required and cannot be removed."
      >
        <Textarea
          rows={18}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          disabled={!editable}
          className="font-[inherit] leading-relaxed"
        />
      </Field>
      <div className="flex flex-wrap items-center justify-end gap-2">
        {editable && (
          <Button
            disabled={!dirty}
            loading={pending}
            onClick={() =>
              run(
                () =>
                  updateEmailAction(email.id, {
                    subject,
                    bodyText: body,
                    toEmail: to || null,
                  }) as Promise<Res>,
                "Saved",
              )
            }
          >
            Save changes
          </Button>
        )}
        {email.kind === "follow_up" && email.status === "draft" && (
          <Button
            variant="primary"
            loading={pending}
            onClick={() =>
              run(
                () => queueFollowUpAction(email.id) as Promise<Res>,
                "Follow-up queued for approval",
              )
            }
          >
            Queue for approval
          </Button>
        )}
        {["draft", "awaiting_approval", "blocked"].includes(email.status) && (
          <Button
            variant="danger-ghost"
            loading={pending}
            onClick={() =>
              run(
                () => rejectEmailAction(email.id) as Promise<Res>,
                "Email cancelled",
              )
            }
          >
            <X /> Reject
          </Button>
        )}
        {email.status === "awaiting_approval" && (
          <>
            <Button
              disabled={dirty || pending}
              onClick={() => {
                try {
                  setTestTo((v) => v || localStorage.getItem("hopi-test-email") || "");
                } catch {}
                setTestOpen(true);
              }}
            >
              <FlaskConical /> Send test to myself
            </Button>
            <Button
              variant="success"
              disabled={
                !canAdmin ||
                dirty ||
                blocked ||
                checks.some((c) => !c.ok)
              }
              onClick={() => setConfirmOpen(true)}
            >
              <Send /> Approve & send
            </Button>
          </>
        )}
      </div>
      {email.status === "awaiting_approval" && !canAdmin && (
        <p className="text-right text-xs text-muted">
          Only administrators can approve outreach.
        </p>
      )}
      {dirty && email.status === "awaiting_approval" && (
        <p className="text-right text-xs text-muted">
          Save your edits before approving.
        </p>
      )}

      <Dialog
        open={testOpen}
        onOpenChange={setTestOpen}
        title="Send a test copy"
        description="The same e-mail, marked as a test, goes only to the address below. The business does not receive anything."
        footer={
          <Button
            variant="primary"
            disabled={pending || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(testTo.trim())}
            onClick={() =>
              start(async () => {
                const to = testTo.trim();
                const r = await sendEmailTestAction(email.id, to);
                if (!r.ok) return void toast.error(r.error);
                try {
                  localStorage.setItem("hopi-test-email", to);
                } catch {}
                toast.success(`Test copy sent to ${r.data.to}`);
                setTestOpen(false);
              })
            }
          >
            <Send /> Send test
          </Button>
        }
      >
        <Field label="Send the test to">
          <Input type="email" inputMode="email" autoComplete="email" value={testTo} onChange={(e) => setTestTo(e.target.value)} placeholder="you@example.com" />
        </Field>
      </Dialog>
      <Dialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Approve and send this email?"
        description="Once sent, an email cannot be recalled. Dutch law (Telecommunicatiewet art. 11.7) requires prior consent for unsolicited electronic marketing to natural persons, including sole traders (eenmanszaak)."
        footer={
          <Button
            variant="success"
            loading={pending}
            disabled={!lawful || !isBusiness || (Boolean(publishedSource) && !published)}
            onClick={() =>
              run(
                () =>
                  approveAndSendAction(email.id, {
                    lawfulBasisConfirmed: lawful as true,
                    recipientIsBusiness: isBusiness as true,
                    publishedAddressConfirmed: published,
                  }) as Promise<Res>,
                "Approved — sending now",
                () => setConfirmOpen(false),
              )
            }
          >
            <Check /> Approve & send
          </Button>
        }
      >
        <div className="space-y-3 text-[13px]">
          <p>
            Recipient: <b>{email.toEmail}</b>
          </p>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              className="mt-1 accent-[var(--accent)]"
              checked={isBusiness}
              onChange={(e) => setIsBusiness(e.target.checked)}
            />
            The recipient is a legal entity (e.g. B.V., V.O.F., stichting) using
            a published business address — not a private individual or sole
            trader without consent.
          </label>
          {publishedSource && (
            <label className="flex items-start gap-2">
              <input
                type="checkbox"
                className="mt-1 accent-[var(--accent)]"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
              />
              <span>
                I opened{" "}
                <a href={publishedSource} target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">
                  the page where this address was found
                </a>
                : the business published it itself for being contacted. This is recorded on the business as the lawful basis.
              </span>
            </label>
          )}
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              className="mt-1 accent-[var(--accent)]"
              checked={lawful}
              onChange={(e) => setLawful(e.target.checked)}
            />
            I have reviewed the content: it is accurate, not misleading,
            contains no fake urgency, and we have a lawful basis to send it.
          </label>
        </div>
      </Dialog>
    </div>
  );
}
