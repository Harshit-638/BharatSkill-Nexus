/**
 * x402 & Blockchain Service (Archived / Disabled)
 * In the BharatSkill Nexus College Mini-Project Edition, real payments, Algorand SDK,
 * and blockchain verification are removed in favor of internal SkillCredits.
 */

export interface X402VerificationResult {
  verified: boolean;
  txId: string;
  confirmedAt: string;
  network: string;
  protocol: string;
}

export function buildX402PaymentRequirements(serviceId: string, priceInr: number) {
  return {
    version: 'mini-project/1.0',
    network: 'educational-simulated',
    amountInr: priceInr,
    serviceId
  };
}
