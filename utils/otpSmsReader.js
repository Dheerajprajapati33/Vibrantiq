import { Platform } from "react-native";
import OtpVerify from "react-native-otp-verify";

/**
 * Option 2: Google SMS Retriever API (Zero Sensitive Permissions)
 * Play Protect does NOT flag this because it uses Google Play Services instead of RECEIVE_SMS.
 */

export const requestReceiveSmsPermission = async () => {
  // Google SMS Retriever API does not require android.permission.RECEIVE_SMS
  return true;
};

export const getLatestReceivedOtp = async () => {
  return null;
};

export const clearLatestReceivedOtp = async () => {
  return Promise.resolve();
};

export const addOtpSmsListener = (callback) => {
  if (Platform.OS !== "android") {
    return { remove: () => {} };
  }

  let isSubscribed = true;

  try {
    OtpVerify.getOtp()
      .then(() => {
        OtpVerify.addListener((message) => {
          if (!isSubscribed || !message) {
            return;
          }

          console.log("SMS Retriever received message:", message);

          if (typeof message === "string") {
            // Match 6 digit OTP (fallback to 4-6 digits if needed)
            const match =
              message.match(/\b\d{6}\b/) || message.match(/\b\d{4,6}\b/);

            if (match && match[0]) {
              callback(match[0]);
            }
          }
        });
      })
      .catch((error) => {
        console.log("SMS Retriever start error:", error);
      });
  } catch (error) {
    console.log("SMS Retriever setup error:", error);
  }

  return {
    remove: () => {
      isSubscribed = false;
      try {
        OtpVerify.removeListener();
      } catch (err) {
        console.log("Error removing OTP listener:", err);
      }
    },
  };
};

export const getAppHash = async () => {
  if (Platform.OS !== "android") {
    return "";
  }

  try {
    const hashes = await OtpVerify.getHash();
    return Array.isArray(hashes) ? hashes[0] : hashes || "";
  } catch (error) {
    console.log("Get app hash error:", error);
    return "";
  }
};
