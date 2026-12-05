import { Global, Inject, Module, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import knex, { Knex } from 'knex';

export const KNEX_CONNECTION = 'KNEX_CONNECTION';

/** Reads MySQL connection settings from environment variables via ConfigService. */
export function getDbEnvConfig(configService: ConfigService) {
  return {
    host: configService.get<string>('DB_HOST', '127.0.0.1'),
    port: Number(configService.get<string>('DB_PORT', '3306')),
    username: configService.get<string>('DB_USERNAME', 'root'),
    password: configService.get<string>('DB_PASSWORD', ''),
    database: configService.get<string>('DB_NAME', 'db_latihan_nest'),
  };
}

@Global()
@Module({
  providers: [
    {
      provide: KNEX_CONNECTION,
      inject: [ConfigService],
      useFactory: (configService: ConfigService): Knex => {
        const db = getDbEnvConfig(configService);
        return knex({
          client: 'mysql2',
          connection: {
            host: db.host,
            port: db.port,
            user: db.username,
            password: db.password,
            database: db.database,
          },
          pool: { min: 2, max: 10 },
        });
      },
    },
  ],
  exports: [KNEX_CONNECTION],
})
export class DatabaseModule implements OnModuleDestroy {
  constructor(
    @Inject(KNEX_CONNECTION)
    private readonly knexClient: Knex,
  ) {}

  async onModuleDestroy(): Promise<void> {
    await this.knexClient.destroy();
  }
}
