import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const PROFILE_TOKEN = "MULTIDKALKAKLJKJA";

export const profileApi = createApi({
  reducerPath: "profileApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://multimedia.anklegaming.biz/APIs/",
  }),

  endpoints: (builder) => ({
    // Show About / Terms / Privacy

    showForms: builder.query({
      query: (Type) => ({
        url: "APIs.asmx/ShowForms",

        method: "GET",

        params: {
          token: PROFILE_TOKEN,

          Type:
            Type === "about_us"
              ? "About Us"
              : Type === "termComdition"
                ? "Term Condition"
                : Type === "Privacypolicy"
                  ? "Privacy Policy"
                  : Type,
        },

        headers: {
          Accept: "application/json",
        },
      }),

      transformResponse: (response) => {
        console.log("SHOW FORM RESPONSE:", response);

        if (response?.d) {
          if (typeof response.d === "string") {
            return JSON.parse(response.d);
          }

          return response.d;
        }

        return response;
      },
    }),
  }),
});

export const { useShowFormsQuery } = profileApi;
