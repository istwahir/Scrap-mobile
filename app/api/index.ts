// Re-export all API modules
import * as authApiModule from './auth.api';
import * as collectorsApiModule from './collectors.api';
import * as dropoffsApiModule from './dropoffs.api';
import * as requestsApiModule from './requests.api';
import * as rewardsApiModule from './rewards.api';

export const authApi = authApiModule;
export const collectorsApi = collectorsApiModule;
export const requestsApi = requestsApiModule;
export const rewardsApi = rewardsApiModule;
export const dropoffsApi = dropoffsApiModule;

// Also export everything for convenience
export * from './auth.api';
export * from './collectors.api';
export * from './dropoffs.api';
export * from './requests.api';
export * from './rewards.api';

