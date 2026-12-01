import type { Booking, Package, PackageCustomization } from "@/types";

export const bookingService = {
  /** Calculate customized package cost, safety score, and eco score */
  calculateCustomization(
    pkg: Package,
    custom: PackageCustomization
  ): {
    totalPrice: number;
    safetyScore: number;
    ecoScore: number;
  } {
    let priceMultiplier = 1.0;
    let safetyDelta = 0;
    let ecoDelta = 0;

    // Hotel tier adjustments
    if (custom.hotelTier === "4-star") {
      priceMultiplier += 0.25;
      safetyDelta += 2;
    } else if (custom.hotelTier === "5-star") {
      priceMultiplier += 0.65;
      safetyDelta += 4;
      ecoDelta -= 2;
    }

    // Transport adjustments
    if (custom.transport === "Shared") {
      priceMultiplier += 0.1;
      ecoDelta += 3;
    } else if (custom.transport === "Private") {
      priceMultiplier += 0.25;
      safetyDelta += 2;
      ecoDelta -= 3;
    }

    // Activities additions
    const activityCount = custom.activities.length;
    const activityPrice = activityCount * 1200;

    const totalPrice = Math.round(pkg.price * priceMultiplier + activityPrice);
    const safetyScore = Math.min(99, Math.max(50, pkg.safetyScore + safetyDelta));
    const ecoScore = Math.min(99, Math.max(50, pkg.ecoScore + ecoDelta));

    return { totalPrice, safetyScore, ecoScore };
  },

  /** Create a new booking record */
  createBooking(
    pkg: Package,
    date: string,
    travelers: number,
    custom: PackageCustomization,
    paymentMethod: "UPI" | "Card" | "Net Banking"
  ): Booking {
    const { totalPrice } = bookingService.calculateCustomization(pkg, custom);
    const amount = totalPrice * travelers;
    const refId = `RR-PAY-${Math.floor(100000 + Math.random() * 900000)}`;

    return {
      id: `BK-${Date.now()}`,
      packageId: pkg.id,
      packageTitle: pkg.title,
      destinationId: pkg.destinationId,
      destinationName: pkg.destinationName,
      state: pkg.state,
      date,
      travelers,
      amount,
      hotelTier: custom.hotelTier,
      transport: custom.transport,
      customActivities: custom.activities,
      paymentMethod,
      paymentRef: refId,
      status: "Confirmed",
      timestamp: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };
  },
};
