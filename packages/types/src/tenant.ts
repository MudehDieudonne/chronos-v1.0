export type TenantStatus = 'active' | 'suspended';

export interface Tenant {
  id: string;
  name: string;
  apiKeyHash: string;
  status: TenantStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTenantInput {
  name: string;
}

export interface ApiKeyResponse {
  apiKey: string;
  tenantId: string;
}
