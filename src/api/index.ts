export {
  registerUser,
  loginUser,
  verifyEmailOtp,
  type LoginRequest,
  type LoginResponse,
  type RegisteredUser,
  type RegisterRequest,
  type RegisterResponse,
  type VerifyEmailOtpRequest,
  type VerifyEmailOtpResponse,
} from './auth';
export {
  getOnboarding,
  type ActiveOnboardingConfig,
  type DisabledOnboardingConfig,
  type OnboardingConfig,
  type OnboardingResponse,
  type OnboardingSlide,
} from './onboarding';
export { ApiError, extractBackendMessage, type ApiErrorKind } from './api-error';
// B4.2/B4.3: profile GET contract used by /profile/edit.
// B4.4: PATCH contract for the explicitly-approved Name/Phone save flow.
export {
  getUserProfile,
  updateUserProfile,
  type ProfileResponse,
  type ProfileUser,
  type UpdateProfileRequest,
} from './profile';
// B7.4: authenticated notification inbox contract. No push/device API is exposed.
export {
  getMyNotifications,
  getNotificationsUnreadCount,
  markAllNotificationsRead,
  markNotificationRead,
  NOTIFICATIONS_PAGE_SIZE,
  type MarkAllReadResponse,
  type MarkNotificationReadResponse,
  type NotificationsEnvelope,
  type NotificationsListData,
  type NotificationsListResponse,
  type NotificationsMetaData,
  type UnreadCountResponse,
  type UserNotification,
} from './notifications';
export {
  createMyCar,
  getMyCars,
  updateMyCar,
  type CreateMyCarRequest,
  type CreateMyCarResponse,
  type MyCar,
  type MyCarsResponse,
  type UpdateMyCarRequest,
  type UpdateMyCarResponse,
} from './user-cars';
export {
  createServiceRequest,
  createTrackedServiceRequest,
  getMyRequestDetails,
  getMyRequests,
  MY_REQUESTS_DEFAULT_PER_PAGE,
  MY_REQUESTS_MAX_PER_PAGE,
  normalizeMyRequestsQuery,
  type CreateServiceRequestInput,
  type CreateServiceRequestResult,
  type CreateTrackedServiceRequestInput,
  type CreateTrackedServiceRequestResult,
  type MyRequestDetail,
  type MyRequestDetailsResponse,
  type MyRequestListItem,
  type MyRequestServiceSummary,
  type MyRequestsMetaData,
  type MyRequestsQuery,
  type MyRequestsResponse,
  type MyRequestTimelineEntry,
  type MyRequestVehicleDetail,
  type MyRequestVehicleSummary,
  type RequestChannel,
  type TrackedServiceRequestData,
  type TrackedServiceRequestDriver,
  type TrackedServiceRequestService,
} from './requests';
export { getAdds, type Add, type AddsMetaData, type AddsResponse } from './adds';
export {
  getServices,
  type Service,
  type ServiceLanguage,
  type ServiceName,
  type ServicesMetaData,
  type ServicesResponse,
} from './services';
export {
  getVehicleById,
  getVehicles,
  getVehiclesByService,
  type BranchResource,
  type CompanyResource,
  type DriverResource,
  type Vehicle,
  type VehicleGeoLocation,
  type VehicleListParams,
  type VehicleResponse,
  type VehiclesByServiceResponse,
  type VehiclesListData,
  type VehiclesMetaData,
  type VehiclesQueryParams,
  type VehiclesResponse,
  type VehicleSort,
} from './vehicles';
export { API_BASE_URL, buildApiUrl, resolveApiBaseUrl } from './config';
export {
  apiDelete,
  apiGet,
  apiPatch,
  apiPost,
  apiPut,
  apiRequest,
  type ApiRequestOptions,
  type HttpMethod,
} from './http-client';
