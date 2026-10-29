import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
  reducerPath: "authApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://multimedia.anklegaming.biz/APIs/",

    responseHandler: async (response) => {
      const text = await response.text();

      return text;
    },
  }),

  endpoints: (builder) => ({
    // REGISTER

    registerUser: builder.mutation({
      query: ({ Name, Phone, Password, FriendReferCode, Address }) => ({
        url: "APIs.asmx/Register",
        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",

          Name,
          Phone,
          Password,

          FriendReferCode: FriendReferCode || "",

          Address: Address || "",
        }).toString(),
      }),
    }),

    // SEND OTP

    sendOtp: builder.mutation({
      query: ({ phone, otp }) => ({
        url: "APIs.asmx/SendSMS",
        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          phone,
          otp,
        }).toString(),
      }),
    }),

    // LOGIN USER

    loginUser: builder.mutation({
      query: ({ Phone, Password }) => ({
        url: "APIs.asmx/LoginUser",
        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",

          Phone,
          Password,
        }).toString(),
      }),
    }),

    // SHOW USER PROFILE

    showUser: builder.mutation({
      query: ({ Phone }) => ({
        url: "APIs.asmx/ShowUsers",
        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",
          Phone,
        }).toString(),
      }),
    }),

    // UPDATE PROFILE

    updateProfile: builder.mutation({
      query: ({ Name, Phone, Img, Address }) => ({
        url: "APIs.asmx/UpdateRegister",
        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",

          Name,
          Phone,

          Img: Img || "",

          Address: Address || "",
        }).toString(),
      }),
    }),
    forgotPassword: builder.mutation({
      query: ({ Phone, Password }) => ({
        url: "APIs.asmx/ForgotPassword",
        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",

          Phone,

          NewPassword: Password,
        }).toString(),
      }),
    }),

    checkNumber: builder.mutation({
      query: ({ Phone }) => ({
        url: "APIs.asmx/CheckNumber",
        method: "POST",

        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",

          Phone,
        }).toString(),
      }),
    }),

    // ✅ Add this inside your authApi endpoints
    showUpi: builder.mutation({
      query: () => ({
        url: "APIs.asmx/ShowUpi",
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          token: "MULTIDKALKAKLJKJA",
        }).toString(),
      }),
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useSendOtpMutation,
  useLoginUserMutation,
  useShowUserMutation,
  useUpdateProfileMutation,
  useForgotPasswordMutation,
  useCheckNumberMutation,
  useShowUpiMutation,
} = authApi;
