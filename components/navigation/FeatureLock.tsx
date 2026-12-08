import { Lock } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Card } from "@/components/ui/Card";
import { restrictedFeatures, type RestrictedPath } from "@/lib/featureAccess";

export function FeatureLock({ path }: { path: RestrictedPath }) {
  const { t } = useLanguage();

  return (
    <Card data-i18n-ignore className="flex items-center gap-3">
      <Lock size={22} aria-hidden="true" className="shrink-0 text-text-secondary" />
      <p className="font-medium text-text-primary">{t(restrictedFeatures[path].message)}</p>
    </Card>
  );
}
