import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const TOKEN = "MULTIDKALKAKLJKJA";

export const advocateApi = createApi({
  reducerPath: "advocateApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://multimedia.anklegaming.biz/APIs/",
  }),

  tagTypes: ["Advocate"],

  endpoints: (builder) => ({
    // SHOW ADVOCATE API
    showAdvocate: builder.query({
      query: (phone) => ({
        url: "APIs.asmx/ShowAdvocate",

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
            return [];
          }
        }

        return Array.isArray(response) ? response : [];
      },

      providesTags: ["Advocate"],
    }),

    // UPDATE ADVOCATE API

    updateAdvocate: builder.mutation({
      query: (data) => ({
        url: "APIs.asmx/UpdatedAdvocate",

        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: TOKEN,

          id: String(data.id ?? ""),

          phone: data.phone ?? "",

          advocateName: data.advocateName ?? "",

          advocateMobileNumber: data.advocateMobileNumber ?? "",

          registrationNumber: data.registrationNumber ?? "",

          serviceCategory: data.serviceCategory ?? "",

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

          morningStartTime: data.morningStartTime ?? "",

          morningCloseTime: data.morningCloseTime ?? "",

          eveningStartTime: data.eveningStartTime ?? "",

          eveningCloseTime: data.eveningCloseTime ?? "",

          courtOfficeStateName: data.courtOfficeStateName ?? "",

          courtOfficeDistrictName: data.courtOfficeDistrictName ?? "",

          courtOfficeTehsilName: data.courtOfficeTehsilName ?? "",

          courtOfficePinCode: data.courtOfficePinCode ?? "",

          courtOfficeLocalAddress01: data.courtOfficeLocalAddress01 ?? "",

          courtOfficeLocalAddress02: data.courtOfficeLocalAddress02 ?? "",

          courtOfficeLocalAddress03: data.courtOfficeLocalAddress03 ?? "",

          courtOfficeLocalAddress04: data.courtOfficeLocalAddress04 ?? "",

          courtOfficeLocalAddress05: data.courtOfficeLocalAddress05 ?? "",

          courtOfficeGoogleLocation: data.courtOfficeGoogleLocation ?? "",

          courtName: data.courtName ?? "",

          chamberNumber: data.chamberNumber ?? "",

          tableNumber: data.tableNumber ?? "",

          searchOption: data.searchOption ?? "",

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

      invalidatesTags: ["Advocate"],
    }),
  }),
});

export const {
  useShowAdvocateQuery,

  useLazyShowAdvocateQuery,

  useUpdateAdvocateMutation,
} = advocateApi;
