import { DataSource, DataSourceOptions } from 'typeorm';
import { User } from '@modules/users/entities/user.entity';
import { Role } from '@modules/users/entities/role.entity';
import { RefreshToken } from '@modules/auth/entities/refresh-token.entity';
import { FileUpload } from '@modules/uploads/entities/file-upload.entity';
import { Notification } from '@modules/notifications/entities/notification.entity';
import { InitialSchema1700000000000 } from '@app/migrations/1700000000000-InitialSchema';
import * as path from 'path';

const isProduction = process.env.NODE_ENV === 'production';

export const dataSourceOptions: DataSourceOptions = {
  type: 'better-sqlite3',
  database: process.env.DATABASE_URL || './data/my_app11.db',
  entities: [User, Role, RefreshToken, FileUpload, Notification],
  migrations: [InitialSchema1700000000000],
  synchronize: false, // Never use synchronize in production
  logging: !isProduction ? ['query', 'error'] : ['error'],
  migrationsRun: isProduction, // Run migrations automatically in production
  migrationsTableName: 'migrations',
  // Ensure the directory for the database file exists
  // TypeORM doesn't create directories, better-sqlite3 will create the file.
  // We'll handle directory creation in main.ts
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;
