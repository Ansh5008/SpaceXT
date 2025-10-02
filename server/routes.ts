import type { Express } from "express";
import { createServer, type Server } from "http";
import { solarFlareSchema, geostormSchema } from "@shared/schema";
import { z } from "zod";
import path from "path";
import fs from "fs";

const NASA_DONKI_BASE = "https://kauai.ccmc.gsfc.nasa.gov/DONKI/WS/get";

async function fetchNASAData(endpoint: string, params: Record<string, string> = {}) {
  const url = new URL(`${NASA_DONKI_BASE}/${endpoint}`);
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`NASA API error: ${response.statusText}`);
  }
  return response.json();
}

function getDateRange(days: number = 7) {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  return {
    startDate: startDate.toISOString().split('T')[0],
    endDate: endDate.toISOString().split('T')[0],
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.get("/api/solar-flares", async (req, res) => {
    try {
      const days = parseInt(req.query.days as string) || 7;
      const { startDate, endDate } = getDateRange(days);
      
      const rawData = await fetchNASAData('FLR', { startDate, endDate });
      const data = z.array(solarFlareSchema).parse(rawData);
      res.json(data);
    } catch (error) {
      console.error('Error fetching solar flares:', error);
      if (error instanceof z.ZodError) {
        res.status(502).json({ error: 'Invalid data from NASA API' });
      } else {
        res.status(500).json({ error: 'Failed to fetch solar flare data' });
      }
    }
  });

  app.get("/api/geostorms", async (req, res) => {
    try {
      const days = parseInt(req.query.days as string) || 7;
      const { startDate, endDate } = getDateRange(days);
      
      const rawData = await fetchNASAData('GST', { startDate, endDate });
      const data = z.array(geostormSchema).parse(rawData);
      res.json(data);
    } catch (error) {
      console.error('Error fetching geostorms:', error);
      if (error instanceof z.ZodError) {
        res.status(502).json({ error: 'Invalid data from NASA API' });
      } else {
        res.status(500).json({ error: 'Failed to fetch geostorm data' });
      }
    }
  });

  app.get("/api/aurora-forecast", async (req, res) => {
    try {
      const { startDate, endDate } = getDateRange(1);
      const rawData = await fetchNASAData('GST', { startDate, endDate });
      const geostorms = z.array(geostormSchema).parse(rawData);
      
      let maxKp = 0;
      if (geostorms && geostorms.length > 0) {
        const latestStorm = geostorms[0];
        if (latestStorm.allKpIndex && latestStorm.allKpIndex.length > 0) {
          maxKp = Math.max(...latestStorm.allKpIndex.map((k) => k.kpIndex));
        }
      }

      let visibility: 'high' | 'moderate' | 'low' = 'low';
      let locations: string[] = ['Arctic Circle Only'];

      if (maxKp >= 6) {
        visibility = 'high';
        locations = ['Alaska', 'Northern Canada', 'Iceland', 'Northern Scandinavia', 'Northern Russia'];
      } else if (maxKp >= 4) {
        visibility = 'moderate';
        locations = ['Scotland', 'Southern Canada', 'Northern US', 'Southern Scandinavia'];
      }

      res.json({
        kpIndex: maxKp,
        visibility,
        locations,
        lastUpdated: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Error fetching aurora forecast:', error);
      res.status(500).json({ error: 'Failed to fetch aurora forecast' });
    }
  });

  app.get("/api/stats", async (req, res) => {
    try {
      const { startDate, endDate } = getDateRange(1);
      const rawData = await fetchNASAData('FLR', { startDate, endDate });
      const flares = z.array(solarFlareSchema).parse(rawData);
      
      const totalFlares = flares?.length || 0;
      const criticalFlares = flares?.filter((f) => 
        f.classType?.charAt(0) === 'X'
      ).length || 0;
      
      const activeRegions = new Set(
        flares?.map((f) => f.activeRegionNum).filter((num): num is number => num !== undefined) || []
      );

      res.json({
        totalFlares,
        criticalFlares,
        activeRegions: activeRegions.size,
        lastUpdated: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
      res.status(500).json({ error: 'Failed to fetch statistics' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
