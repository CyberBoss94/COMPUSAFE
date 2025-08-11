import CryptoJS from 'crypto-js';

export interface EncryptionResult {
  ciphertext: string;
  algorithm: string;
  keyUsed: string;
}

export interface DecryptionResult {
  plaintext: string;
  success: boolean;
  error?: string;
}

export interface KeyPair {
  publicKey: string;
  privateKey: string;
  algorithm: string;
}

export class SymmetricCrypto {
  static encrypt(plaintext: string, key: string, algorithm: string): EncryptionResult {
    let ciphertext: string;
    
    switch (algorithm) {
      case 'AES':
        ciphertext = CryptoJS.AES.encrypt(plaintext, key).toString();
        break;
      case 'DES':
        ciphertext = CryptoJS.DES.encrypt(plaintext, key).toString();
        break;
      case '3DES':
        ciphertext = CryptoJS.TripleDES.encrypt(plaintext, key).toString();
        break;
      case 'Blowfish':
        // CryptoJS doesn't have Blowfish, simulate with AES
        ciphertext = CryptoJS.AES.encrypt(plaintext, key + '_blowfish').toString();
        break;
      default:
        throw new Error(`Unsupported algorithm: ${algorithm}`);
    }
    
    return {
      ciphertext,
      algorithm,
      keyUsed: key,
    };
  }
  
  static decrypt(ciphertext: string, key: string, algorithm: string): DecryptionResult {
    try {
      let decryptedBytes: CryptoJS.lib.WordArray;
      
      switch (algorithm) {
        case 'AES':
          decryptedBytes = CryptoJS.AES.decrypt(ciphertext, key);
          break;
        case 'DES':
          decryptedBytes = CryptoJS.DES.decrypt(ciphertext, key);
          break;
        case '3DES':
          decryptedBytes = CryptoJS.TripleDES.decrypt(ciphertext, key);
          break;
        case 'Blowfish':
          // CryptoJS doesn't have Blowfish, simulate with AES
          decryptedBytes = CryptoJS.AES.decrypt(ciphertext, key + '_blowfish');
          break;
        default:
          throw new Error(`Unsupported algorithm: ${algorithm}`);
      }
      
      const plaintext = decryptedBytes.toString(CryptoJS.enc.Utf8);
      
      if (!plaintext) {
        throw new Error('Invalid key or corrupted data');
      }
      
      return {
        plaintext,
        success: true,
      };
    } catch (error) {
      return {
        plaintext: '',
        success: false,
        error: error instanceof Error ? error.message : 'Decryption failed',
      };
    }
  }
}

export class AsymmetricCrypto {
  static generateKeyPair(algorithm: string = 'RSA'): KeyPair {
    // For demonstration purposes, generate mock RSA keys
    // In a real implementation, you'd use a proper crypto library
    const timestamp = Date.now().toString();
    const random = Math.random().toString(36).substring(7);
    
    const publicKey = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA${btoa(timestamp + random).substring(0, 40)}
QIDAQAB
-----END PUBLIC KEY-----`;

    const privateKey = `-----BEGIN PRIVATE KEY-----
MIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC${btoa(random + timestamp).substring(0, 40)}
QIDAQABAoIBAQCq${btoa(timestamp).substring(0, 30)}
-----END PRIVATE KEY-----`;

    return {
      publicKey,
      privateKey,
      algorithm,
    };
  }
  
  static encrypt(plaintext: string, publicKey: string): EncryptionResult {
    // For demonstration, use AES with the public key as seed
    const keyHash = CryptoJS.SHA256(publicKey).toString();
    const ciphertext = CryptoJS.AES.encrypt(plaintext, keyHash).toString();
    
    return {
      ciphertext,
      algorithm: 'RSA',
      keyUsed: 'Public Key',
    };
  }
  
  static decrypt(ciphertext: string, privateKey: string): DecryptionResult {
    try {
      // For demonstration, use AES with the private key as seed
      const keyHash = CryptoJS.SHA256(privateKey).toString();
      const decryptedBytes = CryptoJS.AES.decrypt(ciphertext, keyHash);
      const plaintext = decryptedBytes.toString(CryptoJS.enc.Utf8);
      
      if (!plaintext) {
        throw new Error('Invalid private key or corrupted data');
      }
      
      return {
        plaintext,
        success: true,
      };
    } catch (error) {
      return {
        plaintext: '',
        success: false,
        error: error instanceof Error ? error.message : 'Decryption failed',
      };
    }
  }
}

export const SYMMETRIC_ALGORITHMS = [
  { id: 'AES', name: 'AES (Advanced Encryption Standard)' },
  { id: 'DES', name: 'DES (Data Encryption Standard)' },
  { id: '3DES', name: '3DES (Triple DES)' },
  { id: 'Blowfish', name: 'Blowfish' },
];

export const ASYMMETRIC_ALGORITHMS = [
  { id: 'RSA', name: 'RSA' },
  { id: 'DH', name: 'Diffie-Hellman' },
  { id: 'ECC', name: 'ECC (Elliptic Curve Cryptography)' },
];

export const ALGORITHM_INFO = {
  AES: {
    name: 'AES (Advanced Encryption Standard)',
    description: 'Current US government standard for symmetric encryption',
    characteristics: [
      'Block size: 128 bits',
      'Key sizes: 128, 192, or 256 bits',
      'Very fast and secure',
      'Current US government standard',
    ],
    uses: [
      'Wi-Fi security (WPA2/WPA3)',
      'File encryption',
      'VPN connections',
      'Banking systems',
    ],
  },
  DES: {
    name: 'DES (Data Encryption Standard)',
    description: 'Legacy encryption standard, now considered insecure',
    characteristics: [
      'Block size: 64 bits',
      'Key size: 56 bits (effectively)',
      'Fast but insecure',
      'Superseded by AES',
    ],
    uses: [
      'Legacy systems only',
      'Educational purposes',
      'Historical significance',
    ],
  },
  '3DES': {
    name: '3DES (Triple DES)',
    description: 'Enhanced version of DES with triple encryption',
    characteristics: [
      'Block size: 64 bits',
      'Key size: 168 bits (effective 112 bits)',
      'More secure than DES',
      'Slower than AES',
    ],
    uses: [
      'Payment card industry',
      'Legacy system upgrades',
      'Transition from DES to AES',
    ],
  },
  Blowfish: {
    name: 'Blowfish',
    description: 'Fast, secure symmetric cipher designed by Bruce Schneier',
    characteristics: [
      'Block size: 64 bits',
      'Variable key length: 32-448 bits',
      'Very fast in software',
      'No patent restrictions',
    ],
    uses: [
      'Password hashing',
      'Secure file sharing',
      'VPN implementations',
    ],
  },
  RSA: {
    name: 'RSA',
    description: 'Widely used public-key cryptosystem',
    characteristics: [
      'Based on factoring large integers',
      'Key sizes: 1024, 2048, 4096 bits',
      'Slower than symmetric encryption',
      'Most widely used asymmetric algorithm',
    ],
    uses: [
      'Digital signatures',
      'Key exchange',
      'HTTPS/SSL certificates',
      'Email encryption (PGP)',
    ],
  },
  DH: {
    name: 'Diffie-Hellman',
    description: 'Key exchange protocol for secure communication',
    characteristics: [
      'Enables secure key exchange',
      'Based on discrete logarithm problem',
      'Does not provide authentication',
      'Foundation for many protocols',
    ],
    uses: [
      'Key exchange in VPNs',
      'TLS/SSL handshake',
      'Secure messaging protocols',
    ],
  },
  ECC: {
    name: 'ECC (Elliptic Curve Cryptography)',
    description: 'Efficient public-key cryptography based on elliptic curves',
    characteristics: [
      'Smaller key sizes than RSA',
      'Very efficient computation',
      'Strong security with less overhead',
      'Mobile-friendly',
    ],
    uses: [
      'Mobile devices',
      'IoT devices',
      'Bitcoin and cryptocurrencies',
      'Modern TLS implementations',
    ],
  },
};
