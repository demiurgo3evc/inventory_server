import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'daily' })
export class Daily {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar' })
  date!: string;

  @Column({ type: 'int' })
  qtyMade!: number;

  @Column({ type: 'int' })
  qtySold!: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  unitPrice!: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  ingredientCost!: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  dailyFee!: number;

  @Column({ type: 'int' })
  wereLeft!: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  sold!: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  netIncome!: number;
}