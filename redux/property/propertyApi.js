import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const propertyApi = createApi({
  reducerPath: "propertyApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://multimedia.anklegaming.biz/APIs/",
  }),

  endpoints: (builder) => ({
    insertProperty: builder.mutation({
      query: (data) => ({
        url: "APIs.asmx/InserPropety",

        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",

          PropertyState: data.PropertyState || "",

          PropertyCity: data.PropertyCity || "",

          PropertyTehsil: data.PropertyTehsil || "",

          Landmark: data.Landmark || "",

          PinCode: data.PinCode || "",

          PropertyPosition: data.PropertyPosition || "",

          NatureOfProperty: data.NatureOfProperty || "",

          PropertyTotalArea: data.PropertyTotalArea || "",

          PropertyLengthEastSide: data.PropertyLengthEastSide || "",

          GovernmentRoadOnEastSide: data.GovernmentRoadOnEastSide || "",

          PropertyLengthWestSide: data.PropertyLengthWestSide || "",

          GovernmentRoadOnWestSide: data.GovernmentRoadOnWestSide || "",

          PropertyLengthNorthSide: data.PropertyLengthNorthSide || "",

          GovernmentRoadOnNorthSide: data.GovernmentRoadOnNorthSide || "",

          PropertyLengthSouthSide: data.PropertyLengthSouthSide || "",

          GovernmentRoadOnSouthSide: data.GovernmentRoadOnSouthSide || "",

          PropertyOwnerMobileNumber: data.PropertyOwnerMobileNumber || "",

          PropertyTotalOwners: data.PropertyTotalOwners || "",

          OwnerContactTime: data.OwnerContactTime || "",

          PropertySaleValue: data.PropertySaleValue || "",

          PossessionPeriodAfterAgreement:
            data.PossessionPeriodAfterAgreement || "",

          PropertyImage: data.PropertyImage || "",

          PropertyImage1: data.PropertyImage1 || "",

          PropertyImage2: data.PropertyImage2 || "",

          PropertyImage3: data.PropertyImage3 || "",

          PropertyImage4: data.PropertyImage4 || "",

          PropertyVideo: data.PropertyVideo || "",

          PropertyVideo1: data.PropertyVideo1 || "",

          PropertyChainPosition: data.PropertyChainPosition || "",

          AdditionalRemarks: data.AdditionalRemarks || "",

          OwnersDealer: data.OwnersDealer || "",

          ChatCall: data.ChatCall || "",

          ShowSelfAll: data.ShowSelfAll || "",

          TypeSaleRent: data.TypeSaleRent || "",

          Phone: data.Phone || "",

          PropertyOwnerLegalDocument: data.PropertyOwnerLegalDocument || "",

          Yard1: data.Yard1 || "",

          Yard2: data.Yard2 || "",

          Address1: data.Address1 || "",

          Address2: data.Address2 || "",

          Address3: data.Address3 || "",

          WardNo: data.WardNo || "",

          LatLong: data.LatLong || "",

          Measurement: data.Measurement || "",

          DealerFirmName: data.DealerFirmName || "",

          DealerEstablishedYear: data.DealerEstablishedYear || "",

          DealerAddress: data.DealerAddress || "",

          State: data.State || "",

          District: data.District || "",

          Tehsil: data.Tehsil || "",
        }).toString(),
      }),
    }),

    showAllProperties: builder.mutation({
      query: ({
        PropertyState,
        PropertyCity,
        PropertyTehsil,
        TypeSaleRent,
      }) => ({
        url: "APIs.asmx/ShowAllProperties",

        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",

          PropertyState: PropertyState || "",

          PropertyCity: PropertyCity || "",

          PropertyTehsil: PropertyTehsil || "",

          TypeSaleRent: TypeSaleRent || "",
        }).toString(),
      }),
    }),

    showSelfProperties: builder.mutation({
      query: (data) => ({
        url: "APIs.asmx/ShowSelfProperties",
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",
          Phone: data.Phone || "",
        }).toString(),
      }),
    }),

    // ✅ UpdateProperty API
    updateProperty: builder.mutation({
      query: (data) => ({
        url: "APIs.asmx/UpdateProperty",
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",
          Id: data.Id || "",
          Phone: data.Phone || "",
          PropertyState: data.PropertyState || "",
          PropertyCity: data.PropertyCity || "",
          PropertyTehsil: data.PropertyTehsil || "",
          Landmark: data.Landmark || "",
          PinCode: data.PinCode || "",
          PropertyPosition: data.PropertyPosition || "",
          NatureOfProperty: data.NatureOfProperty || "",
          PropertyTotalArea: data.PropertyTotalArea || "",
          PropertyLengthEastSide: data.PropertyLengthEastSide || "",
          GovernmentRoadOnEastSide: data.GovernmentRoadOnEastSide || "",
          PropertyLengthWestSide: data.PropertyLengthWestSide || "",
          GovernmentRoadOnWestSide: data.GovernmentRoadOnWestSide || "",
          PropertyLengthNorthSide: data.PropertyLengthNorthSide || "",
          GovernmentRoadOnNorthSide: data.GovernmentRoadOnNorthSide || "",
          PropertyLengthSouthSide: data.PropertyLengthSouthSide || "",
          GovernmentRoadOnSouthSide: data.GovernmentRoadOnSouthSide || "",
          PropertyOwnerMobileNumber: data.PropertyOwnerMobileNumber || "",
          PropertyTotalOwners: data.PropertyTotalOwners || "",
          OwnerContactTime: data.OwnerContactTime || "",
          PropertySaleValue: data.PropertySaleValue || "",
          PossessionPeriodAfterAgreement:
            data.PossessionPeriodAfterAgreement || "",
          PropertyImage: data.PropertyImage || "",
          PropertyImage1: data.PropertyImage1 || "",
          PropertyImage2: data.PropertyImage2 || "",
          PropertyImage3: data.PropertyImage3 || "",
          PropertyImage4: data.PropertyImage4 || "",
          PropertyVideo: data.PropertyVideo || "",
          PropertyVideo1: data.PropertyVideo1 || "",
          PropertyChainPosition: data.PropertyChainPosition || "",
          AdditionalRemarks: data.AdditionalRemarks || "",
          OwnersDealer: data.OwnersDealer || "",
          ChatCall: data.ChatCall || "",
          ShowSelfAll: data.ShowSelfAll || "",
          TypeSaleRent: data.TypeSaleRent || "",
          PropertyOwnerLegalDocument: data.PropertyOwnerLegalDocument || "",
          Yard1: data.Yard1 || "",
          Yard2: data.Yard2 || "",
          Address1: data.Address1 || "",
          Address2: data.Address2 || "",
          Address3: data.Address3 || "",
          WardNo: data.WardNo || "",
          LatLong: data.LatLong || "",
          Measurement: data.Measurement || "",
          DealerFirmName: data.DealerFirmName || "",
          DealerEstablishedYear: data.DealerEstablishedYear || "",
          DealerAddress: data.DealerAddress || "",
          State: data.State || "",
          District: data.District || "",
          Tehsil: data.Tehsil || "",
        }).toString(),
      }),
    }),
  }),
});

export const {
  useInsertPropertyMutation,
  useShowAllPropertiesMutation,
  useShowSelfPropertiesMutation,
  useUpdatePropertyMutation,
} = propertyApi;
