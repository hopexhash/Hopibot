"use client";

import { Bell, BellOff, Share, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { removePushSubscriptionAction, savePushSubscriptionAction, testPushAction } from "@/server/actions/push";

type State = "unsupported" | "install" | "off" | "on" | "blocked";

function keyBytes(base64: string) {
  const pad = "=".repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

const DISMISS = "hopi-push-banner-dismissed";

/**
 * Push notifications for the HOPI app. On an iPhone they only work once HOPI is added to the
 * home screen (Apple's rule), so there the banner explains that first.
 */
export function useNotifications(vapidKey: string | null) {
  const [state, setState] = useState<State>("unsupported");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
    const standalone = window.matchMedia("(display-mode: standalone)").matches || (navigator as { standalone?: boolean }).standalone === true;
    if (!("PushManager" in window) || !("Notification" in window) || !vapidKey) {
      setState(ios && !standalone ? "install" : "unsupported");
      return;
    }
    if (Notification.permission === "denied") return setState("blocked");
    navigator.serviceWorker.ready.then((reg) => reg.pushManager.getSubscription()).then((sub) => setState(sub && Notification.permission === "granted" ? "on" : "off"));
  }, [vapidKey]);

  const turnOn = useCallback(async () => {
    if (!vapidKey) return;
    setBusy(true);
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setState(permission === "denied" ? "blocked" : "off");
        return void toast.error("Notifications were not allowed.");
      }
      const reg = await navigator.serviceWorker.ready;
      const sub = (await reg.pushManager.getSubscription()) ?? (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(vapidKey) }));
      const r = await savePushSubscriptionAction(sub.toJSON(), navigator.userAgent);
      if (!r.ok) return void toast.error(r.error);
      setState("on");
      const t = await testPushAction();
      toast.success(t.ok ? "Notifications are on. A test notification is on its way." : "Notifications are on.");
    } catch (err) {
      toast.error(`Notifications could not be turned on: ${(err as Error).message}`);
    } finally {
      setBusy(false);
    }
  }, [vapidKey]);

  const turnOff = useCallback(async () => {
    setBusy(true);
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (sub) {
        await removePushSubscriptionAction(sub.endpoint);
        await sub.unsubscribe();
      }
      setState("off");
      toast.success("Notifications are off on this device.");
    } finally {
      setBusy(false);
    }
  }, []);

  return { state, busy, turnOn, turnOff };
}

/** A small banner on top of the pages until notifications are on (or it is closed). */
export function NotificationBanner({ n }: { n: ReturnType<typeof useNotifications> }) {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    try {
      setHidden(localStorage.getItem(DISMISS) === "1");
    } catch {
      setHidden(false);
    }
  }, []);
  if (hidden || (n.state !== "off" && n.state !== "install")) return null;
  const close = () => {
    setHidden(true);
    try {
      localStorage.setItem(DISMISS, "1");
    } catch {}
  };
  return (
    <div className="mx-auto mb-6 max-w-6xl animate-fade-in px-4 sm:px-8">
      <div className="flex items-start gap-3 rounded-2xl border border-black/[0.08] bg-[#fbf9f4] p-4">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/15 text-[#b83312]">
          <Bell className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1 text-[13.5px] leading-snug">
          {n.state === "install" ? (
            <>
              <p className="font-semibold">Get notifications on your iPhone</p>
              <p className="mt-0.5 text-[#55534d]">
                Tap <Share className="inline h-3.5 w-3.5 -translate-y-px" /> Share, then <b className="font-semibold text-[#0c0c0d]">Add to Home Screen</b>. Open HOPI from your home screen and turn notifications on there.
              </p>
            </>
          ) : (
            <>
              <p className="font-semibold">Turn on notifications</p>
              <p className="mt-0.5 text-[#55534d]">For new website requests, new qualified leads and websites ready to approve.</p>
              <button type="button" onClick={n.turnOn} disabled={n.busy} className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0c0c0d] px-4 text-[13px] font-semibold text-[#f2eee6] disabled:opacity-50">
                <Bell className="h-3.5 w-3.5" /> {n.busy ? "Turning on…" : "Turn on"}
              </button>
            </>
          )}
        </div>
        <button type="button" onClick={close} aria-label="Close" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#8a877f] hover:bg-black/[0.05]">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/** The line in the … menu. */
export function NotificationMenuItem({ n, className }: { n: ReturnType<typeof useNotifications>; className: string }) {
  if (n.state === "unsupported") return null;
  if (n.state === "install") {
    return (
      <p className={className}>
        <Bell className="h-4 w-4 text-[#55534d]" /> Add to Home Screen for notifications
      </p>
    );
  }
  if (n.state === "blocked") {
    return (
      <p className={className}>
        <BellOff className="h-4 w-4 text-[#55534d]" /> Notifications blocked in Settings
      </p>
    );
  }
  return (
    <button type="button" className={className} disabled={n.busy} onClick={n.state === "on" ? n.turnOff : n.turnOn}>
      {n.state === "on" ? <BellOff className="h-4 w-4 text-[#55534d]" /> : <Bell className="h-4 w-4 text-[#55534d]" />}
      {n.state === "on" ? "Turn notifications off" : "Turn notifications on"}
    </button>
  );
}
