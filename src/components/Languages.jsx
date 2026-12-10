import { Car, Globe } from "lucide-react"
import { SectionHeading } from "./SectionHeading"
import { useScrollReveal } from "@/lib/useScrollReveal"
import { useLocale } from "@/lib/useLocale"
import { localize } from "@/lib/utils"

export function Languages({ data, drivingLicence }) {
  const ref = useScrollReveal()
  const { locale, t } = useLocale()
  const licence = localize(drivingLicence, locale)

  if (!data?.length && !licence) return null

  return (
    <section ref={ref} className="animate-on-scroll grid gap-8 sm:auto-cols-fr sm:grid-flow-col sm:gap-10">
      {data?.length > 0 && (
        <div>
          <SectionHeading icon={Globe} title={t("languages")} />
          <div className="flex flex-wrap gap-4">
            {data.map((item, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <span className="font-medium text-sm md:text-base">{localize(item.language, locale)}</span>
                <span className="text-text-muted text-xs md:text-sm font-mono px-2 py-0.5 rounded-md bg-surface border border-border">
                  {localize(item.level, locale)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
      {licence && (
        <div>
          <SectionHeading icon={Car} title={t("drivingLicence")} />
          <p className="font-medium text-sm md:text-base">{licence}</p>
        </div>
      )}
    </section>
  )
}
