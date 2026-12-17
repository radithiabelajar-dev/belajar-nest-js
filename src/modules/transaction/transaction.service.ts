import { Injectable, NotFoundException } from "@nestjs/common";
import { TransactionRepository } from "./repositories/transaction.repository";
import { CreateTransactionDto } from "./dto/create-transaction.dto";
import { MstProducts } from "../master-products/entities/mst-products.entity";
import { In } from "typeorm";




@Injectable()
export class TransactionService {
    constructor(private readonly transactionRepository: TransactionRepository) {}

    async create(dto: CreateTransactionDto){
        return this.transactionRepository.runInTransaction(async (manager) => {
            const uniqueProductsIds = [
                ...new Set(dto.details.map((item) => item.productId)),
            ];

            const existingProducts = await manager.find(MstProducts, {
                where: {id: In(uniqueProductsIds) },
            });

            if (existingProducts.length !== uniqueProductsIds.length) {
                const foundIds = new Set(existingProducts.map((p) => p.id));
                const missingIds = uniqueProductsIds.filter((id) => !foundIds.has(id));
                throw new NotFoundException (
                    `Produk tidak ditemukan untuk id: ${missingIds.join(',')}`,
                );
            }

            let totalAmount = 0;

            const detailPayLoad = dto.details.map((items) => {
                const subTotal = Number((items.qty * items.unitPrice).toFixed(2));
                totalAmount = Number((totalAmount + subTotal).toFixed(2));

                return {
                    productId: items.productId,
                    qty: items.qty,
                    unitPrice: items.unitPrice,
                    subTotal,
                };
            });

            const header = this.transactionRepository.createHeader(manager, {
                invoiceNumber: dto.invoiceNumber,
                transactionDate: dto.transactionDate
                ? new Date(dto.transactionDate)
                : new Date(),
                totalAmount,
                notes: dto.notes ?? null,
            });

            const saveHeader = await this.transactionRepository.saveHeader(
                manager,
                header,
            );

            const details = this.transactionRepository.CreateDetails(
                manager,
                detailPayLoad.map((d) => ({
                    ...d,
                    transactionId: saveHeader.id,
                })),
            );

            const saveDetails = await this.transactionRepository.saveDetails(
                manager,
                details,
            );

            return {
                ...saveHeader,
                details: saveDetails,
            };
        });
    }
}