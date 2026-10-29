// redux/phonebook/phonebook.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// ✅ Phonebook API
export const phonebookApi = createApi({
  reducerPath: "phonebookApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://multimedia.anklegaming.biz/APIs/",
  }),
  endpoints: (builder) => ({
    insertEmployee: builder.mutation({
      query: (data) => ({
        url: "APIs.asmx/InsertEmployee",
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",
          stateName: data.stateName || "",
          district: data.district || "",
          tehsil: data.tehsil || "",
          pincode: data.pincode || "",
          houseNumber: data.houseNumber || "",
          alfaNumber: data.alfaNumber || "",
          wardNumber: data.wardNumber || "",
          landmark: data.landmark || "",
          latitude: data.latitude || "",
          longitude: data.longitude || "",
          googleAddress: data.googleAddress || "",
          name: data.name || "",
          fatherName: data.fatherName || "",
          email: data.email || "",
          post: data.post || "",
          postingDate: data.postingDate || "",
          qualification: data.qualification || "",
          serviceType: data.serviceType || "",
          organizationName: data.organizationName || "",
          organizationEmail: data.organizationEmail || "",
          organizationWork: data.organizationWork || "",
          contactMode: data.contactMode || "",
        }).toString(),
      }),
    }),

    // ✅ Add this inside endpoints builder in phonebook.js

    insertEmployers: builder.mutation({
      query: (data) => ({
        url: "APIs.asmx/InsertEmployers",
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",
          adminName: data.adminName || "",
          adminPost: data.adminPost || "",
          adminNumber: data.adminNumber || "",
          adminSelfCode: data.adminSelfCode || "",
          adminOrganizationCode: data.adminOrganizationCode || "",
          upperAuthorityTotalNos: data.upperAuthorityTotalNos || "",
          upperAuthorityName: data.upperAuthorityName || "",
          upperAuthorityPost: data.upperAuthorityPost || "",
          lowerAuthorityNos: data.lowerAuthorityNos || "",
          lowerAuthorityName: data.lowerAuthorityName || "",
          lowerAuthorityPost: data.lowerAuthorityPost || "",
          stateName: data.stateName || "",
          districtName: data.districtName || "",
          tehsil: data.tehsil || "",
          pinCode: data.pinCode || "",
          houseNumber: data.houseNumber || "",
          alfaNumber: data.alfaNumber || "",
          wardNumber: data.wardNumber || "",
          googleLocation: data.googleLocation || "",
        }).toString(),
      }),
    }),
  }),
});

export const { useInsertEmployeeMutation, useInsertEmployersMutation } =
  phonebookApi;
