import { sql, relations } from "drizzle-orm";
import { 
  pgTable, 
  text, 
  varchar, 
  integer, 
  decimal, 
  boolean,
  timestamp,
  jsonb,
  pgEnum,
  index
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums
export const userRoleEnum = pgEnum("user_role", ["farmer", "admin"]);
export const farmerCategoryEnum = pgEnum("farmer_category", ["small", "marginal", "large"]);
export const cropSeasonEnum = pgEnum("crop_season", ["kharif", "rabi", "zaid"]);
export const recommendationStatusEnum = pgEnum("recommendation_status", ["pending", "accepted", "rejected"]);
export const postCategoryEnum = pgEnum("post_category", ["question", "experience", "tip", "success"]);
export const schemeStatusEnum = pgEnum("scheme_status", ["active", "upcoming", "closed"]);
export const applicationStatusEnum = pgEnum("application_status", ["draft", "submitted", "approved", "rejected"]);

// Session storage table (required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Users table - adapted for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  // Replit Auth fields
  email: text("email").unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  profileImageUrl: text("profile_image_url"),
  // Additional fields for farmer system
  username: text("username").unique(),
  passwordHash: text("password_hash"),
  phone: text("phone"),
  role: userRoleEnum("role").default("farmer").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Farmer profiles
export const farmerProfiles = pgTable("farmer_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().unique().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  localName: text("local_name"),
  location: text("location").notNull(),
  state: text("state").notNull(),
  district: text("district"),
  village: text("village"),
  farmSize: decimal("farm_size", { precision: 10, scale: 2 }).notNull(), // in acres
  category: farmerCategoryEnum("category").notNull(),
  experience: integer("experience"), // years
  language: text("language").default("english").notNull(),
  soilType: text("soil_type"),
  primaryCrops: text("primary_crops").array(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Crops master data
export const crops = pgTable("crops", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  localName: text("local_name"),
  category: text("category").notNull(), // cereals, pulses, cash crops, etc.
  season: cropSeasonEnum("season").notNull(),
  duration: integer("duration"), // growing period in days
  waterRequirement: text("water_requirement"), // low, medium, high
  soilTypes: text("soil_types").array(),
  states: text("states").array(), // applicable states
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Crop recommendations
export const cropRecommendations = pgTable("crop_recommendations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  farmerId: varchar("farmer_id").notNull().references(() => farmerProfiles.id, { onDelete: "cascade" }),
  cropId: varchar("crop_id").notNull().references(() => crops.id),
  confidence: integer("confidence").notNull(), // percentage
  expectedYield: text("expected_yield"),
  marketPrice: text("market_price"),
  profitability: text("profitability"), // high, medium, low
  reasons: text("reasons").array(),
  status: recommendationStatusEnum("status").default("pending").notNull(),
  season: cropSeasonEnum("season").notNull(),
  plantingTime: text("planting_time"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Disease detection records
export const diseaseDetections = pgTable("disease_detections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  farmerId: varchar("farmer_id").notNull().references(() => farmerProfiles.id, { onDelete: "cascade" }),
  cropId: varchar("crop_id").references(() => crops.id),
  imagePath: text("image_path").notNull(),
  disease: text("disease"),
  confidence: integer("confidence"), // percentage
  severity: text("severity"), // low, medium, high
  description: text("description"),
  treatment: text("treatment").array(),
  preventiveMeasures: text("preventive_measures").array(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Community posts
export const communityPosts = pgTable("community_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  authorId: varchar("author_id").notNull().references(() => farmerProfiles.id, { onDelete: "cascade" }),
  title: text("title"),
  content: text("content").notNull(),
  category: postCategoryEnum("category").notNull(),
  tags: text("tags").array(),
  images: text("images").array(),
  likes: integer("likes").default(0).notNull(),
  replies: integer("replies").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Community post likes
export const postLikes = pgTable("post_likes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  postId: varchar("post_id").notNull().references(() => communityPosts.id, { onDelete: "cascade" }),
  farmerId: varchar("farmer_id").notNull().references(() => farmerProfiles.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  uniqueLike: sql`UNIQUE(${table.postId}, ${table.farmerId})`,
}));

// Community post replies
export const postReplies = pgTable("post_replies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  postId: varchar("post_id").notNull().references(() => communityPosts.id, { onDelete: "cascade" }),
  authorId: varchar("author_id").notNull().references(() => farmerProfiles.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Government schemes
export const governmentSchemes = pgTable("government_schemes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  localName: text("local_name"),
  description: text("description").notNull(),
  benefits: text("benefits").array(),
  eligibility: text("eligibility").array(),
  subsidy: text("subsidy"),
  maxAmount: text("max_amount"),
  deadline: text("deadline"),
  state: text("state").notNull(),
  category: text("category").notNull(), // subsidy, loan, insurance, equipment, training
  targetCrops: text("target_crops").array(),
  status: schemeStatusEnum("status").default("active").notNull(),
  applicationProcess: text("application_process").array(),
  documentsRequired: text("documents_required").array(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Scheme applications
export const schemeApplications = pgTable("scheme_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  farmerId: varchar("farmer_id").notNull().references(() => farmerProfiles.id, { onDelete: "cascade" }),
  schemeId: varchar("scheme_id").notNull().references(() => governmentSchemes.id),
  status: applicationStatusEnum("status").default("draft").notNull(),
  applicationData: jsonb("application_data"),
  submittedAt: timestamp("submitted_at"),
  approvedAt: timestamp("approved_at"),
  rejectedAt: timestamp("rejected_at"),
  rejectionReason: text("rejection_reason"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  uniqueApplication: sql`UNIQUE(${table.farmerId}, ${table.schemeId})`,
}));

// Weather alerts
export const weatherAlerts = pgTable("weather_alerts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  location: text("location").notNull(),
  state: text("state").notNull(),
  alertType: text("alert_type").notNull(), // rain, temperature, wind, etc.
  severity: text("severity").notNull(), // low, medium, high
  message: text("message").notNull(),
  advice: text("advice").array(),
  validFrom: timestamp("valid_from").notNull(),
  validTo: timestamp("valid_to").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ one }) => ({
  farmerProfile: one(farmerProfiles),
}));

export const farmerProfilesRelations = relations(farmerProfiles, ({ one, many }) => ({
  user: one(users, {
    fields: [farmerProfiles.userId],
    references: [users.id],
  }),
  recommendations: many(cropRecommendations),
  diseaseDetections: many(diseaseDetections),
  communityPosts: many(communityPosts),
  postLikes: many(postLikes),
  postReplies: many(postReplies),
  schemeApplications: many(schemeApplications),
}));

export const cropsRelations = relations(crops, ({ many }) => ({
  recommendations: many(cropRecommendations),
  diseaseDetections: many(diseaseDetections),
}));

export const cropRecommendationsRelations = relations(cropRecommendations, ({ one }) => ({
  farmer: one(farmerProfiles, {
    fields: [cropRecommendations.farmerId],
    references: [farmerProfiles.id],
  }),
  crop: one(crops, {
    fields: [cropRecommendations.cropId],
    references: [crops.id],
  }),
}));

export const diseaseDetectionsRelations = relations(diseaseDetections, ({ one }) => ({
  farmer: one(farmerProfiles, {
    fields: [diseaseDetections.farmerId],
    references: [farmerProfiles.id],
  }),
  crop: one(crops, {
    fields: [diseaseDetections.cropId],
    references: [crops.id],
  }),
}));

export const communityPostsRelations = relations(communityPosts, ({ one, many }) => ({
  author: one(farmerProfiles, {
    fields: [communityPosts.authorId],
    references: [farmerProfiles.id],
  }),
  likes: many(postLikes),
  replies: many(postReplies),
}));

export const postLikesRelations = relations(postLikes, ({ one }) => ({
  post: one(communityPosts, {
    fields: [postLikes.postId],
    references: [communityPosts.id],
  }),
  farmer: one(farmerProfiles, {
    fields: [postLikes.farmerId],
    references: [farmerProfiles.id],
  }),
}));

export const postRepliesRelations = relations(postReplies, ({ one }) => ({
  post: one(communityPosts, {
    fields: [postReplies.postId],
    references: [communityPosts.id],
  }),
  author: one(farmerProfiles, {
    fields: [postReplies.authorId],
    references: [farmerProfiles.id],
  }),
}));

export const governmentSchemesRelations = relations(governmentSchemes, ({ many }) => ({
  applications: many(schemeApplications),
}));

export const schemeApplicationsRelations = relations(schemeApplications, ({ one }) => ({
  farmer: one(farmerProfiles, {
    fields: [schemeApplications.farmerId],
    references: [farmerProfiles.id],
  }),
  scheme: one(governmentSchemes, {
    fields: [schemeApplications.schemeId],
    references: [governmentSchemes.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  passwordHash: true,
  email: true,
  phone: true,
  role: true,
});

// Upsert schema for Replit Auth
export const upsertUserSchema = createInsertSchema(users).pick({
  id: true,
  email: true,
  firstName: true,
  lastName: true,
  profileImageUrl: true,
});

export const insertPostLikeSchema = createInsertSchema(postLikes).omit({
  id: true,
  createdAt: true,
});

export const insertFarmerProfileSchema = createInsertSchema(farmerProfiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCropSchema = createInsertSchema(crops).omit({
  id: true,
  createdAt: true,
});

export const insertCropRecommendationSchema = createInsertSchema(cropRecommendations).omit({
  id: true,
  createdAt: true,
});

export const insertDiseaseDetectionSchema = createInsertSchema(diseaseDetections).omit({
  id: true,
  createdAt: true,
});

export const insertCommunityPostSchema = createInsertSchema(communityPosts).omit({
  id: true,
  likes: true,
  replies: true,
  createdAt: true,
  updatedAt: true,
});

export const insertPostReplySchema = createInsertSchema(postReplies).omit({
  id: true,
  createdAt: true,
});

export const insertGovernmentSchemeSchema = createInsertSchema(governmentSchemes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSchemeApplicationSchema = createInsertSchema(schemeApplications).omit({
  id: true,
  submittedAt: true,
  approvedAt: true,
  rejectedAt: true,
  createdAt: true,
  updatedAt: true,
});

export const insertWeatherAlertSchema = createInsertSchema(weatherAlerts).omit({
  id: true,
  createdAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type UpsertUser = z.infer<typeof upsertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertFarmerProfile = z.infer<typeof insertFarmerProfileSchema>;
export type FarmerProfile = typeof farmerProfiles.$inferSelect;

export type InsertCrop = z.infer<typeof insertCropSchema>;
export type Crop = typeof crops.$inferSelect;

export type InsertCropRecommendation = z.infer<typeof insertCropRecommendationSchema>;
export type CropRecommendation = typeof cropRecommendations.$inferSelect;

export type InsertDiseaseDetection = z.infer<typeof insertDiseaseDetectionSchema>;
export type DiseaseDetection = typeof diseaseDetections.$inferSelect;

export type InsertCommunityPost = z.infer<typeof insertCommunityPostSchema>;
export type CommunityPost = typeof communityPosts.$inferSelect;

export type InsertPostReply = z.infer<typeof insertPostReplySchema>;
export type PostReply = typeof postReplies.$inferSelect;

export type InsertGovernmentScheme = z.infer<typeof insertGovernmentSchemeSchema>;
export type GovernmentScheme = typeof governmentSchemes.$inferSelect;

export type InsertSchemeApplication = z.infer<typeof insertSchemeApplicationSchema>;
export type SchemeApplication = typeof schemeApplications.$inferSelect;

export type InsertWeatherAlert = z.infer<typeof insertWeatherAlertSchema>;
export type WeatherAlert = typeof weatherAlerts.$inferSelect;

export type InsertPostLike = z.infer<typeof insertPostLikeSchema>;
export type PostLike = typeof postLikes.$inferSelect;
