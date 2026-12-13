// Frontend PhonePe Payment Gateway (Checkout v2 - Sandbox/Production)
// Note: Credentials are loaded from .env via EXPO_PUBLIC_* variables.

const CLIENT_ID = process.env.EXPO_PUBLIC_PHONEPE_CLIENT_ID || "";
const CLIENT_VERSION = process.env.EXPO_PUBLIC_PHONEPE_CLIENT_VERSION || "1";
const CLIENT_SECRET = process.env.EXPO_PUBLIC_PHONEPE_CLIENT_SECRET || "";
const BASE_URL = (
  process.env.EXPO_PUBLIC_PHONEPE_BASE_URL ||
  "https://api-preprod.phonepe.com/apis/pg-sandbox"
).replace(/\/+$/, "");

// Production and Sandbox use different OAuth token URLs in PhonePe Checkout v2.
const AUTH_URL = (
  process.env.EXPO_PUBLIC_PHONEPE_AUTH_URL ||
  (BASE_URL.includes("pg-sandbox")
    ? `${BASE_URL}/v1/oauth/token`
    : "https://api.phonepe.com/apis/identity-manager/v1/oauth/token")
).replace(/\/+$/, "");

export const PHONEPE_REDIRECT_URL =
  process.env.EXPO_PUBLIC_PHONEPE_REDIRECT_URL ||
  "https://vibrantiq.local/phonepe-callback";

const validateConfig = () => {
  if (!CLIENT_ID || !CLIENT_SECRET || !CLIENT_VERSION) {
    throw new Error(
      "PhonePe credentials missing. Please check EXPO_PUBLIC_PHONEPE_* values in .env",
    );
  }
};

export const generateMerchantOrderId = (prefix = "VIB") => {
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}_${Date.now()}_${randomPart}`;
};

export const getPhonePeAuthToken = async () => {
  validateConfig();

  const body = new URLSearchParams({
    client_id: CLIENT_ID,
    client_version: String(CLIENT_VERSION),
    client_secret: CLIENT_SECRET,
    grant_type: "client_credentials",
  }).toString();

  const response = await fetch(AUTH_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data?.access_token) {
    throw new Error(
      data?.message ||
        data?.error_description ||
        `PhonePe auth failed (HTTP ${response.status})`,
    );
  }

  return data.access_token;
};

export const createPhonePeOrder = async ({
  amount,
  merchantOrderId,
  phone = "",
  planName = "",
  redirectUrl = PHONEPE_REDIRECT_URL,
}) => {
  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    throw new Error("Invalid payment amount.");
  }

  const orderId = merchantOrderId || generateMerchantOrderId();
  const accessToken = await getPhonePeAuthToken();

  const payload = {
    merchantOrderId: orderId,
    amount: Math.round(numericAmount * 100), // PhonePe expects amount in paise
    expireAfter: 1200,
    metaInfo: {
      udf1: String(phone || ""),
      udf2: String(planName || ""),
    },
    paymentFlow: {
      type: "PG_CHECKOUT",
      message: planName ? `Vibrantiq - ${planName}` : "Vibrantiq Subscription",
      merchantUrls: {
        redirectUrl,
      },
    },
  };

  const response = await fetch(`${BASE_URL}/checkout/v2/pay`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `O-Bearer ${accessToken}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data?.redirectUrl) {
    throw new Error(
      data?.message ||
        data?.code ||
        `Failed to create PhonePe order (HTTP ${response.status})`,
    );
  }

  return {
    success: true,
    merchantOrderId: orderId,
    orderId: data.orderId || "",
    state: data.state || "PENDING",
    redirectUrl: data.redirectUrl,
    data,
  };
};

export const checkPhonePeOrderStatus = async (merchantOrderId) => {
  if (!merchantOrderId) {
    throw new Error("merchantOrderId is required to check status.");
  }

  const accessToken = await getPhonePeAuthToken();

  const response = await fetch(
    `${BASE_URL}/checkout/v2/order/${encodeURIComponent(merchantOrderId)}/status?details=false`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `O-Bearer ${accessToken}`,
      },
    },
  );

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data?.message ||
        data?.code ||
        `Failed to check PhonePe status (HTTP ${response.status})`,
    );
  }

  const firstPaymentDetail = Array.isArray(data?.paymentDetails)
    ? data.paymentDetails[0]
    : null;

  return {
    success: true,
    merchantOrderId,
    orderId: data?.orderId || "",
    state: data?.state || "PENDING",
    amount: data?.amount ? Number(data.amount) / 100 : 0,
    transactionId: firstPaymentDetail?.transactionId || "",
    paymentMode: firstPaymentDetail?.paymentMode || "",
    data,
  };
};
