import { Entity, PrimaryKey, Property } from '@mikro-orm/core';

@Entity({ tableName: 'request' })
export class Request {
  @PrimaryKey()
  id!: number;

  @Property()
  method!: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS';

  @Property()
  url!: string;

  @Property({ type: 'text', nullable: true })
  headers?: string; // JSON stringified

  @Property({ type: 'text', nullable: true })
  body?: string; // JSON stringified

  @Property({ type: 'text', nullable: true })
  response?: string; // JSON stringified

  @Property({ type: 'integer', nullable: true })
  statusCode?: number;

  @Property()
  timestamp: Date = new Date();

  @Property({ type: 'double', nullable: true })
  responseTime?: number; // in milliseconds

  @Property({ nullable: true })
  name?: string; // Custom name for the request
}
