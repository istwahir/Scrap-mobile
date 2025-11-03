/**
 * M-Pesa Daraja API Service
 * 
 * This is a stub/mock implementation. In production, you would:
 * 1. Implement actual M-Pesa Daraja API integration
 * 2. Handle OAuth token generation
 * 3. Implement STK Push for payments
 * 4. Handle callbacks and confirmations
 * 5. Store transaction records
 * 
 * Reference: https://developer.safaricom.co.ke/
 */

interface MpesaPaymentRequest {
  amount: number;
  phoneNumber: string;
  accountReference: string;
  transactionDesc: string;
}

interface MpesaPaymentResponse {
  success: boolean;
  transactionId: string;
  message: string;
}

interface MpesaPayoutRequest {
  amount: number;
  phoneNumber: string;
  occasion: string;
  remarks: string;
}

interface MpesaPayoutResponse {
  success: boolean;
  transactionId: string;
  message: string;
}

class MpesaService {
  private consumerKey: string = '';
  private consumerSecret: string = '';
  private shortcode: string = '';
  private passkey: string = '';
  private callbackUrl: string = '';
  private accessToken: string | null = null;
  private tokenExpiry: number = 0;

  // Initialize with credentials
  initialize(config: {
    consumerKey: string;
    consumerSecret: string;
    shortcode: string;
    passkey: string;
    callbackUrl: string;
  }): void {
    this.consumerKey = config.consumerKey;
    this.consumerSecret = config.consumerSecret;
    this.shortcode = config.shortcode;
    this.passkey = config.passkey;
    this.callbackUrl = config.callbackUrl;
  }

  // Get OAuth access token
  private async getAccessToken(): Promise<string | null> {
    try {
      // Check if token is still valid
      if (this.accessToken && Date.now() < this.tokenExpiry) {
        return this.accessToken;
      }

      // In production, make actual API call to get token
      // const auth = Buffer.from(`${this.consumerKey}:${this.consumerSecret}`).toString('base64');
      // const response = await fetch('https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials', {
      //   headers: {
      //     Authorization: `Basic ${auth}`,
      //   },
      // });
      // const data = await response.json();
      // this.accessToken = data.access_token;
      // this.tokenExpiry = Date.now() + (data.expires_in * 1000);

      // Mock implementation
      this.accessToken = 'mock_access_token';
      this.tokenExpiry = Date.now() + (3600 * 1000); // 1 hour

      return this.accessToken;
    } catch (error) {
      console.error('Error getting M-Pesa access token:', error);
      return null;
    }
  }

  // Initiate STK Push (Lipa Na M-Pesa Online)
  async initiatePayment(request: MpesaPaymentRequest): Promise<MpesaPaymentResponse> {
    try {
      const token = await this.getAccessToken();
      if (!token) {
        throw new Error('Failed to get access token');
      }

      // Validate phone number format (254XXXXXXXXX)
      const phone = this.formatPhoneNumber(request.phoneNumber);
      if (!phone) {
        throw new Error('Invalid phone number format');
      }

      // In production, make actual STK Push request
      // const timestamp = this.generateTimestamp();
      // const password = this.generatePassword(timestamp);
      // 
      // const response = await fetch('https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest', {
      //   method: 'POST',
      //   headers: {
      //     Authorization: `Bearer ${token}`,
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     BusinessShortCode: this.shortcode,
      //     Password: password,
      //     Timestamp: timestamp,
      //     TransactionType: 'CustomerPayBillOnline',
      //     Amount: request.amount,
      //     PartyA: phone,
      //     PartyB: this.shortcode,
      //     PhoneNumber: phone,
      //     CallBackURL: this.callbackUrl,
      //     AccountReference: request.accountReference,
      //     TransactionDesc: request.transactionDesc,
      //   }),
      // });
      // const data = await response.json();

      // Mock implementation
      const transactionId = `MPM${Date.now()}`;
      
      return {
        success: true,
        transactionId,
        message: 'Payment request sent. Please check your phone.',
      };
    } catch (error: any) {
      console.error('Error initiating M-Pesa payment:', error);
      return {
        success: false,
        transactionId: '',
        message: error.message || 'Payment initiation failed',
      };
    }
  }

  // Send money to user (B2C - Business to Customer)
  async sendPayout(request: MpesaPayoutRequest): Promise<MpesaPayoutResponse> {
    try {
      const token = await this.getAccessToken();
      if (!token) {
        throw new Error('Failed to get access token');
      }

      // Validate phone number
      const phone = this.formatPhoneNumber(request.phoneNumber);
      if (!phone) {
        throw new Error('Invalid phone number format');
      }

      // In production, make actual B2C request
      // const response = await fetch('https://sandbox.safaricom.co.ke/mpesa/b2c/v1/paymentrequest', {
      //   method: 'POST',
      //   headers: {
      //     Authorization: `Bearer ${token}`,
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     InitiatorName: 'your_initiator_name',
      //     SecurityCredential: 'your_security_credential',
      //     CommandID: 'BusinessPayment',
      //     Amount: request.amount,
      //     PartyA: this.shortcode,
      //     PartyB: phone,
      //     Remarks: request.remarks,
      //     QueueTimeOutURL: `${this.callbackUrl}/timeout`,
      //     ResultURL: `${this.callbackUrl}/result`,
      //     Occasion: request.occasion,
      //   }),
      // });
      // const data = await response.json();

      // Mock implementation
      const transactionId = `MPB${Date.now()}`;

      return {
        success: true,
        transactionId,
        message: `KES ${request.amount} sent to ${phone}`,
      };
    } catch (error: any) {
      console.error('Error sending M-Pesa payout:', error);
      return {
        success: false,
        transactionId: '',
        message: error.message || 'Payout failed',
      };
    }
  }

  // Query transaction status
  async queryTransaction(transactionId: string): Promise<{
    success: boolean;
    status: 'pending' | 'completed' | 'failed';
    message: string;
  }> {
    try {
      // In production, make actual query request
      // Mock implementation
      return {
        success: true,
        status: 'completed',
        message: 'Transaction completed successfully',
      };
    } catch (error: any) {
      return {
        success: false,
        status: 'failed',
        message: error.message || 'Query failed',
      };
    }
  }

  // Format phone number to 254XXXXXXXXX format
  private formatPhoneNumber(phone: string): string | null {
    // Remove any spaces, dashes, or plus signs
    let formatted = phone.replace(/[\s\-+]/g, '');

    // Handle different formats
    if (formatted.startsWith('0')) {
      formatted = '254' + formatted.substring(1);
    } else if (formatted.startsWith('254')) {
      // Already in correct format
    } else if (formatted.startsWith('7') || formatted.startsWith('1')) {
      formatted = '254' + formatted;
    } else {
      return null; // Invalid format
    }

    // Validate length (should be 12 digits)
    if (formatted.length !== 12) {
      return null;
    }

    return formatted;
  }

  // Generate timestamp for M-Pesa API
  private generateTimestamp(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    return `${year}${month}${day}${hours}${minutes}${seconds}`;
  }

  // Generate password for M-Pesa API
  private generatePassword(timestamp: string): string {
    // In production: Base64(Shortcode + Passkey + Timestamp)
    // const str = `${this.shortcode}${this.passkey}${timestamp}`;
    // return Buffer.from(str).toString('base64');
    return 'mock_password';
  }

  // Validate transaction callback (from M-Pesa)
  validateCallback(callbackData: any): boolean {
    // In production, validate the callback signature
    // and verify it's from M-Pesa
    return true;
  }

  // Process successful payment callback
  processPaymentCallback(callbackData: any): {
    transactionId: string;
    amount: number;
    phone: string;
    reference: string;
  } | null {
    try {
      // In production, extract data from actual callback
      // const body = callbackData.Body.stkCallback;
      // if (body.ResultCode === 0) {
      //   // Payment successful
      //   const metadata = body.CallbackMetadata.Item;
      //   return {
      //     transactionId: metadata.find((i: any) => i.Name === 'MpesaReceiptNumber')?.Value,
      //     amount: metadata.find((i: any) => i.Name === 'Amount')?.Value,
      //     phone: metadata.find((i: any) => i.Name === 'PhoneNumber')?.Value,
      //     reference: body.AccountReference,
      //   };
      // }
      
      return null;
    } catch (error) {
      console.error('Error processing payment callback:', error);
      return null;
    }
  }
}

export default new MpesaService();
