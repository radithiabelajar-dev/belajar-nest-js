import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Transaction } from "./entities/transaction.entity";
import { TransactionDetail } from "./entities/transaction-detail.entity";
import { TransactionController } from "./transaction.controller";
import { TransactionRepository } from "./repositories/transaction.repository";
import { TransactionService } from "./transaction.service";

@Module({
    imports: [TypeOrmModule.forFeature([Transaction, TransactionDetail])],
    controllers: [TransactionController],
    providers: [TransactionRepository, TransactionService],
    exports: [TransactionService,TransactionRepository],
})
export class TransactionModule{}