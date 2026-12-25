#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/3d0caff5be39f7ee3454bb58d9b7f79e5d495b3d2f8af93530047d0833a03868/contract';
import endContract from '../../snapshots/3d0caff5be39f7ee3454bb58d9b7f79e5d495b3d2f8af93530047d0833a03868/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/c6732ce820bdbf2ea4decca7008db5ba8779f4de1f92479cc533f707b59c47ad/contract';
import startContract from '../../snapshots/c6732ce820bdbf2ea4decca7008db5ba8779f4de1f92479cc533f707b59c47ad/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addCheckConstraint({
        schema: 'public',
        table: 'Property',
        constraint: 'Property_age_nonnegative_66c582ba',
        expression: sql`"propertyAge" >= 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Property',
        constraint: 'Property_area_positive_17c8b08b',
        expression: sql`area IS NULL OR area > 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Property',
        constraint: 'Property_area_unit_pair_2ad66b62',
        expression: sql`("area" IS NULL AND "areaUnit" IS NULL) OR ("area" IS NOT NULL AND "areaUnit" IS NOT NULL)`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Property',
        constraint: 'Property_balconies_nonnegative_0424b12d',
        expression: sql`balconies >= 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Property',
        constraint: 'Property_bathrooms_nonnegative_6c5af6d6',
        expression: sql`bathrooms >= 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Property',
        constraint: 'Property_bedrooms_nonnegative_7c171927',
        expression: sql`bedrooms >= 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Property',
        constraint: 'Property_deposit_nonnegative_f232114e',
        expression: sql`"securityDeposit" >= 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Property',
        constraint: 'Property_maintenance_nonnegative_17cb6a8a',
        expression: sql`"maintenanceCharges" >= 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Property',
        constraint: 'Property_price_positive_82d504f3',
        expression: sql`price > 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Property',
        constraint: 'Property_rent_frequency_rule_b8bbe042',
        expression: sql`("purpose" = 'RENT' AND "rentFrequency" IS NOT NULL) OR ("purpose" = 'SALE' AND "rentFrequency" IS NULL)`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'PropertyImage',
        constraint: 'PropertyImage_display_order_nonnegative_6a406840',
        expression: sql`"displayOrder" >= 0`,
      }),
      this.createIndex({
        schema: 'public',
        table: 'PropertyImage',
        index: 'PropertyImage_one_primary_per_property_5b39e9e6',
        columns: ['propertyId'],
        extras: { where: sql`"isPrimary" = true`, unique: true },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
