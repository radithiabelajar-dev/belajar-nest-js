import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule, getDbEnvConfig } from './database/database.module';
import { MasterCategoryModule } from './modules/master-category/master-category.module';
import { MasterProductsModule } from './modules/master-products/master-products.module';
import { TransactionModule } from './modules/transaction/transaction.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        ...getDbEnvConfig(configService),
        autoLoadEntities: true,
        synchronize: false,
      }),
    }),
    DatabaseModule,
    MasterCategoryModule,
    MasterProductsModule,
    TransactionModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
