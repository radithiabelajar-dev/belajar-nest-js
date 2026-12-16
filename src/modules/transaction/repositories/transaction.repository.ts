import { Injectable } from "@nestjs/common";
import { DataSource, EntityManager } from "typeorm";
import { Transaction } from "../entities/transaction.entity";
import { TransactionDetail } from "../entities/transaction-detail.entity";


@Injectable()
export class TransactionRepository {
    constructor(private readonly dataSource: DataSource) {}
    
    async runInTransaction<T>(
        work: (manager: EntityManager) => Promise<T>,):Promise<T> {
            return this.dataSource.transaction(async (manager) => work(manager));
        }

        createHeader(
            manager: EntityManager,
            data: Partial<Transaction>,
        ): Transaction {
            return manager.create(Transaction, data)
        }

        saveHeader(
            manager: EntityManager,
            header: Transaction,
        ): Promise<Transaction>{
            return manager.save(Transaction, header);
        }

        CreateDetails(
            manager: EntityManager,
            items: Partial<TransactionDetail>[],
        ): TransactionDetail[]{
            return items.map((item) => manager.create(TransactionDetail, item));
        }

        saveDetails(
            manager: EntityManager,
            details: TransactionDetail[],
        ): Promise<TransactionDetail[]>{
            return manager.save(TransactionDetail, details);
        }
}