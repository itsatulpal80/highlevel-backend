/* =========================
   REGISTER (OTP BASED)
========================= */

// STEP 1: Send OTP
export interface RegisterOtpDTO {
  mobile: string;
}

// STEP 2: Verify OTP & Create User
export interface RegisterVerifyOtpDTO {
  mobile: string;
  otp: string;
}

/* =========================
   LOGIN
========================= */

export interface LoginDTO {
  mobile: string;
  password?: string; // optional (OTP based login supported)
}

/* =========================
   OTP (COMMON)
========================= */

export interface OtpDTO {
  mobile: string;
  otp: string;
}

/* =========================
   RESET PASSWORD
========================= */

export interface ResetPasswordDTO {
  mobile: string;
  newPassword: string;
}

/* =========================
   JWT PAYLOAD
========================= */

export interface JwtPayload {
  id: number;
  mobile: string;
}
