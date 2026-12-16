import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Transaction } from "./transaction.entity";
import { MstProducts } from "../../master-products/entities/mst-products.entity";


@Entity({ name: 'transaction_details' })
export class TransactionDetail {
    @PrimaryGeneratedColumn({ name: 'id', type: 'int', unsigned: true })
    id: number;

    @Column({ name: 'transaction_id', type: 'bigint'})
    transactionId: number;

    @Column({ name: 'product_id', type: 'int'})
    productId: number;

    @Column({ name: 'qty', type: 'int'})
    qty: number;

    @Column({ name: 'unit_price', type: 'decimal'})
    unitPrice: number;

    @Column({ name: 'subtotal', type: 'decimal'})
    subTotal: number;

    @CreateDateColumn({ name: 'created_at'})
    createdAt: Date;

    @ManyToOne(() => Transaction, (transaction) => transaction.details, {
        onDelete: 'CASCADE'
    })
    @JoinColumn({ name: 'transaction_id' })
    transaction: Transaction;

    @ManyToOne(() => MstProducts, {
        onDelete: 'RESTRICT'
    })
    @JoinColumn({ name: 'product_id' })
    product: MstProducts;
}