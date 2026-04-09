import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Daily } from '../../daily/entities/daily.entity';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  username!: string;

  @Column({ type: 'varchar', length: 120, unique: true })
  email!: string;

  @Column({ type: 'varchar', length: 120 })
  businessName!: string;

  @Column({ type: 'varchar', length: 255 })
  password!: string;

  @OneToMany(() => Daily, (daily) => daily.user)
  dailies!: Daily[];
}