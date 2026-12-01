import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  BadgeCheck,
  Calendar,
  CheckCircle2,
  CreditCard,
  DollarSign,
  Download,
  Hotel,
  Leaf,
  Lock,
  MapPin,
  Package as PkgIcon,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BEACH_PACKAGES } from "@/data/packagesData";
import { bookingService } from "@/services/bookingService";
import { useRoam } from "@/hooks/useRoam";
import { ReceiptModal } from "@/components/payments/ReceiptModal";
import type { Booking, PackageCustomization } from "@/types";
import { toast } from "sonner";

export const Route = createFileRoute("/booking/$packageId")({
  head: ({ params }) => {
    const pkg = BEACH_PACKAGES.find((p) => p.id === params.packageId);
    return {
      meta: [
        { title: pkg ? `Book ${pkg.title} | RoamRadar` : "Booking | RoamRadar" },
        { name: "description", content: "Complete secure demo booking for coastal beach packages." },
      ],
    };
  },
  component: BookingPage,
});

function BookingPage() {
  const { packageId } = Route.useParams();
  const navigate = useNavigate();
  const { addBooking } = useRoam();
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  const pkg = BEACH_PACKAGES.find((p) => p.id === packageId) ?? BEACH_PACKAGES[0];

  // Booking step form state
  const [date, setDate] = useState("2026-09-20");
  const [travelers, setTravelers] = useState(2);
  const [hotelTier, setHotelTier] = useState<"3-star" | "4-star" | "5-star">("4-star");
  const [transport, setTransport] = useState<"Public" | "Shared" | "Private">("Shared");
  const [paymentMethod, setPaymentMethod] = useState<"UPI" | "Card" | "Net Banking">("UPI");

  // Booking Confirmation State
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  const customization: PackageCustomization = {
    hotelTier,
    transport,
    activities: ["Dolphin Cruise", "Local Food Tasting"],
  };

  const { totalPrice, safetyScore, ecoScore } = bookingService.calculateCustomization(pkg, customization);
  const grandTotal = totalPrice * travelers;

  const handlePayAndConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const newBooking = bookingService.createBooking(pkg, date, travelers, customization, paymentMethod);
    addBooking(newBooking);
    setConfirmedBooking(newBooking);
    toast.success("BOOKING CONFIRMED! 🎉 Receipt generated.");
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8">
      {!confirmedBooking ? (
        <>
          {/* Header */}
          <div className="text-center space-y-2">
            <span className="inline-block rounded-full bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-300 border border-cyan-500/20">
              Demo Payment Checkout (No Real Money Charged)
            </span>
            <h1 className="text-3xl font-extrabold text-foreground">
              Complete Your Beach Booking
            </h1>
            <p className="text-xs text-muted-foreground">
              {pkg.title} • {pkg.duration}
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Column (7 cols): Booking Form */}
            <form onSubmit={handlePayAndConfirm} className="lg:col-span-7 glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-6 text-xs">
              <h2 className="text-base font-bold text-foreground flex items-center gap-2 border-b border-border/60 pb-3">
                <Calendar className="size-4 text-cyan-400" /> 1. Select Date & Traveler Count
              </h2>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-foreground">Travel Date</label>
                  <Input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="rounded-xl bg-surface-2 text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-foreground">Number of Travelers</label>
                  <select
                    value={travelers}
                    onChange={(e) => setTravelers(Number(e.target.value))}
                    className="w-full rounded-xl bg-surface-2 border border-white/10 p-2.5 text-xs text-foreground font-bold"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                      <option key={num} value={num}>
                        {num} Traveler{num > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <h2 className="text-base font-bold text-foreground flex items-center gap-2 border-b border-border/60 pb-3 pt-2">
                <CreditCard className="size-4 text-emerald-400" /> 2. Demo Payment Method
              </h2>

              <div className="grid grid-cols-3 gap-2">
                {(["UPI", "Card", "Net Banking"] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`rounded-2xl p-3 text-center border font-bold transition-all ${
                      paymentMethod === method
                        ? "bg-cyan-500 text-slate-950 border-cyan-400 shadow"
                        : "bg-surface-2 border-white/5 text-muted-foreground"
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl bg-cyan-950/30 p-3.5 border border-cyan-500/20 text-[11px] text-cyan-200 flex items-center gap-2">
                <Lock className="size-4 text-cyan-400 shrink-0" />
                <span>
                  Demo Sandbox Mode: Real-time payment gateway simulation. Clicking Pay will instantly confirm your reservation.
                </span>
              </div>

              <Button type="submit" variant="ocean" size="lg" className="w-full font-extrabold rounded-2xl text-xs">
                Pay ₹{grandTotal.toLocaleString("en-IN")} & Confirm Booking →
              </Button>
            </form>

            {/* Right Column (5 cols): Package Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-4">
                <img src={pkg.image} alt={pkg.title} className="h-36 w-full rounded-2xl object-cover" />
                <div>
                  <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">{pkg.state}</span>
                  <h3 className="text-base font-bold text-foreground">{pkg.title}</h3>
                </div>

                <div className="space-y-1.5 text-xs text-muted-foreground border-t border-border/40 pt-3">
                  <div className="flex justify-between">
                    <span>Base Person Rate:</span>
                    <strong className="text-foreground">₹{totalPrice.toLocaleString("en-IN")}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Travelers:</span>
                    <strong className="text-foreground">{travelers} Person(s)</strong>
                  </div>
                  <div className="flex justify-between border-t border-border/40 pt-2 text-sm">
                    <span className="font-bold text-foreground">Total Payable:</span>
                    <strong className="text-cyan-300 font-extrabold">
                      ₹{grandTotal.toLocaleString("en-IN")}
                    </strong>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-center text-xs pt-2">
                  <div className="rounded-xl bg-surface-2 p-2 border border-white/5">
                    <span className="text-muted-foreground block text-[10px]">Safety Score</span>
                    <strong className="text-emerald-400 font-bold">{safetyScore}/100</strong>
                  </div>
                  <div className="rounded-xl bg-surface-2 p-2 border border-white/5">
                    <span className="text-muted-foreground block text-[10px]">Eco Score</span>
                    <strong className="text-teal-400 font-bold">{ecoScore}/100</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* BOOKING CONFIRMED SCREEN 🎉 */
        <div className="glass-strong rounded-3xl border border-emerald-500/40 p-8 text-center space-y-6 bg-gradient-to-b from-slate-950 via-slate-900 to-emerald-950/20 shadow-2xl max-w-2xl mx-auto">
          <div className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-xl">
            <CheckCircle2 className="size-10 animate-bounce" />
          </div>

          <div className="space-y-2">
            <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              BOOKING CONFIRMED 🎉
            </span>
            <h1 className="text-3xl font-extrabold text-foreground">
              Your Coastal Trip is Reserved!
            </h1>
            <p className="text-xs text-muted-foreground">
              Confirmation receipt sent to your registered email.
            </p>
          </div>

          {/* Booking Receipt Summary Card */}
          <div className="rounded-2xl bg-surface-2/80 p-5 border border-white/10 text-xs text-left space-y-3">
            <div className="flex justify-between items-center border-b border-border/60 pb-2">
              <span className="text-muted-foreground font-mono text-[10px]">BOOKING REF NUMBER</span>
              <strong className="text-cyan-300 font-mono font-bold text-sm">{confirmedBooking.id}</strong>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-muted-foreground block text-[10px]">Package</span>
                <strong className="text-foreground">{confirmedBooking.packageTitle}</strong>
              </div>
              <div>
                <span className="text-muted-foreground block text-[10px]">Destination</span>
                <strong className="text-foreground">{confirmedBooking.destinationName}, {confirmedBooking.state}</strong>
              </div>
              <div>
                <span className="text-muted-foreground block text-[10px]">Travel Date</span>
                <strong className="text-foreground">{confirmedBooking.date}</strong>
              </div>
              <div>
                <span className="text-muted-foreground block text-[10px]">Travelers & Hotel</span>
                <strong className="text-foreground">{confirmedBooking.travelers} Person(s) • {confirmedBooking.hotelTier}</strong>
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-border/60 pt-2 text-sm">
              <span className="font-bold text-foreground">Total Amount Paid:</span>
              <strong className="text-emerald-400 font-extrabold">
                ₹{confirmedBooking.amount.toLocaleString("en-IN")} ({confirmedBooking.paymentMethod})
              </strong>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setIsReceiptOpen(true)}
              className="flex-1 font-bold rounded-2xl text-xs border-cyan-500/30 text-cyan-300"
            >
              <Download className="size-4 mr-1.5" /> Download Booking Receipt
            </Button>

            <Button
              variant="ocean"
              size="lg"
              onClick={() => navigate({ to: "/trips" })}
              className="flex-1 font-bold rounded-2xl text-xs"
            >
              View My Trips →
            </Button>
          </div>

          <ReceiptModal
            booking={confirmedBooking}
            isOpen={isReceiptOpen}
            onClose={() => setIsReceiptOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
