import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from './config.service';

describe('ConfigService', () => {
  let service: ConfigService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ConfigService],
    }).compile();

    service = module.get<ConfigService>(ConfigService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getApiKeys', () => {
    it('should load API keys from environment variables', () => {
      // Arrange
      const originalEnv = process.env;
      process.env = {
        ...originalEnv,
        SKYSCANNER_API_KEY: 'test-skyscanner-key',
        AMADEUS_CLIENT_ID: 'test-amadeus-client-id',
        AMADEUS_CLIENT_SECRET: 'test-amadeus-client-secret',
        KIWI_API_KEY: 'test-kiwi-key',
      };

      // Act
      const result = service.getApiKeys();

      // Assert
      expect(result).toEqual({
        skyscanner: 'test-skyscanner-key',
        amadeus: {
          clientId: 'test-amadeus-client-id',
          clientSecret: 'test-amadeus-client-secret',
        },
        kiwi: 'test-kiwi-key',
      });

      // Cleanup
      process.env = originalEnv;
    });

    it('should return undefined for missing API keys', () => {
      // Arrange
      const originalEnv = process.env;
      process.env = { ...originalEnv };

      // Act
      const result = service.getApiKeys();

      // Assert
      expect(result).toEqual({
        skyscanner: undefined,
        amadeus: {
          clientId: undefined,
          clientSecret: undefined,
        },
        kiwi: undefined,
      });

      // Cleanup
      process.env = originalEnv;
    });
  });
});
