import { 
  users, 
  ambulances, 
  incidents,
  type User, 
  type UpsertUser,
  type Ambulance,
  type InsertAmbulance,
  type Incident,
  type InsertIncident
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Ambulance operations
  getAmbulances(): Promise<Ambulance[]>;
  getAmbulance(id: number): Promise<Ambulance | undefined>;
  createAmbulance(ambulance: InsertAmbulance): Promise<Ambulance>;
  updateAmbulance(id: number, ambulance: Partial<InsertAmbulance>): Promise<Ambulance | undefined>;
  deleteAmbulance(id: number): Promise<boolean>;
  
  // Incident operations
  getIncidents(): Promise<Incident[]>;
  getActiveIncidents(): Promise<Incident[]>;
  getCompletedIncidents(): Promise<Incident[]>;
  getIncident(id: number): Promise<Incident | undefined>;
  createIncident(incident: InsertIncident): Promise<Incident>;
  updateIncident(id: number, incident: Partial<InsertIncident>): Promise<Incident | undefined>;
  assignAmbulance(incidentId: number, ambulanceId: number): Promise<Incident | undefined>;
  completeIncident(incidentId: number): Promise<Incident | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Ambulance operations
  async getAmbulances(): Promise<Ambulance[]> {
    return await db.select().from(ambulances).orderBy(ambulances.callSign);
  }

  async getAmbulance(id: number): Promise<Ambulance | undefined> {
    const [ambulance] = await db.select().from(ambulances).where(eq(ambulances.id, id));
    return ambulance;
  }

  async createAmbulance(ambulance: InsertAmbulance): Promise<Ambulance> {
    const [newAmbulance] = await db.insert(ambulances).values(ambulance).returning();
    return newAmbulance;
  }

  async updateAmbulance(id: number, ambulance: Partial<InsertAmbulance>): Promise<Ambulance | undefined> {
    const [updated] = await db
      .update(ambulances)
      .set({ ...ambulance, updatedAt: new Date() })
      .where(eq(ambulances.id, id))
      .returning();
    return updated;
  }

  async deleteAmbulance(id: number): Promise<boolean> {
    const result = await db.delete(ambulances).where(eq(ambulances.id, id)).returning();
    return result.length > 0;
  }

  // Incident operations
  async getIncidents(): Promise<Incident[]> {
    return await db.select().from(incidents).orderBy(desc(incidents.createdAt));
  }

  async getActiveIncidents(): Promise<Incident[]> {
    const all = await db.select().from(incidents).orderBy(desc(incidents.createdAt));
    return all.filter(i => i.status === "waiting" || i.status === "inprogress");
  }

  async getCompletedIncidents(): Promise<Incident[]> {
    const all = await db.select().from(incidents).orderBy(desc(incidents.createdAt));
    return all.filter(i => i.status === "completed");
  }

  async getIncident(id: number): Promise<Incident | undefined> {
    const [incident] = await db.select().from(incidents).where(eq(incidents.id, id));
    return incident;
  }

  async createIncident(incident: InsertIncident): Promise<Incident> {
    const [newIncident] = await db.insert(incidents).values(incident).returning();
    return newIncident;
  }

  async updateIncident(id: number, incident: Partial<InsertIncident>): Promise<Incident | undefined> {
    const [updated] = await db
      .update(incidents)
      .set({ ...incident, updatedAt: new Date() })
      .where(eq(incidents.id, id))
      .returning();
    return updated;
  }

  async assignAmbulance(incidentId: number, ambulanceId: number): Promise<Incident | undefined> {
    // Update incident with assigned ambulance and set status to inprogress
    const [updated] = await db
      .update(incidents)
      .set({ 
        assignedAmbulanceId: ambulanceId, 
        status: "inprogress",
        updatedAt: new Date() 
      })
      .where(eq(incidents.id, incidentId))
      .returning();
    
    // Also update ambulance status to busy
    if (updated) {
      await db
        .update(ambulances)
        .set({ status: "busy", updatedAt: new Date() })
        .where(eq(ambulances.id, ambulanceId));
    }
    
    return updated;
  }

  async completeIncident(incidentId: number): Promise<Incident | undefined> {
    // Get the incident first to find assigned ambulance
    const incident = await this.getIncident(incidentId);
    if (!incident) return undefined;
    
    // Mark incident as completed
    const [updated] = await db
      .update(incidents)
      .set({ 
        status: "completed", 
        completedAt: new Date(),
        updatedAt: new Date() 
      })
      .where(eq(incidents.id, incidentId))
      .returning();
    
    // Set ambulance back to available if one was assigned
    if (incident.assignedAmbulanceId) {
      await db
        .update(ambulances)
        .set({ status: "available", updatedAt: new Date() })
        .where(eq(ambulances.id, incident.assignedAmbulanceId));
    }
    
    return updated;
  }
}

export const storage = new DatabaseStorage();
