import * as migration_20261020_081029_initial from './20261020_081029_initial';
import * as migration_20261020_163916_showcase_contacts from './20261020_163916_showcase_contacts';
import * as migration_20261020_164000_seed_showcase from './20261020_164000_seed_showcase';
import * as migration_20261021_071953_editable_package_details from './20261021_071953_editable_package_details';
import * as migration_20261021_072000_regional_catalog from './20261021_072000_regional_catalog';
import * as migration_20261021_174014_registration_addresses from './20261021_174014_registration_addresses';
import * as migration_20261022_000000_bootstrap_admin from './20261022_000000_bootstrap_admin';
import * as migration_20261026_175832_editable_site_content from './20261026_175832_editable_site_content';
import * as migration_20261028_160000_photo_catalog from './20261028_160000_photo_catalog';
import * as migration_20261028_234000_remove_storage_packages from './20261028_234000_remove_storage_packages';
import * as migration_20261130_155214_viettel_home_schema from './20261130_155214_viettel_home_schema';
import * as migration_20261130_160000_viettel_home_catalog from './20261130_160000_viettel_home_catalog';
import * as migration_20261201_064656_optional_contact_name from './20261201_064656_optional_contact_name';
import * as migration_20261201_140000_two_region_copy from './20261201_140000_two_region_copy';

export const migrations = [
  {
    up: migration_20261020_081029_initial.up,
    down: migration_20261020_081029_initial.down,
    name: '20261020_081029_initial',
  },
  {
    up: migration_20261020_163916_showcase_contacts.up,
    down: migration_20261020_163916_showcase_contacts.down,
    name: '20261020_163916_showcase_contacts',
  },
  {
    up: migration_20261020_164000_seed_showcase.up,
    down: migration_20261020_164000_seed_showcase.down,
    name: '20261020_164000_seed_showcase',
  },
  {
    up: migration_20261021_071953_editable_package_details.up,
    down: migration_20261021_071953_editable_package_details.down,
    name: '20261021_071953_editable_package_details',
  },
  {
    up: migration_20261021_072000_regional_catalog.up,
    down: migration_20261021_072000_regional_catalog.down,
    name: '20261021_072000_regional_catalog',
  },
  {
    up: migration_20261021_174014_registration_addresses.up,
    down: migration_20261021_174014_registration_addresses.down,
    name: '20261021_174014_registration_addresses',
  },
  {
    up: migration_20261022_000000_bootstrap_admin.up,
    down: migration_20261022_000000_bootstrap_admin.down,
    name: '20261022_000000_bootstrap_admin',
  },
  {
    up: migration_20261026_175832_editable_site_content.up,
    down: migration_20261026_175832_editable_site_content.down,
    name: '20261026_175832_editable_site_content',
  },
  {
    up: migration_20261028_160000_photo_catalog.up,
    down: migration_20261028_160000_photo_catalog.down,
    name: '20261028_160000_photo_catalog',
  },
  {
    up: migration_20261028_234000_remove_storage_packages.up,
    down: migration_20261028_234000_remove_storage_packages.down,
    name: '20261028_234000_remove_storage_packages',
  },
  {
    up: migration_20261130_155214_viettel_home_schema.up,
    down: migration_20261130_155214_viettel_home_schema.down,
    name: '20261130_155214_viettel_home_schema',
  },
  {
    up: migration_20261130_160000_viettel_home_catalog.up,
    down: migration_20261130_160000_viettel_home_catalog.down,
    name: '20261130_160000_viettel_home_catalog',
  },
  {
    up: migration_20261201_064656_optional_contact_name.up,
    down: migration_20261201_064656_optional_contact_name.down,
    name: '20261201_064656_optional_contact_name',
  },
  {
    up: migration_20261201_140000_two_region_copy.up,
    down: migration_20261201_140000_two_region_copy.down,
    name: '20261201_140000_two_region_copy'
  },
];
