import { useTranslations } from "next-intl";
import Link from "next/link";
import {
  FileText,
  Receipt,
  Award,
  Mail,
  Calculator,
  Home,
  IndianRupee,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const t = useTranslations("home");
  const tCommon = useTranslations("common");

  const tools = [
    {
      key: "resumeCard",
      icon: FileText,
      href: "/resume-builder",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      badge: true,
    },
    {
      key: "coverLetterCard",
      icon: Mail,
      href: "/cover-letter",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      badge: false,
    },
    {
      key: "salaryCard",
      icon: IndianRupee,
      href: "/salary-calculator",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      badge: false,
    },
    {
      key: "invoiceCard",
      icon: Receipt,
      href: "/invoice-generator",
      color: "text-green-600",
      bgColor: "bg-green-50",
      badge: false,
    },
    {
      key: "certificateCard",
      icon: Award,
      href: "/certificate-maker",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      badge: false,
    },
    {
      key: "rentAgreementCard",
      icon: Home,
      href: "/rent-agreement",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      badge: false,
    },
    {
      key: "incomeTaxCard",
      icon: Calculator,
      href: "/income-tax-calculator",
      color: "text-rose-600",
      bgColor: "bg-rose-50",
      badge: false,
    },
  ] as const;

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          {t("heroTitle")}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8">
          {t("heroSubtitle")}
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button size="lg" asChild>
            <Link href="/resume-builder">{tCommon("getStarted")}</Link>
          </Button>
        </div>
      </section>

      {/* Tools Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-10">
          {t("toolsTitle")}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.key}
                href={tool.href}
                className="group relative block p-6 rounded-lg border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-200"
              >
                {tool.badge && (
                  <span className="absolute top-3 right-3 text-xs font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                    {t(`${tool.key}.badge`)}
                  </span>
                )}
                <div
                  className={`w-12 h-12 rounded-lg ${tool.bgColor} flex items-center justify-center mb-4`}
                >
                  <Icon className={`w-6 h-6 ${tool.color}`} />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {t(`${tool.key}.title`)}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {t(`${tool.key}.description`)}
                </p>
                <span className="inline-block mt-4 text-sm font-medium text-primary">
                  {tCommon("getStarted")} →
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
