// File: redux/subscription/subscriptionApi.js

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const subscriptionApi = createApi({
  reducerPath: "subscriptionApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://multimedia.anklegaming.biz/APIs/",
  }),
  endpoints: (builder) => ({
    // ✅ Insert Subscription
    insertSubscription: builder.mutation({
      query: ({ Phone, SubscriptionName, UTRNumber }) => ({
        url: "APIs.asmx/InsertSubscription",
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",
          Phone,
          SubscriptionName,
          UTRNumber,
        }).toString(),
      }),
    }),

    // ✅ Check Subscription
    checkSubscription: builder.mutation({
      query: ({ Phone }) => ({
        url: "APIs.asmx/checkSubscription",

        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",

          Phone,
        }).toString(),
      }),

      transformResponse: (response) => {
        console.log("RAW CHECK SUB RESPONSE:", response);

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

export const { useInsertSubscriptionMutation, useCheckSubscriptionMutation } =
  subscriptionApi;
