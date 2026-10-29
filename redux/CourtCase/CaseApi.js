import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const TOKEN = "MULTIDKALKAKLJKJA";

export const caseApi = createApi({
  reducerPath: "caseApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://multimedia.anklegaming.biz/APIs/",
  }),

  tagTypes: ["CourtCase"],

  endpoints: (builder) => ({
    // ==========================
    // SHOW COURT CASE API
    // ==========================

    showCourtCase: builder.query({
      query: (phone) => ({
        url: "APIs.asmx/ShowCourtCase",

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
            console.log("CASE PARSE ERROR", error);

            return [];
          }
        }

        return Array.isArray(response) ? response : [];
      },

      providesTags: ["CourtCase"],
    }),

    // ==========================
    // UPDATE COURT CASE API
    // ==========================

    updateCourtCase: builder.mutation({
      query: (data) => ({
        url: "APIs.asmx/UpdateCourtCase",

        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: TOKEN,

          id: String(data.id ?? ""),

          phone: data.phone ?? "",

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

          courtName: data.courtName ?? "",

          petitionerName: data.petitionerName ?? "",

          petitionerFullAddress: data.petitionerFullAddress ?? "",

          respondentName: data.respondentName ?? "",

          respondentFullAddress: data.respondentFullAddress ?? "",

          casePastDate: data.casePastDate ?? "",

          caseFutureDate: data.caseFutureDate ?? "",

          caseStage: data.caseStage ?? "",

          petitionerAdvocateName: data.petitionerAdvocateName ?? "",

          petitionerAdvocateMobile: data.petitionerAdvocateMobile ?? "",

          respondentAdvocateName: data.respondentAdvocateName ?? "",

          respondentAdvocateMobile: data.respondentAdvocateMobile ?? "",

          caseSearchPreference: data.caseSearchPreference ?? "",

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

      invalidatesTags: ["CourtCase"],
    }),
  }),
});

export const {
  useShowCourtCaseQuery,

  useLazyShowCourtCaseQuery,

  useUpdateCourtCaseMutation,
} = caseApi;
