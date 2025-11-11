// services/PaymentService.ts
import axios from "axios";
import { PaymentResponse, PaymentValidationPayload } from "types/payment";

const PAYMENT_BASE_URL = "https://payment-service-en2c.onrender.com";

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

export interface PaymentVerifyPayload {
  stage: "verify";
  transaction_ref: string;
}

export interface PaymentVerifyResponse {
  success: boolean;
  message: string;
  data?: {
    transaction_ref: string;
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
          timeout: 30000,
        },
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

  static validateCardDetails(cardDetails: {
    card_number: string;
    cvv: string;
    expiry_month: string;
    expiry_year: string;
    cardholder_name: string;
  }): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Card number validation (basic)
    const cleanedCardNumber = cardDetails.card_number.replace(/\s/g, "");
    if (!/^\d{13,19}$/.test(cleanedCardNumber)) {
      errors.push("Card number must be between 13 and 19 digits");
    }

    // CVV validation
    if (!/^\d{3,4}$/.test(cardDetails.cvv)) {
      errors.push("CVV must be 3 or 4 digits");
    }

    // Expiry month validation
    const month = parseInt(cardDetails.expiry_month);
    if (month < 1 || month > 12) {
      errors.push("Expiry month must be between 01 and 12");
    }

    // Expiry year validation
    const currentYear = new Date().getFullYear() % 100; // Get last 2 digits
    const year = parseInt(cardDetails.expiry_year);
    if (year < currentYear) {
      errors.push("Card has expired");
    }

    // Cardholder name validation
    if (!cardDetails.cardholder_name.trim()) {
      errors.push("Cardholder name is required");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  static async validatePin(
    payload: PaymentValidationPayload
  ): Promise<PaymentResponse> {
    try {
      const response = await axios.post(`${PAYMENT_BASE_URL}`, payload, {
        headers: {
          "Content-Type": "application/json",
          timeout: 30000,
        },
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
          timeout: 30000, // 30 seconds timeout
        },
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
          timeout: 30000,
        },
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
}

export default PaymentService;
