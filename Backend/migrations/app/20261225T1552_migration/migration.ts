#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/c6732ce820bdbf2ea4decca7008db5ba8779f4de1f92479cc533f707b59c47ad/contract';
import endContract from '../../snapshots/c6732ce820bdbf2ea4decca7008db5ba8779f4de1f92479cc533f707b59c47ad/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Amenity',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('name', 'character varying(100)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 100 } },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Enquiry',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('message', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('propertyId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('statusUpdatedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('statusUpdatedById', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Enquiry_status_check_6c8a7f94',
            sql`"status" IN ('PENDING', 'CONTACTED', 'CLOSED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'EnquiryActivity',
        columns: [
          col('activityType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('enquiryId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('userId', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'EnquiryActivity_activityType_check_885d3043',
            sql`"activityType" IN ('ENQUIRY_SUBMITTED', 'OWNER_VIEWED', 'CONTACT_REPORTED', 'STATUS_CHANGED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Property',
        columns: [
          col('addressLine', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('area', 'numeric(12,2)', {
            codecRef: {
              codecId: 'pg/numeric-bignumber@1',
              typeParams: { precision: 12, scale: 2 },
            },
          }),
          col('areaUnit', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('availabilityStatus', 'text', {
            notNull: true,
            default: lit('AVAILABLE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('availableFrom', 'date', { codecRef: { codecId: 'pg/date-string@1' } }),
          col('balconies', 'int2', { codecRef: { codecId: 'pg/int2@1' } }),
          col('bathrooms', 'int2', { codecRef: { codecId: 'pg/int2@1' } }),
          col('bedrooms', 'int2', { codecRef: { codecId: 'pg/int2@1' } }),
          col('city', 'character varying(100)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 100 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('deletedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('locality', 'character varying(120)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 120 } },
          }),
          col('maintenanceCharges', 'numeric(14,2)', {
            codecRef: {
              codecId: 'pg/numeric-bignumber@1',
              typeParams: { precision: 14, scale: 2 },
            },
          }),
          col('ownershipType', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('pincode', 'character varying(10)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 10 } },
          }),
          col('previousSubmissionId', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('price', 'numeric(14,2)', {
            notNull: true,
            codecRef: {
              codecId: 'pg/numeric-bignumber@1',
              typeParams: { precision: 14, scale: 2 },
            },
          }),
          col('propertyAge', 'int2', { codecRef: { codecId: 'pg/int2@1' } }),
          col('propertyType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('purpose', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('rejectionReason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('rentFrequency', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('reviewedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('reviewedById', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('securityDeposit', 'numeric(14,2)', {
            codecRef: {
              codecId: 'pg/numeric-bignumber@1',
              typeParams: { precision: 14, scale: 2 },
            },
          }),
          col('state', 'character varying(100)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 100 } },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('title', 'character varying(150)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 150 } },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('Property_areaUnit_check_7d851441', sql`"areaUnit" IN ('SQ_FT', 'SQ_M')`),
          checkExpression(
            'Property_availabilityStatus_check_c99da424',
            sql`"availabilityStatus" IN ('AVAILABLE', 'RENTED', 'SOLD')`,
          ),
          checkExpression(
            'Property_ownershipType_check_0c2c7b44',
            sql`"ownershipType" IN ('FREEHOLD', 'LEASEHOLD', 'OTHER')`,
          ),
          checkExpression(
            'Property_propertyType_check_3e1a6206',
            sql`"propertyType" IN ('APARTMENT', 'VILLA', 'HOUSE', 'CONDO')`,
          ),
          checkExpression('Property_purpose_check_355a8be7', sql`"purpose" IN ('SALE', 'RENT')`),
          checkExpression(
            'Property_rentFrequency_check_8aca2064',
            sql`"rentFrequency" IN ('MONTHLY', 'WEEKLY', 'DAILY')`,
          ),
          checkExpression(
            'Property_status_check_56005a61',
            sql`"status" IN ('PENDING', 'APPROVED', 'REJECTED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'PropertyAmenity',
        columns: [
          col('amenityId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('propertyId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'PropertyImage',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('displayOrder', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('isPrimary', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('propertyId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('url', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('addressLine', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('city', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('country', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('dateOfBirth', 'date', { codecRef: { codecId: 'pg/date-string@1' } }),
          col('deletedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('gender', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('mobile', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('occupation', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('passwordHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('pincode', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('role', 'text', {
            notNull: true,
            default: lit('USER'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('state', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'User_gender_check_30490488',
            sql`"gender" IN ('MALE', 'FEMALE', 'OTHER')`,
          ),
          checkExpression('User_role_check_1954e8c0', sql`"role" IN ('USER', 'ADMIN')`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Wishlist',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('propertyId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Amenity',
        constraint: 'Amenity_name_key',
        columns: ['name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'PropertyAmenity',
        constraint: 'PropertyAmenity_propertyId_amenityId_key',
        columns: ['propertyId', 'amenityId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'PropertyImage',
        constraint: 'PropertyImage_propertyId_url_key',
        columns: ['propertyId', 'url'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_email_key',
        columns: ['email'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_mobile_key',
        columns: ['mobile'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Wishlist',
        constraint: 'Wishlist_userId_propertyId_key',
        columns: ['userId', 'propertyId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Enquiry',
        index: 'Enquiry_propertyId_createdAt_idx_3aeff3c1',
        columns: ['propertyId', 'createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Enquiry',
        index: 'Enquiry_propertyId_idx_4bcae41c',
        columns: ['propertyId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Enquiry',
        index: 'Enquiry_statusUpdatedById_idx_eff0a39b',
        columns: ['statusUpdatedById'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Enquiry',
        index: 'Enquiry_status_createdAt_idx_58610442',
        columns: ['status', 'createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Enquiry',
        index: 'Enquiry_userId_createdAt_idx_f726f04a',
        columns: ['userId', 'createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Enquiry',
        index: 'Enquiry_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EnquiryActivity',
        index: 'EnquiryActivity_enquiryId_createdAt_idx_46b42754',
        columns: ['enquiryId', 'createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EnquiryActivity',
        index: 'EnquiryActivity_enquiryId_idx_a42a357a',
        columns: ['enquiryId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EnquiryActivity',
        index: 'EnquiryActivity_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Property',
        index: 'Property_availabilityStatus_idx_15130146',
        columns: ['availabilityStatus'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Property',
        index: 'Property_previousSubmissionId_idx_c95a7367',
        columns: ['previousSubmissionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Property',
        index: 'Property_purpose_propertyType_city_price_idx_c34d3f27',
        columns: ['purpose', 'propertyType', 'city', 'price'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Property',
        index: 'Property_reviewedById_idx_e2835478',
        columns: ['reviewedById'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Property',
        index: 'Property_status_createdAt_idx_58610442',
        columns: ['status', 'createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Property',
        index: 'Property_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PropertyAmenity',
        index: 'PropertyAmenity_amenityId_idx_28149e7b',
        columns: ['amenityId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PropertyAmenity',
        index: 'PropertyAmenity_propertyId_idx_4bcae41c',
        columns: ['propertyId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PropertyImage',
        index: 'PropertyImage_propertyId_idx_4bcae41c',
        columns: ['propertyId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Wishlist',
        index: 'Wishlist_propertyId_idx_4bcae41c',
        columns: ['propertyId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Wishlist',
        index: 'Wishlist_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Enquiry',
        foreignKey: {
          name: 'Enquiry_propertyId_fkey',
          columns: ['propertyId'],
          references: { schema: 'public', table: 'Property', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Enquiry',
        foreignKey: {
          name: 'Enquiry_statusUpdatedById_fkey',
          columns: ['statusUpdatedById'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Enquiry',
        foreignKey: {
          name: 'Enquiry_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EnquiryActivity',
        foreignKey: {
          name: 'EnquiryActivity_enquiryId_fkey',
          columns: ['enquiryId'],
          references: { schema: 'public', table: 'Enquiry', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EnquiryActivity',
        foreignKey: {
          name: 'EnquiryActivity_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Property',
        foreignKey: {
          name: 'Property_previousSubmissionId_fkey',
          columns: ['previousSubmissionId'],
          references: { schema: 'public', table: 'Property', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Property',
        foreignKey: {
          name: 'Property_reviewedById_fkey',
          columns: ['reviewedById'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Property',
        foreignKey: {
          name: 'Property_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PropertyAmenity',
        foreignKey: {
          name: 'PropertyAmenity_amenityId_fkey',
          columns: ['amenityId'],
          references: { schema: 'public', table: 'Amenity', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PropertyAmenity',
        foreignKey: {
          name: 'PropertyAmenity_propertyId_fkey',
          columns: ['propertyId'],
          references: { schema: 'public', table: 'Property', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PropertyImage',
        foreignKey: {
          name: 'PropertyImage_propertyId_fkey',
          columns: ['propertyId'],
          references: { schema: 'public', table: 'Property', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Wishlist',
        foreignKey: {
          name: 'Wishlist_propertyId_fkey',
          columns: ['propertyId'],
          references: { schema: 'public', table: 'Property', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Wishlist',
        foreignKey: {
          name: 'Wishlist_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
