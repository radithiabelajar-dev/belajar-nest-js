import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { MstCategory } from "../../master-category/entities/mst-category.entity";


@Entity({ name: 'products' })
export class MstProducts {
    @PrimaryGeneratedColumn({ name: 'id' })
    id: number;

    @Column({ name: 'category_id', type: 'int' })
    categoryId: number;

    @ManyToOne(() => MstCategory)
    @JoinColumn({ name: 'category_id' })
    category?: MstCategory;

    @Column({ name: 'sku', type: 'varchar', length: 50})
    sku: string;

    @Column({name: 'name', type: 'varchar', length: 150})
    name: string;

    @Column({name: 'price', type: 'decimal'})
    price: number;

    @Column({name: 'stock', type: 'int'})
    stock: number;

    @Column({name: 'is_active', type: 'tinyint'})
    isActive: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}