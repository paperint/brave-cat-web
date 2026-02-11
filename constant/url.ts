const API_BASE_URL = `${process.env.NEXT_PUBLIC_BASE_URI}/api` || '';
const API_VERSION = 'v1.0.0';

export const URL_PROFILE = `${API_BASE_URL}/${API_VERSION}/profile`;
export const URL_CREATE_USER = `${API_BASE_URL}/${API_VERSION}/user/create`;
export const URL_ADS = `${API_BASE_URL}/${API_VERSION}/ads`;

// Admin Management Code
export const URL_EXPIRED_CODE = `${API_BASE_URL}/${API_VERSION}/code-rewards/expired`;
export const URL_CONDITION_REWARD = `${API_BASE_URL}/${API_VERSION}/condition-rewards`;
export const URL_UPDATE_CONDITION_REWARD = `${API_BASE_URL}/${API_VERSION}/condition-rewards/update`;
export const URL_CODE = `${API_BASE_URL}/${API_VERSION}/code-rewards/codes`;
export const URL_REDEEM_CODE = `${API_BASE_URL}/${API_VERSION}/code-rewards/redeem-code`;
export const URL_REWARDS_CONDITION = `${API_BASE_URL}/${API_VERSION}/condition-rewards/condition`;

// Admin Management User
export const URL_USERS_GUEST_CREATE = `${API_BASE_URL}/${API_VERSION}/users/guest/create`;
export const URL_USERS_GUEST = `${API_BASE_URL}/${API_VERSION}/users/guest`;
export const URL_USERS_GOOGLE = `${API_BASE_URL}/${API_VERSION}/users/google`;
export const URL_USERS_UPDATE_GUEST = `${API_BASE_URL}/${API_VERSION}/users/guest/update`;
export const URL_USERS_UPDATE_GOOGLE = `${API_BASE_URL}/${API_VERSION}/users/google/update`;

// Admin Management Purchase
export const URL_PURCHASE = `${API_BASE_URL}/${API_VERSION}/purchase`;
export const URL_PURCHASE_INQUERY = `${API_BASE_URL}/${API_VERSION}/purchase/inquery`;

// Game
export const URL_GAME_START = `${API_BASE_URL}/${API_VERSION}/game/start`;
export const URL_GAME_END = `${API_BASE_URL}/${API_VERSION}/game/end`;
export const URL_GAME_TRANS = `${API_BASE_URL}/${API_VERSION}/game/transactions`;
export const URL_GAME_CLEAR_STAGE = `${API_BASE_URL}/${API_VERSION}/game/clear-stage`;
export const URL_LEADERBOARD = `${API_BASE_URL}/${API_VERSION}/game/leaderboard`;

// Admin Dashboard API
// Revenue Section
export const URL_TOTAL_CODE = `${API_BASE_URL}/${API_VERSION}/dashboard/revenue/total/code`;
export const URL_TOTAL_CODE_USED = `${API_BASE_URL}/${API_VERSION}/dashboard/revenue/total/code-used`;
export const URL_TOTAL_CODE_EXPIRED = `${API_BASE_URL}/${API_VERSION}/dashboard/revenue/total/code-expired`;
export const URL_TOTAL_CODE_STATUS = `${API_BASE_URL}/${API_VERSION}/dashboard/revenue/total/code-status`;
export const URL_TIME_REDEEM_DAY = `${API_BASE_URL}/${API_VERSION}/dashboard/revenue/time/redeem/day`;
export const URL_REDEEM_DEVICES = `${API_BASE_URL}/${API_VERSION}/dashboard/revenue/redeem/devices`;
export const URL_TOTAL_PURCHASE = `${API_BASE_URL}/${API_VERSION}/dashboard/revenue/total/purchase`;
export const URL_PURCHASE_DAY = `${API_BASE_URL}/${API_VERSION}/dashboard/revenue/time/purchase/day`;
export const URL_PURCHASE_DEVICES = `${API_BASE_URL}/${API_VERSION}/dashboard/revenue/purchase/devices`;

// User Section
export const URL_TOTAL_USER = `${API_BASE_URL}/${API_VERSION}/dashboard/users/total`;
export const URL_TOTAL_USER_WEB = `${API_BASE_URL}/${API_VERSION}/dashboard/users/total/web`;
export const URL_TOTAL_USER_ANDROID = `${API_BASE_URL}/${API_VERSION}/dashboard/users/total/android`;
export const URL_TOTAL_USER_IOS = `${API_BASE_URL}/${API_VERSION}/dashboard/users/total/ios`;
export const URL_TOTAL_GUEST = `${API_BASE_URL}/${API_VERSION}/dashboard/users/total/guest`;
export const URL_TOTAL_GUEST_WEB = `${API_BASE_URL}/${API_VERSION}/dashboard/users/total/guest/web`;
export const URL_TOTAL_GUEST_ANDROID = `${API_BASE_URL}/${API_VERSION}/dashboard/users/total/guest/android`;
export const URL_TOTAL_GUEST_IOS = `${API_BASE_URL}/${API_VERSION}/dashboard/users/total/guest/ios`;
export const URL_TOTAL_DEVICES = `${API_BASE_URL}/${API_VERSION}/dashboard/users/total/device`;
export const URL_USER_ONLINE = `${API_BASE_URL}/${API_VERSION}/users/total/online`;
export const URL_USER_TIME_DEVICES = `${API_BASE_URL}/${API_VERSION}/dashboard/users/time/devices`;
export const URL_USER_TIME_CALENDAR = `${API_BASE_URL}/${API_VERSION}/dashboard/users/time/calendar`;
export const URL_USER_WORLD = `${API_BASE_URL}/${API_VERSION}/dashboard/users/world`;
export const URL_USER_STAGE = `${API_BASE_URL}/${API_VERSION}/dashboard/users/stage`;
export const URL_USER_MONTH = `${API_BASE_URL}/${API_VERSION}/dashboard/users/time/used/month`;
export const URL_USER_WEEK = `${API_BASE_URL}/${API_VERSION}/dashboard/users/time/used/week`;
export const URL_USER_DAY = `${API_BASE_URL}/${API_VERSION}/dashboard/users/time/used/day`;

// Ads Section
export const URL_TOTAL_VIEWS = `${API_BASE_URL}/${API_VERSION}/dashboard/ads/total/view`;
export const URL_TOTAL_ADS = `${API_BASE_URL}/${API_VERSION}/dashboard/ads/total`;
export const URL_TOTAL_CLOSE = `${API_BASE_URL}/${API_VERSION}/dashboard/ads/total/close`;
export const URL_TOTAL_SKIP = `${API_BASE_URL}/${API_VERSION}/dashboard/ads/total/skip`;
export const URL_TOTAL_FINISH = `${API_BASE_URL}/${API_VERSION}/dashboard/ads/total/finish`;
export const URL_ADS_MONTH = `${API_BASE_URL}/${API_VERSION}/dashboard/ads/total/view/month`;
export const URL_ADS_WEEK = `${API_BASE_URL}/${API_VERSION}/dashboard/ads/total/view/week`;
export const URL_ADS_DAY = `${API_BASE_URL}/${API_VERSION}/dashboard/ads/total/view/day`;
export const URL_ADS_CALENDAR = `${API_BASE_URL}/${API_VERSION}/dashboard/ads/total/view/calendar`;
export const URL_ADS_VIEWS_DEVICES = `${API_BASE_URL}/${API_VERSION}/dashboard/ads/total/view/devices`;
export const URL_ADS_DEVICES = `${API_BASE_URL}/${API_VERSION}/dashboard/ads/devices`;

// Management
// Ads
export const URL_CREATE_ADS = `${API_BASE_URL}/${API_VERSION}/ads/create`;
export const URL_UPDATE_ADS = `${API_BASE_URL}/${API_VERSION}/ads/update`;
export const URL_DOWNLOAD = `${API_BASE_URL}/${API_VERSION}/ads/download`;
export const URL_UPLOAD = `${API_BASE_URL}/${API_VERSION}/ads/upload`;
export const URL_DELETE_S3 = `${API_BASE_URL}/${API_VERSION}/ads/clear`;
