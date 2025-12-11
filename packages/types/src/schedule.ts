export type ScheduleStatus = 
  | 'draft' 
  | 'active' 
  | 'paused' 
  | 'processing' 
  | 'completed' 
  | 'failed';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface TargetConfig {
  url: string;
  method: HttpMethod;
  headers?: Record<string, string>;
  payload?: any;
  timeoutSeconds?: number;
}

export interface RetryConfig {
  maxRetries: number;
  backoffMultiplier: number;
  retryDelayMs: number;
}

export interface Schedule {
  id: string;
  tenantId: string;
  name: string;
  description?: string;
  cronExpression: string;
  timezone: string;
  status: ScheduleStatus;
  target: TargetConfig;
  retryConfig: RetryConfig;
  nextRunAt: Date;
  lastRunAt?: Date;
  lockedAt?: Date;
  lockedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateScheduleInput {
  name: string;
  description?: string;
  cronExpression: string;
  timezone?: string;
  target: TargetConfig;
  retryConfig?: Partial<RetryConfig>;
}

export interface UpdateScheduleInput {
  name?: string;
  description?: string;
  cronExpression?: string;
  timezone?: string;
  target?: Partial<TargetConfig>;
  retryConfig?: Partial<RetryConfig>;
  status?: ScheduleStatus;
}
