import { useEffect } from 'react'

import type { Metric } from 'next/dist/compiled/web-vitals'

const WEB_VITALS = ['CLS', 'FCP', 'FID', 'INP', 'LCP', 'TTFB']

export function useReportWebVitals(
  reportWebVitalsFn: (metric: Metric) => void
) {
  useEffect(() => {
    const attributions: string[] | undefined = process.env
      .__NEXT_WEB_VITALS_ATTRIBUTION as any

    for (const webVital of WEB_VITALS) {
      try {
        let mod: any

        if (process.env.__NEXT_HAS_WEB_VITALS_ATTRIBUTION) {
          if (attributions?.includes(webVital)) {
            mod = require('next/dist/compiled/web-vitals-attribution')
          }
        }
        if (!mod) {
          mod = require('next/dist/compiled/web-vitals')
        }
        mod[`on${webVital}`](reportWebVitalsFn)
      } catch (err) {
        // Do nothing if the module fails to load
      }
    }
  }, [reportWebVitalsFn])
}
