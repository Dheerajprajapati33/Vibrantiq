import {
  NativeEventEmitter,
  NativeModules,
  PermissionsAndroid,
  Platform,
} from "react-native";

const { OtpSmsModule } = NativeModules;

export const requestReceiveSmsPermission = async () => {
  if (Platform.OS !== "android") {
    return false;
  }

  try {
    const alreadyGranted = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.RECEIVE_SMS
    );

    if (alreadyGranted) {
      return true;
    }

    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.RECEIVE_SMS,
      {
        title: "OTP Autofill Permission",
        message:
          "Verification OTP ko automatically fill karne ke liye incoming SMS permission allow karein.",
        buttonPositive: "Allow",
        buttonNegative: "Cancel",
      }
    );

    return result === PermissionsAndroid.RESULTS.GRANTED;
  } catch (error) {
    console.log("SMS permission error:", error);
    return false;
  }
};

export const getLatestReceivedOtp = async () => {
  if (Platform.OS !== "android" || !OtpSmsModule) {
    return null;
  }

  try {
    const otp = await OtpSmsModule.getLatestOtp();

    if (typeof otp === "string" && /^\d{6}$/.test(otp)) {
      return otp;
    }

    return null;
  } catch (error) {
    console.log("Get latest OTP error:", error);
    return null;
  }
};

export const clearLatestReceivedOtp = async () => {
  if (Platform.OS !== "android" || !OtpSmsModule) {
    return;
  }

  try {
    await OtpSmsModule.clearLatestOtp();
  } catch (error) {
    console.log("Clear OTP error:", error);
  }
};

export const addOtpSmsListener = callback => {
  if (Platform.OS !== "android" || !OtpSmsModule) {
    return null;
  }

  const eventEmitter = new NativeEventEmitter(OtpSmsModule);

  return eventEmitter.addListener("onOtpReceived", event => {
    const receivedOtp = event?.otp;

    if (
      typeof receivedOtp === "string" &&
      /^\d{6}$/.test(receivedOtp)
    ) {
      callback(receivedOtp);
    }
  });
};