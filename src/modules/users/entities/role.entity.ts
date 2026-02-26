import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { User } from '@modules/users/entities/user.entity';
import { RoleEnum } from '@common/enums/role.enum';

@Entity('roles')
export class Role {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Changed type from 'enum' to 'varchar' for better SQLite compatibility.
  // The 'enum' property is kept for TypeORM's internal validation/metadata.
  @Column({ type: 'varchar', enum: RoleEnum, unique: true })
  name: RoleEnum;

  @ManyToMany(() => User, (user: User) => user.roles)
  users: User[];
}
