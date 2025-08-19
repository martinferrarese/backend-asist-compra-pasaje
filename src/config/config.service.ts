import { Injectable } from '@nestjs/common';

export interface AmadeusConfig {
  clientId: string | undefined;
  clientSecret: string | undefined;
}

export interface ApiKeysConfig {
  skyscanner: string | undefined;
  amadeus: AmadeusConfig;
  kiwi: string | undefined;
}

@Injectable()
export class ConfigService {
  getApiKeys(): ApiKeysConfig {
    return {
      skyscanner: process.env.SKYSCANNER_API_KEY,
      amadeus: {
        clientId: process.env.AMADEUS_CLIENT_ID,
        clientSecret: process.env.AMADEUS_CLIENT_SECRET,
      },
      kiwi: process.env.KIWI_API_KEY,
    };
  }
}
