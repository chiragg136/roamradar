import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Calendar,
  CheckCircle2,
  Compass,
  Download,
  MapPin,
  Package as PkgIcon,
  Receipt,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRoam } from "@/hooks/useRoam";
import { ReceiptModal } from "@/components/payments/ReceiptModal";
import type { Booking } from "@/types";
import { toast } from "sonner";

export const Route = createFileRoute("/trips")({
  head: () => ({
    meta: [
      { title: "My Trips & Bookings | RoamRadar" },
      { name: "description", content: "Manage your upcoming, completed, and saved coastal trip itineraries." },
    ],
  }),
  component: MyTripsPage,
});

function MyTripsPage() {
  const { bookings, itinerary } = useRoam();
  const [tab, setTab] = useState<"upcoming" | "completed" | "cancelled">("upcoming");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  const filteredBookings = bookings.filter((b) => {
    if (tab === "upcoming") return b.status === "Confirmed";
    if (tab === "completed") return b.status === "Completed";
    return b.status === "Cancelled";
  });

  const handleOpenReceipt = (booking: Booking) => {
    setSelectedBooking(booking);
    setIsReceiptOpen(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3 py-0.5 text-xs font-mono font-semibold text-cyan-300 border border-cyan-500/20">
            <PkgIcon className="size-3.5" /> Coastal Bookings & Itinerary Hub
          </div>
          <h1 className="text-3xl font-extrabold text-foreground mt-1">My Coastal Trips</h1>
          <p className="text-xs text-muted-foreground">
            Track confirmed reservations, download PDF booking vouchers, and inspect day-by-day itineraries.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm" className="font-bold rounded-xl text-xs border-cyan-500/30 text-cyan-300">
            <Link to="/payments"><Receipt className="size-3.5 mr-1" /> Payments & Receipts</Link>
          </Button>

          <Button asChild variant="ocean" size="sm" className="font-bold rounded-xl text-xs shrink-0">
            <Link to="/packages">Book New Package</Link>
          </Button>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex rounded-2xl bg-surface-2 p-1 border border-cyan-500/20 text-xs max-w-md">
        <button
          onClick={() => setTab("upcoming")}
          className={`flex-1 rounded-xl py-2.5 font-bold transition-all ${
            tab === "upcoming" ? "bg-cyan-500 text-slate-950 shadow" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Upcoming ({bookings.filter((b) => b.status === "Confirmed").length})
        </button>
        <button
          onClick={() => setTab("completed")}
          className={`flex-1 rounded-xl py-2.5 font-bold transition-all ${
            tab === "completed" ? "bg-cyan-500 text-slate-950 shadow" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Completed ({bookings.filter((b) => b.status === "Completed").length})
        </button>
        <button
          onClick={() => setTab("cancelled")}
          className={`flex-1 rounded-xl py-2.5 font-bold transition-all ${
            tab === "cancelled" ? "bg-cyan-500 text-slate-950 shadow" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Cancelled ({bookings.filter((b) => b.status === "Cancelled").length})
        </button>
      </div>

      {/* Trips List */}
      {filteredBookings.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2">
          {filteredBookings.map((b) => (
            <div key={b.id} className="glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <div>
                  <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">Booking ID: {b.id}</span>
                  <h3 className="text-base font-bold text-foreground">{b.packageTitle}</h3>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  {b.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-surface-2 p-2.5">
                  <span className="text-muted-foreground block text-[10px]">Destination</span>
                  <strong className="text-foreground">{b.destinationName}, {b.state}</strong>
                </div>
                <div className="rounded-xl bg-surface-2 p-2.5">
                  <span className="text-muted-foreground block text-[10px]">Travel Date</span>
                  <strong className="text-cyan-300">{b.date}</strong>
                </div>
                <div className="rounded-xl bg-surface-2 p-2.5">
                  <span className="text-muted-foreground block text-[10px]">Travelers & Hotel</span>
                  <strong className="text-foreground">{b.travelers} Person(s) • {b.hotelTier}</strong>
                </div>
                <div className="rounded-xl bg-surface-2 p-2.5">
                  <span className="text-muted-foreground block text-[10px]">Total Paid</span>
                  <strong className="text-emerald-400">₹{b.amount.toLocaleString("en-IN")} ({b.paymentMethod})</strong>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOpenReceipt(b)}
                  className="flex-1 text-xs border-cyan-500/30 text-cyan-300 font-bold rounded-xl"
                >
                  <Download className="size-3.5 mr-1" /> Download Receipt
                </Button>
                <Button asChild variant="ocean" size="sm" className="flex-1 text-xs font-bold rounded-xl">
                  <Link to="/destinations/$id" params={{ id: b.destinationId }}>
                    Inspect Destination →
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-strong rounded-3xl border border-white/10 p-12 text-center space-y-4">
          <h3 className="text-lg font-bold text-foreground">No Trips Found under {tab.toUpperCase()}</h3>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            Choose from all-inclusive coastal packages or build a custom itinerary with the AI Planner.
          </p>
          <Button asChild variant="ocean" size="sm" className="font-bold rounded-xl text-xs">
            <Link to="/packages">Explore Beach Packages</Link>
          </Button>
        </div>
      )}

      {/* Printable Receipt Modal */}
      <ReceiptModal
        booking={selectedBooking}
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
      />
    </div>
  );
}
