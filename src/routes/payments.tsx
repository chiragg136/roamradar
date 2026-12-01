import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CreditCard,
  Download,
  FileText,
  Filter,
  Package as PkgIcon,
  Receipt as ReceiptIcon,
  Search,
  ShieldCheck,
  Sparkles,
  Wallet,
  CheckCircle2,
  Building2,
  Calendar,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRoam } from "@/hooks/useRoam";
import { ReceiptModal } from "@/components/payments/ReceiptModal";
import type { Booking } from "@/types";
import { toast } from "sonner";

export const Route = createFileRoute("/payments")({
  head: () => ({
    meta: [
      { title: "Payment History & Tax Receipts | RoamRadar" },
      { name: "description", content: "Access your payment transactions, GST tax invoices, and download official travel receipts." },
    ],
  }),
  component: PaymentsPage,
});

function PaymentsPage() {
  const { bookings, user } = useRoam();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"All" | "Confirmed" | "Completed">("All");

  const totalSpent = bookings.reduce((acc, b) => acc + b.amount, 0);

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.packageTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.destinationName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || b.status === statusFilter;
    return matchesSearch && matchesStatus;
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
            <ReceiptIcon className="size-3.5" /> Payments & GST Tax Invoices
          </div>
          <h1 className="text-3xl font-extrabold text-foreground mt-1">
            Payment History & Receipts
          </h1>
          <p className="text-xs text-muted-foreground">
            View completed transactions, inspect itemized GST invoices, and download official PDF receipts.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.success("Exported payment summary statement for tax filing!")}
            className="text-xs font-bold rounded-xl border-cyan-500/30 text-cyan-300 gap-1.5"
          >
            <Download className="size-3.5" /> Export All Statements
          </Button>

          <Button asChild variant="ocean" size="sm" className="font-bold rounded-xl text-xs">
            <Link to="/packages">Book Package</Link>
          </Button>
        </div>
      </div>

      {/* Financial Overview Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-strong rounded-3xl p-5 border border-cyan-500/20 space-y-1 bg-gradient-to-br from-slate-950 to-cyan-950/20">
          <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
            <span>Total Payments Made</span>
            <Wallet className="size-4 text-cyan-400" />
          </div>
          <strong className="text-2xl font-extrabold text-foreground block">
            ₹{totalSpent.toLocaleString("en-IN")}
          </strong>
          <span className="text-[10px] text-cyan-400 font-mono">
            across {bookings.length} transaction(s)
          </span>
        </div>

        <div className="glass-strong rounded-3xl p-5 border border-emerald-500/20 space-y-1 bg-gradient-to-br from-slate-950 to-emerald-950/20">
          <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
            <span>Official Invoices</span>
            <FileText className="size-4 text-emerald-400" />
          </div>
          <strong className="text-2xl font-extrabold text-emerald-400 block">
            {bookings.length} Verified GST
          </strong>
          <span className="text-[10px] text-emerald-400/80 font-mono">
            100% Tax Compliant
          </span>
        </div>

        <div className="glass-strong rounded-3xl p-5 border border-amber-500/20 space-y-1 bg-gradient-to-br from-slate-950 to-amber-950/20">
          <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
            <span>RoamPoints Earned</span>
            <Sparkles className="size-4 text-amber-400" />
          </div>
          <strong className="text-2xl font-extrabold text-amber-400 block">
            +{bookings.length * 250} 💎
          </strong>
          <span className="text-[10px] text-amber-400/80 font-mono">
            Cashback value ~ ₹{(bookings.length * 250 * 0.5).toLocaleString("en-IN")}
          </span>
        </div>

        <div className="glass-strong rounded-3xl p-5 border border-teal-500/20 space-y-1 bg-gradient-to-br from-slate-950 to-teal-950/20">
          <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
            <span>Default Payment Mode</span>
            <CreditCard className="size-4 text-teal-400" />
          </div>
          <strong className="text-lg font-extrabold text-foreground block">
            UPI / Net Banking
          </strong>
          <span className="text-[10px] text-teal-400 font-mono">
            Instant Instant Instant Refunds Enabled
          </span>
        </div>
      </div>

      {/* Controls & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by ID, package, or beach..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 rounded-2xl bg-surface-2 border-white/10 text-xs"
          />
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-surface-2 p-1 border border-white/10 text-xs w-full sm:w-auto">
          {(["All", "Confirmed", "Completed"] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-4 py-2 rounded-xl font-bold transition-all ${
                statusFilter === st
                  ? "bg-cyan-500 text-slate-950 shadow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions & Invoices Table / Card List */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-foreground flex items-center gap-2">
          <ReceiptIcon className="size-4 text-cyan-400" /> All Payment Transactions ({filteredBookings.length})
        </h2>

        {filteredBookings.length > 0 ? (
          <div className="grid gap-4">
            {filteredBookings.map((b) => {
              const basePrice = Math.round(b.amount / 1.18);
              const gst = b.amount - basePrice;

              return (
                <div
                  key={b.id}
                  className="glass-strong rounded-3xl border border-cyan-500/20 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:border-cyan-500/40"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/20">
                        {b.id}
                      </span>
                      <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 font-bold">
                        {b.status} • {b.paymentMethod}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-foreground">{b.packageTitle}</h3>
                    
                    <p className="text-xs text-muted-foreground flex flex-wrap items-center gap-3">
                      <span>Destination: <strong className="text-foreground">{b.destinationName}, {b.state}</strong></span>
                      <span>•</span>
                      <span>Travel Date: <strong className="text-cyan-300">{b.date}</strong></span>
                      <span>•</span>
                      <span>Billed to: <strong className="text-foreground">{user?.name ?? "Aarav Sharma"}</strong></span>
                    </p>
                  </div>

                  <div className="flex flex-col md:items-end gap-2 shrink-0 border-t md:border-t-0 border-border/40 pt-3 md:pt-0">
                    <div className="text-right">
                      <span className="text-[10px] text-muted-foreground block font-mono">TOTAL PAID (INCL GST 18%)</span>
                      <strong className="text-xl font-extrabold text-emerald-400">
                        ₹{b.amount.toLocaleString("en-IN")}
                      </strong>
                      <span className="text-[10px] text-muted-foreground block">
                        Base ₹{basePrice.toLocaleString("en-IN")} + GST ₹{gst.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto">
                      <Button
                        variant="ocean"
                        size="sm"
                        onClick={() => handleOpenReceipt(b)}
                        className="font-bold text-xs rounded-xl flex-1 md:flex-initial gap-1.5"
                      >
                        <Download className="size-3.5" /> View & Download Receipt
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="glass-strong rounded-3xl border border-white/10 p-12 text-center space-y-4">
            <ReceiptIcon className="size-12 mx-auto text-muted-foreground/40" />
            <h3 className="text-lg font-bold text-foreground">No Transactions Found</h3>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              You haven't completed any paid package bookings matching the selected criteria.
            </p>
            <Button asChild variant="ocean" size="sm" className="font-bold rounded-xl text-xs">
              <Link to="/packages">Explore Beach Packages</Link>
            </Button>
          </div>
        )}
      </div>

      {/* Modal for PDF / Printable Receipt */}
      <ReceiptModal
        booking={selectedBooking}
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
      />
    </div>
  );
}
