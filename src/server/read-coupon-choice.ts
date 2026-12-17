import { reconcileCouponBookings, type RentalAccess } from '@/integrations/fleetedge/local-rental-adapter';
import { rentalAccess } from '@/server/rental-access';
import { hasDemoIdentity } from './demo-identity';
import { demoDeploymentEnabled } from './demo-mode';
import { withDemoState } from './demo-state';

/** Public rates need no customer data. Read identity and holdings in the same snapshot. */
export async function readCouponChoice<T>(resolve: (access: RentalAccess | null) => T): Promise<T> {
  if (demoDeploymentEnabled() && process.env.DATABASE_URL && !await hasDemoIdentity()) return resolve(null);
  try {
    return await withDemoState(async () => {
      const access = await rentalAccess();
      if (access) reconcileCouponBookings(access);
      return resolve(access);
    }, { readOnly: true });
  } catch {
    // Degrade to public rates if customer storage is temporarily unavailable.
    return resolve(null);
  }
}
