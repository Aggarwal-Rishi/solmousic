// Environment variables with type safety
interface EnvVars {
  PINATA_API_KEY: string;
  PINATA_API_SECRET: string;
  PINATA_JWT: string;
  NEXT_PUBLIC_PINATA_API_KEY: string;
  NEXT_PUBLIC_PINATA_API_SECRET: string;
  NEXT_PUBLIC_PINATA_JWT: string;
  NEXT_PUBLIC_SOLANA_NETWORK: string;
  NEXT_PUBLIC_PINATA_GATEWAY_URL: string;
  validateEnv: () => void;
  isClient: boolean;
  [key: string]: any; // Index signature to allow string indexing
}

const env = {
  isClient: typeof window !== 'undefined',
  PINATA_API_KEY: process.env.PINATA_API_KEY || '',
  PINATA_API_SECRET: process.env.PINATA_API_SECRET || '',
  PINATA_JWT: process.env.PINATA_JWT || '',
  NEXT_PUBLIC_PINATA_API_KEY: process.env.NEXT_PUBLIC_PINATA_API_KEY || '',
  NEXT_PUBLIC_PINATA_API_SECRET: process.env.NEXT_PUBLIC_PINATA_API_SECRET || '',
  NEXT_PUBLIC_PINATA_JWT: process.env.NEXT_PUBLIC_PINATA_JWT || '',
  NEXT_PUBLIC_PINATA_GATEWAY_URL: process.env.NEXT_PUBLIC_PINATA_GATEWAY_URL || '',
  ZERION_API_KEY: process.env.ZERION_API_KEY || '',
};

// Only validate in development to avoid console warnings in production
if (process.env.NODE_ENV !== 'production') {
  env.validateEnv();
}

export default env; 