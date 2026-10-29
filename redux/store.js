import { configureStore } from "@reduxjs/toolkit";
import { planApi } from "./Plan/PlanApi";
import { advocateApi } from "./advocate/advocateApi";
import { authApi } from "./auth/authApi";
import { contactApi } from "./contact/ContactApi";
import { caseApi } from "./CourtCase/CaseApi";
import { adminApi } from "./groupadmin/adminApi";
import { marriageApi } from "./marriage/marriageApi";
import { medicalApi } from "./medical/medicalApi";
import { phonebookApi } from "./phonebook/phonebook";
import { profileApi } from "./profile/profileApi";
import { propertyApi } from "./property/propertyApi";
import { subscriptionApi } from "./subscription/subscriptionApi"; // ✅ import

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [adminApi.reducerPath]: adminApi.reducer,

    [propertyApi.reducerPath]: propertyApi.reducer,
    [subscriptionApi.reducerPath]: subscriptionApi.reducer,
    [marriageApi.reducerPath]: marriageApi.reducer,
    [phonebookApi.reducerPath]: phonebookApi.reducer,
    [planApi.reducerPath]: planApi.reducer,
    [profileApi.reducerPath]: profileApi.reducer,
    [medicalApi.reducerPath]: medicalApi.reducer,
    [advocateApi.reducerPath]: advocateApi.reducer,
    [caseApi.reducerPath]: caseApi.reducer,
    [contactApi.reducerPath]: contactApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      propertyApi.middleware,
      subscriptionApi.middleware,
      marriageApi.middleware,
      phonebookApi.middleware,
      planApi.middleware,
      profileApi.middleware,
      medicalApi.middleware,
      advocateApi.middleware,
      caseApi.middleware,
      contactApi.middleware,
      adminApi.middleware,
    ),
});
