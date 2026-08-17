import crypto from 'crypto';
import { BlockchainAuditRecord } from '../src/types';

class AuditChain {
  private chain: BlockchainAuditRecord[] = [];

  constructor() {
    this.createGenesisBlock();
  }

  private calculateHash(
    index: number,
    previousHash: string,
    timestamp: string,
    transactionId: string,
    actor: string,
    action: string,
    details: string
  ): string {
    const raw = `${index}|${previousHash}|${timestamp}|${transactionId}|${actor}|${action}|${details}`;
    return crypto.createHash('sha256').update(raw).digest('hex');
  }

  private createGenesisBlock() {
    const timestamp = new Date('2026-01-01T08:00:00Z').toISOString();
    const genesisHash = this.calculateHash(
      0,
      '0000000000000000000000000000000000000000000000000000000000000000',
      timestamp,
      'GENESIS-0000',
      'System Architecture',
      'INIT_LEDGER',
      'DareAI Rural District Council Immutable Audit Genesis Record'
    );

    this.chain.push({
      blockIndex: 0,
      transactionId: 'GENESIS-0000',
      actor: 'System Architecture',
      actorRole: 'System Administrator',
      action: 'INIT_LEDGER',
      details: 'DareAI Rural District Council Immutable Audit Genesis Record',
      timestamp,
      previousHash: '0000000000000000000000000000000000000000000000000000000000000000',
      hash: genesisHash,
      verified: true,
    });
  }

  public recordAction(
    transactionId: string,
    actor: string,
    actorRole: string,
    action: string,
    details: string
  ): BlockchainAuditRecord {
    const previousBlock = this.chain[this.chain.length - 1];
    const blockIndex = this.chain.length;
    const timestamp = new Date().toISOString();
    const hash = this.calculateHash(
      blockIndex,
      previousBlock.hash,
      timestamp,
      transactionId,
      actor,
      action,
      details
    );

    const record: BlockchainAuditRecord = {
      blockIndex,
      transactionId,
      actor,
      actorRole,
      action,
      details,
      timestamp,
      previousHash: previousBlock.hash,
      hash,
      verified: true,
    };

    this.chain.push(record);
    return record;
  }

  public getChain(): BlockchainAuditRecord[] {
    return [...this.chain].reverse();
  }

  public verifyChain(): { isValid: boolean; totalBlocks: number; brokenBlockIndex?: number } {
    for (let i = 1; i < this.chain.length; i++) {
      const current = this.chain[i];
      const previous = this.chain[i - 1];

      if (current.previousHash !== previous.hash) {
        return { isValid: false, totalBlocks: this.chain.length, brokenBlockIndex: i };
      }

      const calculated = this.calculateHash(
        current.blockIndex,
        current.previousHash,
        current.timestamp,
        current.transactionId,
        current.actor,
        current.action,
        current.details
      );

      if (calculated !== current.hash) {
        return { isValid: false, totalBlocks: this.chain.length, brokenBlockIndex: i };
      }
    }

    return { isValid: true, totalBlocks: this.chain.length };
  }
}

export const auditLedger = new AuditChain();
