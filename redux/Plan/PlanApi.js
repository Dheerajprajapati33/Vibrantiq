import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const PLAN_TOKEN = "MULTIDKALKAKLJKJA";

const parsePlanResponse = (response) => {
  try {
    if (Array.isArray(response)) {
      return response;
    }

    if (response?.d) {
      if (Array.isArray(response.d)) {
        return response.d;
      }

      if (typeof response.d === "string") {
        return JSON.parse(response.d);
      }
    }

    if (typeof response === "string") {
      return JSON.parse(response);
    }

    return [];
  } catch (error) {
    console.log("PLAN PARSE ERROR", error);

    return [];
  }
};

export const planApi = createApi({
  reducerPath: "planApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://multimedia.anklegaming.biz/APIs/APIs.asmx/",
  }),

  tagTypes: ["Plans"],

  endpoints: (builder) => ({
    // SHOW PLANS
    getPlans: builder.query({
      query: () => ({
        url: "ShowPlan",

        method: "GET",

        params: {
          token: PLAN_TOKEN,
        },

        headers: {
          Accept: "application/json",
        },
      }),

      transformResponse: (response) => {
        const plans = parsePlanResponse(response);

        return plans.map((plan) => ({
          id: String(plan.Id),

          planName: plan.PlanName,

          title: plan.Title,

          duration: plan.Duration,

          amount: Number(plan.Amount),

          description: plan.Description,

          status: plan.Status,

          originalData: plan,
        }));
      },

      providesTags: ["Plans"],
    }),

    // CREATE SUBSCRIPTION
    createSubscription: builder.mutation({
      query: ({ phone, planId }) => ({
        url: "CreateSubscription",

        method: "GET",

        params: {
          token: PLAN_TOKEN,

          phone: phone,

          planId: planId,
        },

        headers: {
          Accept: "application/json",
        },
      }),

      transformResponse: (response) => {
        console.log("CREATE SUB RESPONSE", response);

        if (response?.d) {
          if (typeof response.d === "string") {
            return JSON.parse(response.d);
          }

          return response.d;
        }

        return response;
      },
    }),

    // VERIFY PAYMENT
    verifyPayment: builder.mutation({
      query: ({ orderId, paymentId, signature }) => ({
        url: "VerifyPayment",

        method: "GET",

        params: {
          token: PLAN_TOKEN,

          orderId: orderId,

          paymentId: paymentId,

          signature: signature,
        },

        headers: {
          Accept: "application/json",
        },
      }),

      transformResponse: (response) => {
        console.log("VERIFY PAYMENT RESPONSE:", response);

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

export const {
  useGetPlansQuery,

  useLazyGetPlansQuery,

  useCreateSubscriptionMutation,
  useVerifyPaymentMutation,
} = planApi;
