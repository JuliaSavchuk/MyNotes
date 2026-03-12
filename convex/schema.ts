import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";
 
export default defineSchema({
  ...authTables,
  notes: defineTable({
    title: v.string(),
    completed: v.boolean(),
    userId: v.string(),
    category: v.optional(v.string()),
  }).index("by_user", ["userId"]),
});