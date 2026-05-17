// Mock Firebase Auth Implementation for Phone OTP
// Replace with actual firebase/auth imports and config when ready.

export interface UserInfo {
  uid: string;
  phoneNumber: string;
}

class FirebaseAuthMock {
  private currentUser: UserInfo | null = null;
  private expectedOtp = '123456'; // Fixed OTP for mock testing

  public async sendSignInLinkToPhone(phoneNumber: string, appVerifier: any = null): Promise<any> {
    console.log(`[Firebase Mock] Sending OTP to ${phoneNumber}`);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          verificationId: 'mock-verification-id',
          confirm: async (otp: string) => this.confirmOtp(otp, phoneNumber)
        });
      }, 1000); // Simulate network delay
    });
  }

  private async confirmOtp(otp: string, phoneNumber: string): Promise<UserInfo> {
    console.log(`[Firebase Mock] Verifying OTP: ${otp}`);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (otp === this.expectedOtp) {
          this.currentUser = { uid: 'mock-uid-' + Date.now(), phoneNumber };
          resolve(this.currentUser);
        } else {
          reject(new Error('auth/invalid-verification-code'));
        }
      }, 800);
    });
  }

  public async signOut(): Promise<void> {
    console.log('[Firebase Mock] Signing out');
    return new Promise((resolve) => {
      setTimeout(() => {
        this.currentUser = null;
        resolve();
      }, 500);
    });
  }

  public getCurrentUser(): UserInfo | null {
    return this.currentUser;
  }
}

export const auth = new FirebaseAuthMock();
