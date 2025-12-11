import { PrismaClient } from '@prisma/client';
import { parseExpression } from 'cron-parser';

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
});

export { prisma, parseExpression };

// Export types
export type { Schedule, Tenant, Execution } from '@prisma/client';
export type { CreateScheduleInput, UpdateScheduleInput } from '@chronos/types';

// Utility functions
export function calculateNextRun(cronExpression: string, timezone: string = 'UTC'): Date {
  try {
    const interval = parseExpression(cronExpression, { tz: timezone });
    return interval.next().toDate();
  } catch (error) {
    throw new Error(`Invalid cron expression: ${cronExpression}`);
  }
}

export function isScheduleDue(schedule: Schedule): boolean {
  return schedule.nextRunAt <= new Date() && schedule.status === 'ACTIVE';
}

export async function getDueSchedules(limit: number = 10) {
  return prisma.$transaction(async (tx) => {
    const dueSchedules = await tx.schedule.findMany({
      where: {
        nextRunAt: { lte: new Date() },
        status: 'ACTIVE',
        OR: [
          { lockedAt: null },
          { lockedAt: { lt: new Date(Date.now() - 5 * 60 * 1000) } } // 5 minutes timeout
        ]
      },
      orderBy: { nextRunAt: 'asc' },
      take: limit,
    });

    // Lock the schedules
    const lockedScheduleIds = dueSchedules.map(schedule => schedule.id);
    if (lockedScheduleIds.length > 0) {
      await tx.schedule.updateMany({
        where: { id: { in: lockedScheduleIds } },
        data: {
          lockedAt: new Date(),
          lockedBy: process.env.WORKER_ID || 'unknown',
          status: 'PROCESSING',
          retryCount: 0
        }
      });
    }

    return dueSchedules;
  });
}

export async function releaseStuckSchedules() {
  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
  
  return prisma.schedule.updateMany({
    where: {
      status: 'PROCESSING',
      lockedAt: { lt: fiveMinutesAgo }
    },
    data: {
      status: 'ACTIVE',
      lockedAt: null,
      lockedBy: null,
      retryCount: { increment: 1 }
    }
  });
}
