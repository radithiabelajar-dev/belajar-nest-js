import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { TransactionDetail } from "./transaction-detail.entity";


@Entity({ name: 'transactions' })
export class Transaction {
    @PrimaryGeneratedColumn({ name: 'id', type: 'bigint', unsigned: true })
    id: number;

    @Column({ name: 'invoice_number', type: 'varchar', length: 50, unique: true })
    invoiceNumber: string;

    @Column({ name: 'transaction_date', type: 'datetime' })
    transactionDate: Date;

    @Column({ name: 'total_amount', type:'decimal', precision: 12, scale: 2, default: 0 })
    totalAmount: number;

    @Column({ name: 'notes', type: 'varchar', length: 255, nullable: true })
    notes: string | null;

    @CreateDateColumn({ name: 'created_at'})
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at'})
    updatedAt: Date;

    @OneToMany(() => TransactionDetail, (detail) => detail.transaction, {
        cascade: false,
    })
    details: TransactionDetail[]
}