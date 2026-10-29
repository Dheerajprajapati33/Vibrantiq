import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const TOKEN = "MULTIDKALKAKLJKJA";

export const adminApi = createApi({
  reducerPath: "adminApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://multimedia.anklegaming.biz/APIs/",
  }),

  tagTypes: ["GroupAdmin"],

  endpoints: (builder) => ({
    // =========================
    // SHOW GROUP ADMIN
    // =========================

    showGroupAdmin: builder.query({
      query: (phone) => ({
        url: "APIs.asmx/ShowGroupAdmin",

        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: TOKEN,

          Phone: phone,
        }).toString(),
      }),

      transformResponse: (response) => {
        if (typeof response === "string") {
          try {
            return JSON.parse(response);
          } catch (error) {
            console.log("GROUP ADMIN PARSE ERROR =>", error);

            return [];
          }
        }

        return Array.isArray(response) ? response : [];
      },

      providesTags: ["GroupAdmin"],
    }),

    // =========================
    // UPDATE GROUP ADMIN
    // =========================

    updateGroupAdmin: builder.mutation({
      query: (data) => ({
        url: "APIs.asmx/UpdatedGroupAdmin",

        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: TOKEN,

          id: String(data.id ?? ""),

          phone: data.phone ?? "",

          groupAdminName: data.groupAdminName ?? "",

          groupAdminWorkPost: data.groupAdminWorkPost ?? "",

          groupAdminMobileNumber: data.groupAdminMobileNumber ?? "",

          groupAdminSelfCode: data.groupAdminSelfCode ?? "",

          organisationCode: data.organisationCode ?? "",

          upperAuthorityName: data.upperAuthorityName ?? "",

          upperAuthorityPostDesignation:
            data.upperAuthorityPostDesignation ?? "",

          upperAuthorityMobileNumber: data.upperAuthorityMobileNumber ?? "",

          upperAuthorityEmailAddress: data.upperAuthorityEmailAddress ?? "",

          lowerAuthorityName: data.lowerAuthorityName ?? "",

          lowerAuthorityPostDesignation:
            data.lowerAuthorityPostDesignation ?? "",

          lowerAuthorityMobileNumber: data.lowerAuthorityMobileNumber ?? "",

          lowerAuthorityEmailAddress: data.lowerAuthorityEmailAddress ?? "",

          stateName: data.stateName ?? "",

          districtName: data.districtName ?? "",

          tehsilName: data.tehsilName ?? "",

          pinCode: data.pinCode ?? "",

          localAddress01: data.localAddress01 ?? "",

          localAddress02: data.localAddress02 ?? "",

          localAddress03: data.localAddress03 ?? "",

          localAddress04: data.localAddress04 ?? "",

          localAddress05: data.localAddress05 ?? "",

          googleLocation: data.googleLocation ?? "",

          consentAccepted: data.consentAccepted ?? "",

          createdDate: data.createdDate ?? "",

          extra1: data.extra1 ?? "",

          extra2: data.extra2 ?? "",

          extra3: data.extra3 ?? "",

          updatedDate: data.updatedDate ?? "",
        }).toString(),
      }),

      transformResponse: (response) => {
        if (typeof response === "string") {
          try {
            return JSON.parse(response);
          } catch (error) {
            return response;
          }
        }

        return response;
      },

      invalidatesTags: ["GroupAdmin"],
    }),
  }),
});

export const {
  useShowGroupAdminQuery,

  useLazyShowGroupAdminQuery,

  useUpdateGroupAdminMutation,
} = adminApi;
