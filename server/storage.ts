import { 
  type User, 
  type InsertUser,
  users,
  type UpsertUser,
  farmerProfiles
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // User operations for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Additional user operations
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Farmer profile operations
  getFarmerProfileByUserId(userId: string): Promise<any>;
  createFarmerProfile(profile: any): Promise<any>;
  updateFarmerProfile(userId: string, updates: any): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  // User operations for Replit Auth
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

  // Additional user operations
  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Farmer profile operations
  async getFarmerProfileByUserId(userId: string): Promise<any> {
    const [profile] = await db.select().from(farmerProfiles).where(eq(farmerProfiles.userId, userId));
    return profile;
  }

  async createFarmerProfile(profile: any): Promise<any> {
    const [newProfile] = await db.insert(farmerProfiles).values(profile).returning();
    return newProfile;
  }

  async updateFarmerProfile(userId: string, updates: any): Promise<any> {
    const [updatedProfile] = await db
      .update(farmerProfiles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(farmerProfiles.userId, userId))
      .returning();
    return updatedProfile;
  }
}

export const storage = new DatabaseStorage();
