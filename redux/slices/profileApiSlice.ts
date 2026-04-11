import { baseApi } from "../baseApiSlice";

// 📦 Types
export interface CreateProfileRequest {
  handle: string;
  recoveryEmail?: string;
}

export interface ProfileResponse {
  handle: string;
  avatarUrl?: string;
}

// 🔌 Inject endpoints
export const profileApiSlice = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createProfile: builder.mutation<
      ProfileResponse,
      CreateProfileRequest
    >({
      query: (body) => ({
        url: "/profile/create",
        method: "POST",
        body,
      }),
    }),

    getProfile: builder.query<ProfileResponse, void>({
      query: () => ({
        url: "/profile/me",
        method: "GET",
      }),
    }),
  }),
});

export const {
  useCreateProfileMutation,
  useGetProfileQuery,
} = profileApiSlice;