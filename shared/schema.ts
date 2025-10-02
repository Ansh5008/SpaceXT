import { z } from "zod";

export const solarFlareSchema = z.object({
  flrID: z.string(),
  classType: z.string(),
  sourceLocation: z.string().optional(),
  activeRegionNum: z.number().optional(),
  beginTime: z.string(),
  peakTime: z.string(),
  endTime: z.string().optional(),
  linkedEvents: z.array(z.any()).nullable().optional(),
});

export const geostormSchema = z.object({
  gstID: z.string(),
  startTime: z.string(),
  allKpIndex: z.array(z.object({
    observedTime: z.string(),
    kpIndex: z.number(),
    source: z.string(),
  })),
  linkedEvents: z.array(z.any()).nullable().optional(),
});

export type SolarFlare = z.infer<typeof solarFlareSchema>;
export type Geostorm = z.infer<typeof geostormSchema>;

export const notificationPrefsSchema = z.object({
  enabled: z.boolean(),
  xClassOnly: z.boolean(),
  geostormAlerts: z.boolean(),
});

export type NotificationPrefs = z.infer<typeof notificationPrefsSchema>;
