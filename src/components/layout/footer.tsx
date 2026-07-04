import { useTranslations } from "next-intl";
import Link from "next/link";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-bold text-lg mb-2">{tCommon("siteName")}</h3>
            <p className="text-sm text-muted-foreground">
              {t("tagline")}
            </p>
          </div>

          {/* Career Tools */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Career Tools</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/resume-builder"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {tNav("resumeBuilder")}
                </Link>
              </li>
              <li>
                <Link
                  href="/cover-letter"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {tNav("coverLetter")}
                </Link>
              </li>
              <li>
                <Link
                  href="/salary-calculator"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {tNav("salaryCalculator")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Business Tools */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Business Tools</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/invoice-generator"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {tNav("invoiceGenerator")}
                </Link>
              </li>
              <li>
                <Link
                  href="/certificate-maker"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {tNav("certificateMaker")}
                </Link>
              </li>
              <li>
                <Link
                  href="/rent-agreement"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {tNav("rentAgreement")}
                </Link>
              </li>
              <li>
                <Link
                  href="/income-tax-calculator"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {tNav("incomeTax")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t("privacy")}
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t("terms")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-muted-foreground">{t("copyright")}</p>
          <p className="text-xs text-muted-foreground">{t("madeWith")}</p>
        </div>
      </div>
    </footer>
  );
}
