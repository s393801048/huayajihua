import { publicProcedure, router } from "../_core/trpc";
import { z } from "zod";
import * as db from "../db";
import { notifyOwner } from "../_core/notification";

export const stewardsRouter = router({
  getAll: publicProcedure
    .input(z.object({
      type: z.string().optional(),
    }))
    .query(({ input }) =>
      db.getStewards(input.type)
    ),
  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) =>
      db.getStewardById(input.id)
    ),
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(({ input }) =>
      db.getStewardBySlug(input.slug)
    ),
  submitApplication: publicProcedure
    .input(z.object({
      stewardId: z.number(),
      name: z.string(),
      phone: z.string(),
      wechat: z.string(),
      currentCity: z.string(),
      ageGroup: z.string(),
      desiredProjectType: z.string(),
      specificProjectName: z.string().optional(),
      personalIntroduction: z.string().optional(),
      pastExperience: z.string().optional(),
      skills: z.array(z.string()).optional(),
      applicationReason: z.string().optional(),
      understandingOfRuralEntrepreneurship: z.string().optional(),
      availableArrivalTime: z.string().optional(),
      residencePeriod: z.string(),
      acceptVillageLife: z.string(),
      acceptSubsidyAndRevenueSharingModel: z.string(),
      capitalInvestmentWillingness: z.string(),
      needsAccommodation: z.string(),
      portfolioLinks: z.string().optional(),
      additionalNotes: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      try {
        await db.submitStewardApplication({
          stewardId: input.stewardId,
          name: input.name,
          phone: input.phone,
          wechat: input.wechat,
          currentCity: input.currentCity,
          ageGroup: input.ageGroup as any,
          desiredProjectType: input.desiredProjectType,
          specificProjectName: input.specificProjectName,
          personalIntroduction: input.personalIntroduction,
          pastExperience: input.pastExperience,
          skills: input.skills ? JSON.stringify(input.skills) : null,
          applicationReason: input.applicationReason,
          understandingOfRuralEntrepreneurship: input.understandingOfRuralEntrepreneurship,
          availableArrivalTime: input.availableArrivalTime,
          residencePeriod: input.residencePeriod as any,
          acceptVillageLife: input.acceptVillageLife as any,
          acceptSubsidyAndRevenueSharingModel: input.acceptSubsidyAndRevenueSharingModel as any,
          capitalInvestmentWillingness: input.capitalInvestmentWillingness as any,
          needsAccommodation: input.needsAccommodation as any,
          portfolioLinks: input.portfolioLinks,
          additionalNotes: input.additionalNotes,
          status: 'pending',
          createdAt: new Date(),
          updatedAt: new Date(),
        });

        await notifyOwner({
          title: '新的主理人申请',
          content: `${input.name}（${input.desiredProjectType}）申请成为主理人。请前往后台审核。`,
        });

        return { success: true };
      } catch (error) {
        console.error('Error submitting steward application:', error);
        throw error;
      }
    }),
});
