import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const TOKEN = "MULTIDKALKAKLJKJA";

export const contactApi = createApi({
  reducerPath: "contactApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://multimedia.anklegaming.biz/APIs/",
  }),

  tagTypes: ["Contact"],

  endpoints: (builder) => ({
    // =========================
    // SHOW CONTACT API
    // =========================

    showContact: builder.query({
      query: (phone) => ({
        url: "APIs.asmx/ShowContact",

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
            console.log("CONTACT PARSE ERROR =>", error);

            return [];
          }
        }

        return Array.isArray(response) ? response : [];
      },

      providesTags: ["Contact"],
    }),

    // =========================
    // UPDATE CONTACT API
    // =========================

    updateContact: builder.mutation({
      query: (data) => ({
        url: "APIs.asmx/UpdatedContact",

        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: TOKEN,

          id: String(data.id ?? ""),

          phone: data.phone ?? "",

          contactShowOption: data.contactShowOption ?? "",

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

          name: data.name ?? "",

          fatherName: data.fatherName ?? "",

          emailAddress: data.emailAddress ?? "",

          post: data.post ?? "",

          postingDate: data.postingDate ?? "",

          selfQualification: data.selfQualification ?? "",

          qualificationFigurePercentage:
            data.qualificationFigurePercentage ?? "",

          degreeNameAndDetails: data.degreeNameAndDetails ?? "",

          selfOccupationServiceDetail: data.selfOccupationServiceDetail ?? "",

          selfOrganisationName: data.selfOrganisationName ?? "",

          selfOrganisationEmail: data.selfOrganisationEmail ?? "",

          selfOrganisationWorkPostDetail:
            data.selfOrganisationWorkPostDetail ?? "",

          directContactOption: data.directContactOption ?? "",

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

      invalidatesTags: ["Contact"],
    }),
  }),
});

export const {
  useShowContactQuery,

  useLazyShowContactQuery,

  useUpdateContactMutation,
} = contactApi;
