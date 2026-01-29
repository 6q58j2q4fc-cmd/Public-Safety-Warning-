import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { createSightingReport, getVerifiedSightings, getAllSightingReports } from "./db";
import { notifyOwner } from "./_core/notification";
import { z } from "zod";
import { TRPCError } from "@trpc/server";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  sightings: router({
    /**
     * Submit a new sighting report (public endpoint)
     */
    submit: publicProcedure
      .input(
        z.object({
          location: z.string().min(1, "Location is required"),
          dateTime: z.string().min(1, "Date and time is required"),
          details: z.string().min(10, "Please provide at least 10 characters of detail"),
          contactInfo: z.string().optional(),
          latitude: z.string().optional(),
          longitude: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        // Convert dateTime string to Date object
        const dateTimeObj = new Date(input.dateTime);

        // Create the report in the database
        await createSightingReport({
          location: input.location,
          dateTime: dateTimeObj,
          details: input.details,
          contactInfo: input.contactInfo || null,
          latitude: input.latitude || null,
          longitude: input.longitude || null,
          verified: "pending",
        });

        // Send email notification to kevin@reacohomes.com
        try {
          await notifyOwner({
            title: "New Sighting Report Submitted",
            content: `Location: ${input.location}\nDate/Time: ${input.dateTime}\nDetails: ${input.details}\nContact: ${input.contactInfo || "Anonymous"}`,
          });
        } catch (error) {
          console.error("Failed to send notification:", error);
          // Don't fail the mutation if notification fails
        }

        return { success: true };
      }),

    /**
     * Get all verified sightings for map display (public endpoint)
     */
    getVerified: publicProcedure.query(async () => {
      const sightings = await getVerifiedSightings();
      return sightings;
    }),

    /**
     * Get all sighting reports (admin only)
     */
    getAll: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Admin access required",
        });
      }
      const reports = await getAllSightingReports();
      return reports;
    }),
  }),
});

export type AppRouter = typeof appRouter;
