'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Package,
  MessageSquare,
  Key,
  ArrowRight,
  Code2,
  Users,
  Globe,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { fetchApi } from '@/lib/api-client';
import Button from '@/components/Button';
import { MetricCardSkeleton } from '@/components/Skeleton';

interface VisitorCountry {
  countryCode: string;
  country: string;
  count: number;
}

interface AnalyticsSummary {
  totalUniqueVisitors?: number;
  totalProducts?: number;
  totalConversations?: number;
  totalApiKeys?: number;
  planTier?: string;
  credits?: {
    totalAllowedCredits?: number;
    creditsUsedThisMonth?: number;
    creditsRemaining?: number;
    rolloverEnabled?: boolean;
    rolloverCredits?: number;
  };
  visitorCountries?: VisitorCountry[];
}

export default function OverviewPage() {
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApi<{ summary?: AnalyticsSummary }>('/api/analytics/summary')
      .then((data) => setSummary(data.summary ?? null))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    {
      label: 'Unique Store Visitors',
      value: summary?.totalUniqueVisitors ?? 0,
      icon: Users,
      href: '#visitor-analytics',
    },
    {
      label: 'Products in Catalog',
      value: summary?.totalProducts ?? 0,
      icon: Package,
      href: '/products',
    },
    {
      label: 'AI Conversations',
      value: summary?.totalConversations ?? 0,
      icon: MessageSquare,
      href: '/conversations',
    },
    {
      label: 'Active API Keys',
      value: summary?.totalApiKeys ?? 0,
      icon: Key,
      href: '/api-keys',
    },
  ];

  const credits = summary?.credits;
  const isEnterprise = summary?.planTier === 'ENTERPRISE';
  const totalCredits = credits?.totalAllowedCredits || 1500;
  const usedCredits = credits?.creditsUsedThisMonth || 0;
  const remainingCredits = isEnterprise ? 'Unlimited' : (credits?.creditsRemaining ?? totalCredits).toLocaleString();
  const usagePercentage = isEnterprise ? 5 : Math.min(100, Math.round((usedCredits / totalCredits) * 100));

  return (
    <div className="space-y-3">
      {/* Welcome Hero Banner */}
      <div className="bg-white border border-[#E4E5E7] rounded-md p-5 sm:p-5.5">
        <div className="max-w-2xl space-y-2">
          <h1 className="text-xl sm:text-2xl font-normal text-[#222325] tracking-tight">
            Labto AI Merchant Console
          </h1>
          <p className="text-xs sm:text-sm text-[#62646A] leading-relaxed">
            Monitor real-time AI conversation volume, index store product catalogs, manage API keys, and export transcript reports.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Button
              href="/widget-settings"
              variant="primary"
              className="!font-normal"
              icon={<Code2 className="w-4 h-4" strokeWidth={1.5} />}
            >
              Get Embed Code
            </Button>
            <Button
              href="/products"
              variant="secondary"
              icon={<ArrowRight className="w-4 h-4" strokeWidth={1.5} />}
              iconPosition="right"
              className="text-[#222325] border-[#E4E5E7] hover:bg-slate-50 !font-normal"
            >
              Manage Catalog
            </Button>
          </div>
        </div>
      </div>

      {/* AI Smart Credits Card */}
      <div className="p-5 sm:p-6 rounded-md bg-white border border-[#E4E5E7] relative overflow-hidden">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#E4E5E7] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#74767E]" strokeWidth={1.5} />
              <h2 className="text-base font-medium text-[#222325]">AI Smart Credits Balance</h2>
              {credits?.rolloverEnabled && (
                <span className="inline-flex items-center gap-1 text-[10px] font-normal text-[#62646A] bg-[#F0F2F5] border border-[#E4E5E7] px-2 py-0.5 rounded-md">
                  <RefreshCw className="w-2.5 h-2.5 text-[#62646A]" strokeWidth={1.5} /> Rollover Active
                </span>
              )}
            </div>
            <p className="text-[#62646A] text-xs mt-1">
              Plan Tier: <strong className="text-[#222325] font-medium">{summary?.planTier || 'FREE'}</strong>
              {(credits?.rolloverCredits ?? 0) > 0 && (
                <span className="text-[#62646A] font-normal ml-2">
                  (+{credits?.rolloverCredits?.toLocaleString()} rolled over from last month)
                </span>
              )}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-2xl font-medium text-[#222325] tracking-tight">
              {remainingCredits}
            </span>
            <span className="text-xs text-[#74767E] block">
              {isEnterprise ? 'Turbo Credits' : `of ${totalCredits.toLocaleString()} Total Credits Available`}
            </span>
          </div>
        </div>

        {!isEnterprise && (
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-xs font-normal text-[#404145]">
              <span>{summary?.planTier === 'FREE' ? 'Lifetime Usage' : 'Current Cycle Usage'} ({usedCredits.toLocaleString()} credits used)</span>
              <span className={usagePercentage > 80 ? 'text-amber-600 font-medium' : 'text-[#62646A] font-medium'}>
                {usagePercentage}% used
              </span>
            </div>
            <div className="w-full h-2.5 bg-[#F0F2F5] rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  usagePercentage > 90
                    ? 'bg-gradient-to-r from-amber-500 to-rose-500'
                    : 'bg-[#1DBF73]'
                }`}
                style={{ width: `${usagePercentage}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <MetricCardSkeleton key={i} />)
          : stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <Link
                  key={i}
                  href={stat.href}
                  className="group p-4 sm:p-5 rounded-md bg-white border border-[#E4E5E7] hover:border-[#1DBF73] transition duration-200 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-normal text-[#74767E]">{stat.label}</span>
                    <Icon className="w-4.5 h-4.5 text-[#74767E]" strokeWidth={1.5} />
                  </div>
                  <div className="mt-6 flex items-baseline justify-between">
                    <span className="text-3xl font-medium text-[#222325] tracking-tight">
                      {stat.value}
                    </span>
                    <span className="text-[11px] font-normal text-[#1DBF73] group-hover:translate-x-1 transition flex items-center gap-1">
                      View <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              );
            })}
      </div>

      {/* Geographic Visitor Distribution Section */}
      <div id="visitor-analytics" className="bg-white border border-[#E4E5E7] rounded-md p-5 sm:p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-base font-medium text-[#222325] flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#74767E]" strokeWidth={1.5} />
              <span>Geographic Visitor Distribution</span>
            </h2>
            <p className="text-[#62646A] text-xs mt-1">Real-time unique visitor traffic breakdown by country</p>
          </div>
          <span className="px-3 py-1.5 rounded-md bg-[#F0F2F5] text-[#62646A] text-xs font-normal border border-[#E4E5E7]">
            {summary?.totalUniqueVisitors ?? 0} Total Unique Visitors
          </span>
        </div>

        {summary?.visitorCountries && summary.visitorCountries.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {summary.visitorCountries.map((c: VisitorCountry, idx: number) => (
              <div key={idx} className="p-4 rounded-md bg-[#F7F7F7] border border-[#E4E5E7] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-[#F0F2F5] border border-[#E4E5E7] text-[#62646A] font-normal text-xs flex items-center justify-center">
                    {c.countryCode}
                  </div>
                  <div>
                    <h4 className="text-xs font-normal text-[#222325]">{c.country}</h4>
                    <span className="text-[10px] text-[#74767E]">Country Code: {c.countryCode}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-[#222325]">{c.count}</span>
                  <span className="block text-[10px] font-normal text-[#74767E]">Visitors</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center bg-[#F7F7F7] border border-[#E4E5E7] rounded-md text-[#74767E] text-xs font-normal">
            No geographic traffic recorded yet. Embed your widget script to start tracking visitors.
          </div>
        )}
      </div>
    </div>
  );
}
