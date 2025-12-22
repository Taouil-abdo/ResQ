import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertAmbulanceSchema, insertIncidentSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // ============ AMBULANCE ROUTES ============

  // Get all ambulances
  app.get('/api/ambulances', isAuthenticated, async (req, res) => {
    try {
      const ambulances = await storage.getAmbulances();
      res.json(ambulances);
    } catch (error) {
      console.error("Error fetching ambulances:", error);
      res.status(500).json({ message: "Failed to fetch ambulances" });
    }
  });

  // Get single ambulance
  app.get('/api/ambulances/:id', isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const ambulance = await storage.getAmbulance(id);
      if (!ambulance) {
        return res.status(404).json({ message: "Ambulance not found" });
      }
      res.json(ambulance);
    } catch (error) {
      console.error("Error fetching ambulance:", error);
      res.status(500).json({ message: "Failed to fetch ambulance" });
    }
  });

  // Create ambulance
  app.post('/api/ambulances', isAuthenticated, async (req, res) => {
    try {
      const parsed = insertAmbulanceSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid ambulance data", errors: parsed.error.errors });
      }
      const ambulance = await storage.createAmbulance(parsed.data);
      res.status(201).json(ambulance);
    } catch (error) {
      console.error("Error creating ambulance:", error);
      res.status(500).json({ message: "Failed to create ambulance" });
    }
  });

  // Update ambulance
  app.patch('/api/ambulances/:id', isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const ambulance = await storage.updateAmbulance(id, req.body);
      if (!ambulance) {
        return res.status(404).json({ message: "Ambulance not found" });
      }
      res.json(ambulance);
    } catch (error) {
      console.error("Error updating ambulance:", error);
      res.status(500).json({ message: "Failed to update ambulance" });
    }
  });

  // Delete ambulance
  app.delete('/api/ambulances/:id', isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteAmbulance(id);
      if (!deleted) {
        return res.status(404).json({ message: "Ambulance not found" });
      }
      res.json({ message: "Ambulance deleted" });
    } catch (error) {
      console.error("Error deleting ambulance:", error);
      res.status(500).json({ message: "Failed to delete ambulance" });
    }
  });

  // ============ INCIDENT ROUTES ============

  // Get all incidents
  app.get('/api/incidents', isAuthenticated, async (req, res) => {
    try {
      const incidents = await storage.getIncidents();
      res.json(incidents);
    } catch (error) {
      console.error("Error fetching incidents:", error);
      res.status(500).json({ message: "Failed to fetch incidents" });
    }
  });

  // Get active incidents (waiting or inprogress)
  app.get('/api/incidents/active', isAuthenticated, async (req, res) => {
    try {
      const incidents = await storage.getActiveIncidents();
      res.json(incidents);
    } catch (error) {
      console.error("Error fetching active incidents:", error);
      res.status(500).json({ message: "Failed to fetch active incidents" });
    }
  });

  // Get completed incidents
  app.get('/api/incidents/completed', isAuthenticated, async (req, res) => {
    try {
      const incidents = await storage.getCompletedIncidents();
      res.json(incidents);
    } catch (error) {
      console.error("Error fetching completed incidents:", error);
      res.status(500).json({ message: "Failed to fetch completed incidents" });
    }
  });

  // Get single incident
  app.get('/api/incidents/:id', isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const incident = await storage.getIncident(id);
      if (!incident) {
        return res.status(404).json({ message: "Incident not found" });
      }
      res.json(incident);
    } catch (error) {
      console.error("Error fetching incident:", error);
      res.status(500).json({ message: "Failed to fetch incident" });
    }
  });

  // Create incident
  app.post('/api/incidents', isAuthenticated, async (req, res) => {
    try {
      const parsed = insertIncidentSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid incident data", errors: parsed.error.errors });
      }
      const incident = await storage.createIncident(parsed.data);
      res.status(201).json(incident);
    } catch (error) {
      console.error("Error creating incident:", error);
      res.status(500).json({ message: "Failed to create incident" });
    }
  });

  // Update incident
  app.patch('/api/incidents/:id', isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const incident = await storage.updateIncident(id, req.body);
      if (!incident) {
        return res.status(404).json({ message: "Incident not found" });
      }
      res.json(incident);
    } catch (error) {
      console.error("Error updating incident:", error);
      res.status(500).json({ message: "Failed to update incident" });
    }
  });

  // Assign ambulance to incident
  app.post('/api/incidents/:id/assign', isAuthenticated, async (req, res) => {
    try {
      const incidentId = parseInt(req.params.id);
      const { ambulanceId } = req.body;
      
      if (!ambulanceId) {
        return res.status(400).json({ message: "Ambulance ID is required" });
      }
      
      const incident = await storage.assignAmbulance(incidentId, ambulanceId);
      if (!incident) {
        return res.status(404).json({ message: "Incident not found" });
      }
      res.json(incident);
    } catch (error) {
      console.error("Error assigning ambulance:", error);
      res.status(500).json({ message: "Failed to assign ambulance" });
    }
  });

  // Complete incident
  app.post('/api/incidents/:id/complete', isAuthenticated, async (req, res) => {
    try {
      const incidentId = parseInt(req.params.id);
      const incident = await storage.completeIncident(incidentId);
      if (!incident) {
        return res.status(404).json({ message: "Incident not found" });
      }
      res.json(incident);
    } catch (error) {
      console.error("Error completing incident:", error);
      res.status(500).json({ message: "Failed to complete incident" });
    }
  });

  // ============ DASHBOARD STATS ============

  app.get('/api/stats', isAuthenticated, async (req, res) => {
    try {
      const allAmbulances = await storage.getAmbulances();
      const allIncidents = await storage.getIncidents();
      const activeIncidents = await storage.getActiveIncidents();
      const completedIncidents = await storage.getCompletedIncidents();
      
      const availableCount = allAmbulances.filter(a => a.status === "available").length;
      const busyCount = allAmbulances.filter(a => a.status === "busy").length;
      const maintenanceCount = allAmbulances.filter(a => a.status === "maintenance").length;
      
      const criticalCount = activeIncidents.filter(i => i.severity === "critical").length;
      
      res.json({
        totalAmbulances: allAmbulances.length,
        availableAmbulances: availableCount,
        busyAmbulances: busyCount,
        maintenanceAmbulances: maintenanceCount,
        activeIncidents: activeIncidents.length,
        completedIncidents: completedIncidents.length,
        totalIncidents: allIncidents.length,
        criticalIncidents: criticalCount,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
