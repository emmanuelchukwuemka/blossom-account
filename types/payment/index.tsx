export interface PaymentValidationPayload {
  stage: string;
  reference: string;
  [key: string]: any;
  mode: "test" | "live";
}

export interface PaymentResponse {
  success: boolean;
  message: string;
  data?: {
    reference: string;
    status: string;
    message?: string;
  };
}
