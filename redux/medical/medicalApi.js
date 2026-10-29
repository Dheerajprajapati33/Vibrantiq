import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const TOKEN = "MULTIDKALKAKLJKJA";

export const medicalApi = createApi({
  reducerPath: "medicalApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://multimedia.anklegaming.biz/APIs/",
  }),

  tagTypes: ["Medical"],

  endpoints: (builder) => ({
    // Existing Show Medical API
    showMedical: builder.query({
      query: (phone) => ({
        url: "APIs.asmx/ShowMedical",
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
            console.log("SHOW MEDICAL PARSE ERROR:", error);

            return [];
          }
        }

        return Array.isArray(response) ? response : [];
      },

      providesTags: ["Medical"],
    }),

    // New Update Medical API
    updateMedical: builder.mutation({
      query: ({
        id,
        stateName,
        districtName,
        tehsilName,
        pinCode,
        localAddress01,
        localAddress02,
        localAddress03,
        localAddress04,
        localAddress05,
        googleLocation,
        doctorName,
        isClinicNameSameAsDoctorName,
        specialist,
        receptionContactNumber,
        morningStartTime,
        morningCloseTime,
        eveningStartTime,
        eveningCloseTime,
        isAnotherDoctorAvailable,
        directContactPreference,
        searchOption,
        isConsentAccepted,
        createdDate,
        extra1,
        extra2,
        extra3,
        phone,
        updatedDate,
      }) => ({
        url: "APIs.asmx/UpdateMedical",
        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: TOKEN,

          id: String(id ?? ""),

          stateName: stateName ?? "",

          districtName: districtName ?? "",

          tehsilName: tehsilName ?? "",

          pinCode: pinCode ?? "",

          localAddress01: localAddress01 ?? "",

          localAddress02: localAddress02 ?? "",

          localAddress03: localAddress03 ?? "",

          localAddress04: localAddress04 ?? "",

          localAddress05: localAddress05 ?? "",

          googleLocation: googleLocation ?? "",

          doctorName: doctorName ?? "",

          isClinicNameSameAsDoctorName: isClinicNameSameAsDoctorName ?? "",

          specialist: specialist ?? "",

          receptionContactNumber: receptionContactNumber ?? "",

          morningStartTime: morningStartTime ?? "",

          morningCloseTime: morningCloseTime ?? "",

          eveningStartTime: eveningStartTime ?? "",

          eveningCloseTime: eveningCloseTime ?? "",

          isAnotherDoctorAvailable: isAnotherDoctorAvailable ?? "",

          directContactPreference: directContactPreference ?? "",

          searchOption: searchOption ?? "",

          isConsentAccepted: isConsentAccepted ?? "",

          createdDate: createdDate ?? "",

          extra1: extra1 ?? "",

          extra2: extra2 ?? "",

          extra3: extra3 ?? "",

          phone: phone ?? "",

          updatedDate: updatedDate ?? "",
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

      invalidatesTags: ["Medical"],
    }),
  }),
});

export const {
  useShowMedicalQuery,
  useLazyShowMedicalQuery,
  useUpdateMedicalMutation,
} = medicalApi;
