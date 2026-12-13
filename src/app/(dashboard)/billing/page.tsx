"use client";

import Button from "@/components/Button";
import { Skeleton } from "@/components/Skeleton";
import { fetchApi } from "@/lib/api-client";
import {
  ArrowRight,
  Download,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";

interface BillingMerchant {
  planTier?: string;
  polarCustomerId?: string;
  polarSubscriptionId?: string;
  subscriptionStatus?: string;
  currentPeriodEnd?: string;
}

interface BillingInvoice {
  id: string;
  number?: string;
  amount: number;
  amount_paid?: number;
  currency?: string;
  status: string;
  created?: number;
  createdAt: string;
  dateFormatted?: string;
  invoiceUrl?: string;
  pdf?: string;
}

export default function BillingPage() {
  const [actionLoading, setActionLoading] = useState(false);
  const [topupLoading, setTopupLoading] = useState<string | null>(null);
  const [downloadingInvoiceId, setDownloadingInvoiceId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const {
    data: profileData,
    isLoading: loading,
    error: profileError,
  } = useQuery({
    queryKey: ["merchantProfile"],
    queryFn: () => fetchApi<{ merchant?: BillingMerchant }>("/api/merchant/me"),
  });

  const { data: invoicesData, isLoading: loadingInvoices } = useQuery({
    queryKey: ["billingInvoices"],
    queryFn: () =>
      fetchApi<{ invoices?: BillingInvoice[] }>("/api/billing/invoices").catch(
        () => ({ invoices: [] }),
      ),
  });

  const merchant = profileData?.merchant ?? null;
  const invoices = invoicesData?.invoices || [];
  const displayError =
    error ||
    (profileError instanceof Error
      ? profileError.message
      : profileError
        ? "Failed to fetch merchant details."
        : "");

  const handleOneTimeTopup = async (tier: "STARTER" | "PRO") => {
    setTopupLoading(tier);
    const toastId = toast.loading(
      `Starting $${tier === "PRO" ? "5" : "2"} refill checkout...`,
    );
    try {
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tier, billingType: "onetime" }),
        credentials: "include",
      });
      const data = await res.json();
      if (data.url) {
        toast.dismiss(toastId);
        window.location.href = data.url;
      } else {
        toast.error(data.error || "Failed to initialize top-up.", {
          id: toastId,
        });
      }
    } catch {
      toast.error("Failed to connect to billing server.", { id: toastId });
    } finally {
      setTopupLoading(null);
    }
  };

  const handleManageBilling = async () => {
    setActionLoading(true);
    setError("");
    const toastId = toast.loading("Opening Polar.sh Customer Portal...");
    try {
      const data = await fetchApi<{ url?: string }>("/api/billing/portal", { method: "POST" });
      if (data.url) {
        toast.success("Redirecting to billing portal...", { id: toastId });
        window.location.href = data.url;
      } else {
        toast.error("Billing portal session failed.", { id: toastId });
        setError("Billing portal session failed.");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to connect to billing server.";
      toast.error(msg, {
        id: toastId,
      });
      setError(msg);
    } finally {
      setActionLoading(false);
    }
  };

  const planLimits: Record<string, { desc: string; features: string[] }> = {
    FREE: {
      desc: "Great for testing and development ($0 lifetime).",
      features: [
        "1,500 AI Smart Credits (Lifetime)",
        "1 Active API key",
        "1 Whitelisted domain",
        "4-Tier Web Crawler & Search",
        "Labto AI branding footer",
      ],
    },
    STARTER: {
      desc: "Perfect for growing boutique stores starting with AI ($2/mo).",
      features: [
        "10,000 AI Smart Credits / month",
        "🔄 100% Unused Credit Rollover",
        "2 Active API keys",
        "2 Whitelisted domains",
        "pgvector Semantic AI Search",
        "Custom widget appearance & styling",
        "24-Hour support SLA",
      ],
    },
    PRO: {
      desc: "Our most popular plan for high-converting stores ($5/mo).",
      features: [
        "30,000 AI Smart Credits / month",
        "🔄 100% Unused Credit Rollover",
        "4 Active API keys",
        "5 Whitelisted domains",
        "Full pgvector Product RAG",
        "1-Click Smart Cart Event Bridge",
        "Priority SLA support (4h)",
        "100% White-Labeled (No Branding)",
      ],
    },
    ENTERPRISE: {
      desc: "Dedicated high-traffic infrastructure & custom SLAs.",
      features: [
        "Unlimited AI Turbo Credits",
        "Unlimited API keys & domains",
        "Dedicated LLM instance pool",
        "Custom vector embeddings pipeline",
        "Dedicated Account Manager",
        "99.9% Uptime SLA guarantee",
      ],
    },
  };

  if (loading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-8 w-48 rounded-md" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <Skeleton className="lg:col-span-7 h-96 rounded-md" />
          <Skeleton className="lg:col-span-5 h-96 rounded-md" />
        </div>
      </div>
    );
  }

  const currentTier = merchant?.planTier || "FREE";
  const limits = planLimits[currentTier] || planLimits.FREE;
  const isFree = currentTier === "FREE";

  return (
    <div className="space-y-3">
      {/* Page Header */}
      <div className="mb-4">
        <h1 className="text-xl sm:text-2xl font-normal text-[#222325] tracking-tight flex items-center gap-2.5">
          <span>Billing & Subscription Plan</span>
        </h1>
        <p className="text-[#62646A] text-xs sm:text-sm mt-1">
          Manage your Labto AI subscription, Polar.sh billing portal, and quota
          limits.
        </p>
      </div>

      {displayError && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-600 text-xs rounded-md flex items-center gap-3 font-normal">
          <ShieldAlert className="w-4 h-4 shrink-0" strokeWidth={1.5} />
          <span>{displayError}</span>
        </div>
      )}

      {/* Main Billing Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-start">
        {/* Active Subscription Card */}
        <div className="lg:col-span-7 space-y-3">
          <div className="p-5 sm:p-6 bg-white border border-[#E4E5E7] rounded-md relative overflow-hidden">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-normal text-[#62646A] bg-[#F0F2F5] border border-[#E4E5E7] px-2.5 py-0.5 rounded-md inline-block">
                  Current active plan
                </span>
                <h2 className="text-2xl font-medium text-[#222325] tracking-tight mt-3">
                  {currentTier} PLAN
                </h2>
                <p className="text-[#62646A] text-xs mt-2 leading-relaxed max-w-md">
                  {limits.desc}
                </p>
              </div>
              <div className="text-right">
                <p className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-normal bg-[#F0F2F5] text-[#62646A] border border-[#E4E5E7] mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1DBF73] animate-pulse" />
                  {merchant?.subscriptionStatus || "Active"}
                </p>
              </div>
            </div>

            {/* Current Tier Features List */}
            <div className="mt-6 pt-6 border-t border-[#E4E5E7] space-y-3">
              <h3 className="text-xs font-normal text-[#74767E]">
                Plan Inclusions:
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {limits.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-[#404145] leading-relaxed"
                  >
                    <ShieldCheck
                      className="w-4 h-4 text-[#74767E] shrink-0 mt-0.5"
                      strokeWidth={1.5}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="mt-6 pt-6 border-t border-[#E4E5E7] flex flex-col sm:flex-row items-center gap-3">
              {isFree ? (
                <Button
                  href="/pricing"
                  variant="primary"
                  className="!font-normal text-xs sm:text-sm"
                >
                  <span className="flex items-center gap-2">
                    <span>Upgrade Subscription</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                </Button>
              ) : (
                <div className="flex flex-col gap-2.5 w-full">
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <Button
                      onClick={handleManageBilling}
                      disabled={actionLoading}
                      variant="outline"
                      className="text-[#222325] border-[#E4E5E7] hover:border-[#CBD5E1] !font-normal text-xs sm:text-sm"
                    >
                      <span className="flex items-center gap-2">
                        {actionLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-[#1DBF73]" />
                            <span>Opening Portal...</span>
                          </>
                        ) : (
                          <>
                            <span>Manage &amp; Cancel Subscription</span>
                            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                          </>
                        )}
                      </span>
                    </Button>
                    {currentTier !== "ENTERPRISE" && (
                      <Button
                        href="/pricing"
                        variant="secondary"
                        className="text-[#222325] border-[#E4E5E7] !font-normal text-xs sm:text-sm"
                      >
                        <span className="flex items-center gap-2">
                          <span>Change Plan / Upgrade</span>
                          <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                        </span>
                      </Button>
                    )}
                  </div>
                  <p className="text-[11px] text-[#74767E] flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1DBF73]" />
                    <span>
                      You can cancel your subscription or update payment methods
                      anytime with 1-click via the secure Polar portal.
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Refill Packs & Invoices */}
        <div className="lg:col-span-5 space-y-4">
          {/* Instant Credit Refill Card */}
          <div className="bg-white border border-[#E4E5E7] rounded-md p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-[#E4E5E7] pb-3">
              <div>
                <h2 className="text-sm font-medium text-[#222325] flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-[#1DBF73]" />
                  <span>Instant Credit Refill (Pay As You Go)</span>
                </h2>
                <p className="text-[11px] text-[#62646A] mt-0.5">
                  Top up credits anytime without monthly commitments.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {/* $2 Starter Refill */}
              <div className="p-3 border border-[#E4E5E7] rounded-md bg-[#F8FAFC] flex flex-col justify-between space-y-2">
                <div>
                  <div className="text-xs font-semibold text-[#222325]">
                    $2 Refill Pack
                  </div>
                  <div className="text-[11px] text-[#16A34A] font-medium mt-0.5">
                    +10,000 AI Credits
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleOneTimeTopup("STARTER")}
                  disabled={!!topupLoading}
                  className="w-full py-1.5 px-2 text-[11px] font-medium bg-white text-[#222325] border border-[#CBD5E1] rounded hover:bg-[#F1F5F9] transition-colors"
                >
                  {topupLoading === "STARTER" ? "Opening..." : "Buy 10k ($2)"}
                </button>
              </div>

              {/* $5 Pro Refill */}
              <div className="p-3 border border-[#BBF7D0] rounded-md bg-[#F0FDF4] flex flex-col justify-between space-y-2">
                <div>
                  <div className="text-xs font-semibold text-[#222325]">
                    $5 Pro Refill
                  </div>
                  <div className="text-[11px] text-[#16A34A] font-medium mt-0.5">
                    +30,000 AI Credits
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleOneTimeTopup("PRO")}
                  disabled={!!topupLoading}
                  className="w-full py-1.5 px-2 text-[11px] font-medium bg-[#1DBF73] text-white rounded hover:bg-[#16A34A] transition-colors"
                >
                  {topupLoading === "PRO" ? "Opening..." : "Buy 30k ($5)"}
                </button>
              </div>
            </div>
          </div>

          {/* Invoice & Payment History */}
          <div className="bg-white border border-[#E4E5E7] rounded-md p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-[#E4E5E7] pb-3">
              <h2 className="text-base font-medium text-[#222325] flex items-center gap-2">
                <span>Polar.sh Subscription Summary</span>
              </h2>
            </div>

            <div className="divide-y divide-[#E4E5E7]">
              {loadingInvoices ? (
                <div className="space-y-2 py-2">
                  <Skeleton className="h-10 w-full rounded-md" />
                  <Skeleton className="h-10 w-full rounded-md" />
                </div>
              ) : invoices.length === 0 ? (
                <div className="py-8 text-center text-xs text-[#74767E] font-normal">
                  No active subscription invoices found.
                </div>
              ) : (
                invoices.map((inv) => {
                  const formattedDate =
                    inv.dateFormatted ||
                    (typeof inv.created === "number"
                      ? new Date(inv.created * 1000).toLocaleDateString()
                      : inv.created || "N/A");
                  const formattedAmount =
                    inv.amount ||
                    (typeof inv.amount_paid === "number"
                      ? (inv.amount_paid / 100).toFixed(2)
                      : "0.00");

                  return (
                    <div
                      key={inv.id}
                      className="py-3 flex items-center justify-between"
                    >
                      <div>
                        <p className="text-xs font-normal text-[#222325]">
                          {inv.number}
                        </p>
                        <p className="text-[10px] text-[#74767E]">
                          {formattedDate}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-medium text-[#222325]">
                          ${formattedAmount} {inv.currency || "USD"}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-normal bg-[#F0F2F5] text-[#62646A] border border-[#E4E5E7]">
                          {inv.status}
                        </span>
                        {inv.pdf && (
                          <button
                            type="button"
                            disabled={downloadingInvoiceId === inv.id}
                            onClick={async () => {
                              setDownloadingInvoiceId(inv.id);
                              try {
                                const data = await fetchApi<{ url?: string }>(
                                  inv.pdf as string,
                                );
                                if (data.url && /^https?:\/\//i.test(data.url)) {
                                  window.open(
                                    data.url,
                                    "_blank",
                                    "noopener,noreferrer",
                                  );
                                } else {
                                  toast.error("Invoice PDF not available yet.");
                                }
                              } catch (err: unknown) {
                                toast.error(
                                  err instanceof Error
                                    ? err.message
                                    : "Failed to download invoice.",
                                );
                              } finally {
                                setDownloadingInvoiceId(null);
                              }
                            }}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-normal border border-[#E4E5E7] text-[#404145] hover:bg-[#F7F7F7] disabled:opacity-50 cursor-pointer"
                          >
                            <Download className="w-3 h-3" />
                            <span>
                              {downloadingInvoiceId === inv.id
                                ? "Loading..."
                                : "PDF"}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
