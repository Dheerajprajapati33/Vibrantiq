import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// ✅ Marriage API
export const marriageApi = createApi({
  reducerPath: "marriageApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://multimedia.anklegaming.biz/APIs/",
  }),
  endpoints: (builder) => ({
    insertMarriage: builder.mutation({
      query: (data) => ({
        url: "APIs.asmx/InsertMarriage",
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",

          FullName: data.FullName || "",
          Gender: data.Gender || "",

          Education: data.Education || "",
          Profession: data.Profession || "",
          Designation: data.Designation || "",
          BusinessAddress: data.BusinessAddress || "",
          MonthlyIncome: data.MonthlyIncome || "",
          DateOfBirth: data.DateOfBirth || "",
          BirthPlace: data.BirthPlace || "",
          BirthTime: data.BirthTime || "",
          Height: data.Height || "",
          Complexion: data.Complexion || "",
          Weight: data.Weight || "",
          ManglikStatus: data.ManglikStatus || "",
          SelfGotra: data.SelfGotra || "",
          MotherGotra: data.MotherGotra || "",
          MobileNumber: data.MobileNumber || "",
          EmailAddress: data.EmailAddress || "",
          FatherName: data.FatherName || "",
          MotherName: data.MotherName || "",
          Address: data.Address || "",
          HouseNumber: data.HouseNumber || "",
          HouseType: data.HouseType || "",
          MarriedBrothers: data.MarriedBrothers || "",
          UnmarriedBrothers: data.UnmarriedBrothers || "",
          MarriedSisters: data.MarriedSisters || "",
          UnmarriedSisters: data.UnmarriedSisters || "",
          MaritalStatus: data.MaritalStatus || "",
          Photo: data.Photo || "",
          RelName: data.RelName || "",
          Relation: data.Relation || "",
          RelProfession: data.RelProfession || "",
          RelConcact: data.RelConcact || "",
          DalalArea: data.DalalArea || "",

          // 🔹 New parameters start here

          Dharam: data.Dharam || "",
          Jati: data.Jati || "",
          Upjati: data.Upjati || "",
          FatherWork: data.FatherWork || "",
          FatherIncome: data.FatherIncome || "",
          MotherWork: data.MotherWork || "",
          MotherIncome: data.MotherIncome || "",
          State: data.State || "",
          District: data.District || "",
          Tehsil: data.Tehsil || "",
          Pincode: data.Pincode || "",
          WardNumber: data.WardNumber || "",
          LandMark: data.LandMark || "",
          DalalId: data.DalalId || "",
          Phone: data.Phone || "",
        }).toString(),
      }),
    }),

    // ✅ New InsertDealer API
    insertDealer: builder.mutation({
      query: (data) => ({
        url: "APIs.asmx/InsertDealer",
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",
          groupAdminName: data.groupAdminName || "",
          groupAdminWork: data.groupAdminWork || "",
          mobileNumber: data.mobileNumber || "",
          jati: data.jati || "",
          upJati: data.upJati || "",
          dharam: data.dharam || "",
          samatiName: data.samatiName || "",
          samatiRegistrationJila: data.samatiRegistrationJila || "",
          groupAdminPosition: data.groupAdminPosition || "",
          samatiRegistrationNumber: data.samatiRegistrationNumber || "",
          establishYear: data.establishYear || "",
          stateName: data.stateName || "",
          districtName: data.districtName || "",
          tehsilName: data.tehsilName || "",
          pinCode: data.pinCode || "",
          houseNumber: data.houseNumber || "",
          alfaNumber: data.alfaNumber || "",
          wardNumber: data.wardNumber || "",
          googleLocation: data.googleLocation || "",
        }).toString(),
      }),
    }),

    // ✅ SHOW DEALER API
    showDealer: builder.mutation({
      query: (data) => ({
        url: "APIs.asmx/ShowDealer",
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",
          DistrictName: data.DistrictName || "",
          TehsilName: data.TehsilName || "",
        }).toString(),
      }),
    }),

    // ✅ Show All Dealer API
    showAllDealer: builder.mutation({
      query: () => ({
        url: "APIs.asmx/ShowAllDealer",
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",
        }).toString(),
      }),
    }),

    // ✅ ShowMarriage API
    showMarriage: builder.mutation({
      query: (filters) => ({
        url: "APIs.asmx/ShowMarriage",
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",
          Gender: filters.Gender || "",
          MaritalStatus: filters.MaritalStatus || "",
          Dharam: filters.Dharam || "",
          District: filters.District || "",
          Tehsil: filters.Tehsil || "",
        }).toString(),
      }),
    }),

    // 🔹 Show Self Marriage API
    showSelfMarriage: builder.mutation({
      query: (data) => ({
        url: "APIs.asmx/ShowSelfMarriage",
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",
          Phone: data.Phone || "",
        }).toString(),
      }),
    }),

    updateMarriage: builder.mutation({
      query: (data) => ({
        url: "APIs.asmx/UpdateMarriage",
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",
          id: data.id || "",
          Phone: data.Phone || "",
          FullName: data.FullName || "",
          Gender: data.Gender || "",
          Education: data.Education || "",
          Profession: data.Profession || "",
          Designation: data.Designation || "",
          BusinessAddress: data.BusinessAddress || "",
          MonthlyIncome: data.MonthlyIncome || "",
          DateOfBirth: data.DateOfBirth || "",
          BirthPlace: data.BirthPlace || "",
          BirthTime: data.BirthTime || "",
          Height: data.Height || "",
          Complexion: data.Complexion || "",
          Weight: data.Weight || "",
          ManglikStatus: data.ManglikStatus || "",
          SelfGotra: data.SelfGotra || "",
          MotherGotra: data.MotherGotra || "",
          MobileNumber: data.MobileNumber || "",
          EmailAddress: data.EmailAddress || "",
          FatherName: data.FatherName || "",
          MotherName: data.MotherName || "",
          Address: data.Address || "",
          HouseNumber: data.HouseNumber || "",
          HouseType: data.HouseType || "",
          MarriedBrothers: data.MarriedBrothers || "",
          UnmarriedBrothers: data.UnmarriedBrothers || "",
          MarriedSisters: data.MarriedSisters || "",
          UnmarriedSisters: data.UnmarriedSisters || "",
          MaritalStatus: data.MaritalStatus || "",
          Photo: data.Photo || "",
          RelName: data.RelName || "",
          Relation: data.Relation || "",
          RelProfession: data.RelProfession || "",
          RelConcact: data.RelConcact || "",
          DalalArea: data.DalalArea || "",
          Dharam: data.Dharam || "",
          Jati: data.Jati || "",
          Upjati: data.Upjati || "",
          FatherWork: data.FatherWork || "",
          FatherIncome: data.FatherIncome || "",
          MotherWork: data.MotherWork || "",
          MotherIncome: data.MotherIncome || "",
          State: data.State || "",
          District: data.District || "",
          Tehsil: data.Tehsil || "",
          Pincode: data.Pincode || "",
          WardNumber: data.WardNumber || "",
          LandMark: data.LandMark || "",
          DalalId: data.DalalId || "",
        }).toString(),
      }),
    }),
  }),
});

export const {
  useInsertMarriageMutation,
  useInsertDealerMutation,
  useShowDealerMutation,
  useShowAllDealerMutation,
  useShowMarriageMutation,
  useShowSelfMarriageMutation,
  useUpdateMarriageMutation,
} = marriageApi;
