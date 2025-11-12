// services/PaymentService.ts
import axios from "axios";
import { PaymentResponse, PaymentValidationPayload } from "types/payment";

//const PAYMENT_BASE_URL = "https://payment-service-en2c.onrender.com";
const PAYMENT_BASE_URL = "http://localhost:3003";

export interface PaymentInitializePayload {
  stage: "initialize";
  card_number: string;
  cvv: string;
  expiry_month: string;
  expiry_year: string;
  email: string;
  amount: number;
  mode: "test" | "live";
  cardholder_name: string;
  metadata: {
    order_id: number;
    order_ref: string;
    user_id: number;
    currency: string;
  };
}

export interface PaymentInitializeResponse {
  success: boolean;
  message: string;
  data?: {
    transaction_ref: string;
    authorization_url?: string;
    status: string;
    amount: number;
    currency: string;
  };
}

export interface SimpleVerifyPayload {
  stage: "verify";
  reference: string;
  mode: "test" | "live";
}

export interface PaymentVerifyResponse {
  success: boolean;
  message: string;
  data?: {
    reference: string;
    status: "success" | "failed" | "pending";
    amount: number;
    currency: string;
    payment_method: string;
    paid_at?: string;
    authorization_code?: string;
  };
}

export interface PaymentError {
  success: false;
  message: string;
  error?: any;
}

export class PaymentService {
  // Initialize payment transaction
  static async initializePayment(
    payload: Omit<PaymentInitializePayload, "stage">
  ): Promise<PaymentResponse> {
    try {
      const paymentPayload: PaymentInitializePayload = {
        ...payload,
        stage: "initialize",
      };

      const response = await axios.post(`${PAYMENT_BASE_URL}`, paymentPayload, {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 30000,
      });

      return response.data;
    } catch (error: any) {
      console.error("Error initializing payment:", error);

      if (axios.isAxiosError(error)) {
        throw {
          success: false,
          message:
            error.response?.data?.message || "Payment initialization failed",
          error: error.response?.data,
        };
      }

      throw {
        success: false,
        message: "Network error occurred while initializing payment",
        error,
      };
    }
  }

  static async validatePin(
    payload: PaymentValidationPayload
  ): Promise<PaymentResponse> {
    try {
      const response = await axios.post(`${PAYMENT_BASE_URL}`, payload, {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 30000,
      });

      return response.data;
    } catch (error: any) {
      console.error("Error validating PIN:", error);

      if (axios.isAxiosError(error)) {
        throw {
          success: false,
          message: error.response?.data?.message || "PIN validation failed",
          error: error.response?.data,
        };
      }

      throw {
        success: false,
        message: "Network error occurred while validating PIN",
        error,
      };
    }
  }

  static async validateOtp(
    payload: PaymentValidationPayload
  ): Promise<PaymentResponse> {
    try {
      const response = await axios.post(`${PAYMENT_BASE_URL}`, payload, {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 30000,
      });

      return response.data;
    } catch (error: any) {
      console.error("Error validating OTP:", error);

      if (axios.isAxiosError(error)) {
        throw {
          success: false,
          message: error.response?.data?.message || "OTP validation failed",
          error: error.response?.data,
        };
      }

      throw {
        success: false,
        message: "Network error occurred while validating OTP",
        error,
      };
    }
  }

  static async validatePhone(
    payload: PaymentValidationPayload
  ): Promise<PaymentResponse> {
    try {
      const response = await axios.post(`${PAYMENT_BASE_URL}`, payload, {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 30000,
      });

      return response.data;
    } catch (error: any) {
      console.error("Error validating phone:", error);

      if (axios.isAxiosError(error)) {
        throw {
          success: false,
          message: error.response?.data?.message || "Phone validation failed",
          error: error.response?.data,
        };
      }

      throw {
        success: false,
        message: "Network error occurred while validating phone",
        error,
      };
    }
  }

  static async verifyPaymentByReference(
    reference: string,
    mode: "test" | "live" = "test"
  ): Promise<PaymentVerifyResponse> {
    try {
      const payload: SimpleVerifyPayload = {
        stage: "verify",
        reference: reference,
        mode: mode,
      };

      const response = await axios.post(`${PAYMENT_BASE_URL}`, payload, {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 30000,
      });

      return response.data;
    } catch (error: any) {
      console.error("Error verifying payment:", error);

      if (axios.isAxiosError(error)) {
        throw {
          success: false,
          message:
            error.response?.data?.message || "Payment verification failed",
          error: error.response?.data,
        };
      }

      throw {
        success: false,
        message: "Network error occurred while verifying payment",
        error,
      };
    }
  }
}

export default PaymentService;
