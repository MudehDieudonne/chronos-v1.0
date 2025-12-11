export type ExecutionStatus = 'success' | 'failed' | 'timeout' | 'retrying';

export interface Execution {
  id: string;
  scheduleId: string;
  tenantId: string;
  status: ExecutionStatus;
  startedAt: Date;
  completedAt?: Date;
  durationMs?: number;
  httpStatusCode?: number;
  responseBody?: string;
  errorMessage?: string;
  retryAttempt: number;
  idempotencyKey: string;
  createdAt: Date;
}

export interface ExecutionLog {
  timestamp: Date;
  level: 'info' | 'warn' | 'error';
  message: string;
  data?: Record<string, any>;
}
