import { db } from './db';
import { auditLedger } from './auditChain';
import { PaymentRecord } from '../src/types';

export interface PaymentRequest {
  accountId: string;
  amountUSD: number;
  phone: string;
  channel: 'USSD' | 'WhatsApp' | 'Web Portal';
  provider: 'EcoCash' | 'InnBucks' | 'OneMoney' | 'ZimSwitch';
}

export interface PaymentResponse {
  success: boolean;
  transactionId: string;
  reference: string;
  amountUSD: number;
  newBalanceUSD: number;
  message: string;
  auditHash: string;
  receiptTimestamp: string;
}

export interface PaymentProvider {
  createPayment(req: PaymentRequest): Promise<PaymentResponse>;
  checkStatus(transactionId: string): Promise<{ status: string; details: any }>;
}

export class MockPaymentProvider implements PaymentProvider {
  async createPayment(req: PaymentRequest): Promise<PaymentResponse> {
    const account = db.accounts.find((a) => a.id.toUpperCase() === req.accountId.toUpperCase());
    if (!account) {
      throw new Error(`Council account ${req.accountId} not found.`);
    }

    if (req.amountUSD <= 0) {
      throw new Error('Payment amount must be greater than 0.');
    }

    const txId = `PAY-${Date.now().toString().slice(-6)}`;
    const reference = `${req.provider.toUpperCase().slice(0, 3)}-${Math.floor(10000000 + Math.random() * 90000000)}`;
    const timestamp = new Date().toISOString();

    // Deduct balance
    const previousBalance = account.outstandingBalance;
    account.outstandingBalance = Math.max(0, Number((account.outstandingBalance - req.amountUSD).toFixed(2)));
    account.lastPaymentDate = timestamp.split('T')[0];
    account.lastPaymentAmount = req.amountUSD;
    if (account.outstandingBalance === 0) {
      account.status = 'Active';
    }

    // Record in audit ledger
    const auditRecord = auditLedger.recordAction(
      txId,
      `Resident ${account.residentName} (${req.phone})`,
      'Citizen / Payer',
      'COUNCIL_BILL_PAYMENT',
      `Payment of US$${req.amountUSD.toFixed(2)} received via ${req.channel} [${req.provider} Ref: ${reference}]. Account ${account.id} balance reduced from US$${previousBalance.toFixed(2)} to US$${account.outstandingBalance.toFixed(2)}.`
    );

    const paymentRecord: PaymentRecord = {
      id: txId,
      accountId: account.id,
      residentName: account.residentName,
      amount: req.amountUSD,
      channel: req.channel,
      provider: req.provider,
      reference,
      timestamp,
      status: 'Completed',
      auditHash: auditRecord.hash,
    };

    db.payments.unshift(paymentRecord);

    return {
      success: true,
      transactionId: txId,
      reference,
      amountUSD: req.amountUSD,
      newBalanceUSD: account.outstandingBalance,
      message: `Payment of US$${req.amountUSD.toFixed(2)} successfully credited to account ${account.id}.`,
      auditHash: auditRecord.hash,
      receiptTimestamp: timestamp,
    };
  }

  async checkStatus(transactionId: string) {
    const payment = db.payments.find((p) => p.id === transactionId);
    return {
      status: payment ? payment.status : 'NotFound',
      details: payment || null,
    };
  }
}

export const paymentService: PaymentProvider = new MockPaymentProvider();
