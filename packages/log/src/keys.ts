/**
 * Signing keys for the act log.
 *
 * P1 ships software Ed25519 keys (node:crypto, zero dependencies). The
 * LogSigner / LogVerifier interfaces are the hardware seam: a PKCS#11 / HSM
 * / secure-element signer implements the same two methods and drops in
 * without touching chain logic (docs/part3/ceremony.md covers the ceremony).
 */
import {
  createPrivateKey,
  createPublicKey,
  generateKeyPairSync,
  sign,
  verify,
} from "node:crypto";

export interface LogSigner {
  readonly publicKeyPem: string;
  /** Ed25519 signature over the exact bytes given. */
  sign(data: Uint8Array): Uint8Array;
}

export interface LogVerifier {
  readonly publicKeyPem: string;
  verify(data: Uint8Array, signature: Uint8Array): boolean;
}

export function generateSigningKey(): { privateKeyPem: string; publicKeyPem: string } {
  const { privateKey, publicKey } = generateKeyPairSync("ed25519");
  return {
    privateKeyPem: privateKey.export({ type: "pkcs8", format: "pem" }).toString(),
    publicKeyPem: publicKey.export({ type: "spki", format: "pem" }).toString(),
  };
}

export function signerFromPrivateKeyPem(privateKeyPem: string): LogSigner {
  const key = createPrivateKey(privateKeyPem);
  const publicKeyPem = createPublicKey(key).export({ type: "spki", format: "pem" }).toString();
  return {
    publicKeyPem,
    sign: (data) => new Uint8Array(sign(null, data, key)),
  };
}

export function verifierFromPublicKeyPem(publicKeyPem: string): LogVerifier {
  const key = createPublicKey(publicKeyPem);
  return {
    publicKeyPem,
    verify: (data, signature) => verify(null, data, key, signature),
  };
}