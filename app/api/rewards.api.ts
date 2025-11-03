import axiosInstance, { ApiResponse, PaginatedResponse } from './axios.config';

export interface RewardTransaction {
  id: string;
  user_id: string;
  type: 'earned' | 'redeemed';
  points: number;
  description: string;
  reference_id?: string;
  reference_type?: 'collection' | 'redemption' | 'bonus';
  created_at: string;
}

export interface RewardBalance {
  total_earned: number;
  total_redeemed: number;
  current_balance: number;
  lifetime_points: number;
}

export interface RedemptionOption {
  id: string;
  title: string;
  description: string;
  points_required: number;
  value: number;
  type: 'mpesa' | 'voucher' | 'donation' | 'product';
  partner?: string;
  icon?: string;
  available: boolean;
}

// Get reward balance
export const getRewardBalance = async (): Promise<ApiResponse<RewardBalance>> => {
  const response = await axiosInstance.get('/rewards/balance');
  return response.data;
};

// Get reward transaction history
export const getRewardHistory = async (
  page = 1,
  limit = 20,
  type?: 'earned' | 'redeemed'
): Promise<PaginatedResponse<RewardTransaction>> => {
  const params: any = { page, limit };
  if (type) params.type = type;
  
  const response = await axiosInstance.get('/rewards/history', { params });
  return response.data;
};

// Get available redemption options
export const getRedemptionOptions = async (): Promise<ApiResponse<RedemptionOption[]>> => {
  const response = await axiosInstance.get('/rewards/redemption-options');
  return response.data;
};

// Redeem points for M-Pesa
export const redeemForMpesa = async (
  points: number,
  phoneNumber: string
): Promise<ApiResponse<{
  transaction_id: string;
  amount: number;
  status: string;
}>> => {
  const response = await axiosInstance.post('/rewards/redeem/mpesa', {
    points,
    phone_number: phoneNumber,
  });
  return response.data;
};

// Redeem points for voucher
export const redeemForVoucher = async (
  redemptionOptionId: string
): Promise<ApiResponse<{
  voucher_code: string;
  expires_at: string;
}>> => {
  const response = await axiosInstance.post('/rewards/redeem/voucher', {
    redemption_option_id: redemptionOptionId,
  });
  return response.data;
};

// Donate points to charity
export const donatePoints = async (
  points: number,
  charityId: string
): Promise<ApiResponse> => {
  const response = await axiosInstance.post('/rewards/donate', {
    points,
    charity_id: charityId,
  });
  return response.data;
};

// Get leaderboard
export const getLeaderboard = async (
  period: 'week' | 'month' | 'year' | 'all' = 'month',
  limit = 10
): Promise<ApiResponse<Array<{
  rank: number;
  user_id: string;
  name: string;
  points: number;
  collections: number;
  avatar?: string;
}>>> => {
  const response = await axiosInstance.get('/rewards/leaderboard', {
    params: { period, limit },
  });
  return response.data;
};

// Get user rank
export const getUserRank = async (): Promise<ApiResponse<{
  rank: number;
  total_users: number;
  points: number;
  percentile: number;
}>> => {
  const response = await axiosInstance.get('/rewards/my-rank');
  return response.data;
};

// Check redemption status
export const checkRedemptionStatus = async (
  transactionId: string
): Promise<ApiResponse<{
  status: 'pending' | 'completed' | 'failed';
  message: string;
}>> => {
  const response = await axiosInstance.get(`/rewards/redemption/${transactionId}/status`);
  return response.data;
};

// Get reward milestones
export const getRewardMilestones = async (): Promise<ApiResponse<Array<{
  id: string;
  title: string;
  description: string;
  points_required: number;
  reward: string;
  achieved: boolean;
  progress: number;
}>>> => {
  const response = await axiosInstance.get('/rewards/milestones');
  return response.data;
};

// Claim milestone reward
export const claimMilestone = async (milestoneId: string): Promise<ApiResponse> => {
  const response = await axiosInstance.post(`/rewards/milestones/${milestoneId}/claim`);
  return response.data;
};
