import { useState } from "react";
import {
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Printer,
  ShieldCheck,
  X,
  CreditCard,
  Building2,
  Receipt as ReceiptIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Booking } from "@/types";
import { useRoam } from "@/hooks/useRoam";
import { toast } from "sonner";

interface ReceiptModalProps {
  booking: Booking | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ReceiptModal({ booking, isOpen, onClose }: ReceiptModalProps) {
  const { user } = useRoam();
  const [copying, setCopying] = useState(false);

  if (!isOpen || !booking) return null;

  // Calculation details for GST Invoice breakdown
  const totalAmount = booking.amount;
  const baseAmount = Math.round(totalAmount / 1.18);
  const gstTotal = totalAmount - baseAmount;
  const cgst = Math.round(gstTotal / 2);
  const sgst = gstTotal - cgst;
  const ecoCess = 150; // Included Eco-Tourism cess
  const invoiceNumber = `INV-RR-2026-${booking.id.replace(/[^0-9]/g, "") || "8291"}`;
  const issueDate = booking.timestamp || new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const paymentRef = booking.paymentRef || `RR-PAY-${Math.floor(100000 + Math.random() * 900000)}`;

  const customerName = user?.name || "Aarav Sharma";
  const customerEmail = user?.email || "aarav.explorer@roamradar.io";

  const handleCopyRef = () => {
    navigator.clipboard.writeText(paymentRef);
    setCopying(true);
    toast.success("Payment reference copied to clipboard!");
    setTimeout(() => setCopying(false), 2000);
  };

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      toast.error("Please allow popups to download or print the receipt!");
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Receipt_${booking.id}_RoamRadar.pdf</title>
        <style>
          @page { size: A4; margin: 20mm; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            color: #111827;
            background: #ffffff;
            margin: 0;
            padding: 24px;
            font-size: 13px;
            line-height: 1.5;
          }
          .invoice-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            border-bottom: 2px solid #0891b2;
            padding-bottom: 16px;
            margin-bottom: 24px;
          }
          .brand-title {
            font-size: 22px;
            font-weight: 800;
            color: #0e7490;
            letter-spacing: -0.5px;
          }
          .brand-sub {
            font-size: 11px;
            color: #6b7280;
            margin-top: 2px;
          }
          .inv-title {
            text-align: right;
          }
          .inv-title h2 {
            margin: 0;
            font-size: 20px;
            color: #111827;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          .inv-badge {
            display: inline-block;
            background: #dcfce7;
            color: #15803d;
            font-size: 10px;
            font-weight: 700;
            padding: 3px 8px;
            border-radius: 9999px;
            margin-top: 4px;
          }
          .meta-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 24px;
            background: #f9fafb;
            padding: 16px;
            border-radius: 8px;
            border: 1px solid #e5e7eb;
          }
          .meta-block strong {
            display: block;
            font-size: 11px;
            color: #6b7280;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 4px;
          }
          .meta-block p {
            margin: 0;
            font-weight: 600;
            color: #1f2937;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 24px;
          }
          th {
            background: #f3f4f6;
            color: #374151;
            font-weight: 700;
            text-align: left;
            padding: 10px 12px;
            font-size: 11px;
            text-transform: uppercase;
            border-bottom: 1px solid #d1d5db;
          }
          td {
            padding: 12px;
            border-bottom: 1px solid #e5e7eb;
            color: #1f2937;
          }
          .text-right { text-align: right; }
          .total-box {
            margin-left: auto;
            width: 280px;
            border-top: 2px solid #0891b2;
            padding-top: 12px;
          }
          .total-row {
            display: flex;
            justify-content: space-between;
            padding: 4px 0;
            font-size: 12px;
          }
          .total-row.grand {
            font-size: 16px;
            font-weight: 800;
            color: #0e7490;
            border-top: 1px solid #e5e7eb;
            padding-top: 8px;
            margin-top: 4px;
          }
          .footer-note {
            margin-top: 40px;
            padding-top: 16px;
            border-top: 1px solid #e5e7eb;
            font-size: 10px;
            color: #9ca3af;
            text-align: center;
          }
          .qr-placeholder {
            display: inline-block;
            border: 2px solid #0891b2;
            padding: 6px 12px;
            font-size: 10px;
            font-family: monospace;
            font-weight: bold;
            color: #0e7490;
            border-radius: 4px;
            margin-top: 8px;
          }
        </style>
      </head>
      <body>
        <div class="invoice-header">
          <div>
            <div class="brand-title">RoamRadar™</div>
            <div class="brand-sub">Coastal Intelligence & Tourism Platform</div>
            <div class="brand-sub">GSTIN: 27AAACR1234F1Z8 • Reg: GOA-CT-90812</div>
          </div>
          <div class="inv-title">
            <h2>TAX INVOICE</h2>
            <div class="inv-badge">PAID & VERIFIED</div>
          </div>
        </div>

        <div class="meta-grid">
          <div class="meta-block">
            <strong>Billed To:</strong>
            <p>${customerName}</p>
            <p style="font-weight: normal; color: #4b5563;">${customerEmail}</p>
            <p style="font-weight: normal; color: #4b5563;">India</p>
          </div>
          <div class="meta-block">
            <strong>Invoice Details:</strong>
            <p>Invoice No: <span>${invoiceNumber}</span></p>
            <p>Booking ID: <span>${booking.id}</span></p>
            <p>Date: <span>${issueDate}</span></p>
            <p>Txn Ref: <span>${paymentRef}</span></p>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th>Travel Date</th>
              <th>Travelers</th>
              <th class="text-right">Rate</th>
              <th class="text-right">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>${booking.packageTitle}</strong><br/>
                <span style="font-size:11px; color:#6b7280;">Destination: ${booking.destinationName}, ${booking.state} • Tier: ${booking.hotelTier} • Transport: ${booking.transport}</span>
              </td>
              <td>${booking.date}</td>
              <td>${booking.travelers} Person(s)</td>
              <td class="text-right">₹${Math.round(baseAmount / booking.travelers).toLocaleString("en-IN")}</td>
              <td class="text-right">₹${baseAmount.toLocaleString("en-IN")}</td>
            </tr>
            <tr>
              <td>
                <strong>Eco-Tourism & Safety Cess</strong><br/>
                <span style="font-size:11px; color:#6b7280;">Marine conservation & coastal safety patrol fund</span>
              </td>
              <td>—</td>
              <td>—</td>
              <td class="text-right">Included</td>
              <td class="text-right">₹${ecoCess}</td>
            </tr>
          </tbody>
        </table>

        <div class="total-box">
          <div class="total-row">
            <span>Taxable Value:</span>
            <span>₹${(baseAmount - ecoCess).toLocaleString("en-IN")}</span>
          </div>
          <div class="total-row">
            <span>CGST (9%):</span>
            <span>₹${cgst.toLocaleString("en-IN")}</span>
          </div>
          <div class="total-row">
            <span>SGST (9%):</span>
            <span>₹${sgst.toLocaleString("en-IN")}</span>
          </div>
          <div class="total-row grand">
            <span>Total Paid (${booking.paymentMethod}):</span>
            <span>₹${totalAmount.toLocaleString("en-IN")}</span>
          </div>
        </div>

        <div style="margin-top: 30px;">
          <div class="qr-placeholder">ROAMRADAR-VERIFIED-RECEIPT-${booking.id}</div>
        </div>

        <div class="footer-note">
          This is a computer-generated tax invoice issued by RoamRadar Coastal Services.<br/>
          No signature is required. For inquiries, contact support@roamradar.io.
        </div>

        <script>
          window.onload = function() {
            window.print();
          };
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  const handleDownloadText = () => {
    const textData = `
====================================================
           ROAMRADAR TAX INVOICE & RECEIPT
====================================================
Invoice Number : ${invoiceNumber}
Booking Ref ID : ${booking.id}
Date Issued    : ${issueDate}
Payment Status : PAID (${booking.status})
Payment Method : ${booking.paymentMethod}
Payment Ref    : ${paymentRef}

BILLED TO:
Name           : ${customerName}
Email          : ${customerEmail}

BOOKING DETAILS:
Package        : ${booking.packageTitle}
Destination    : ${booking.destinationName}, ${booking.state}
Travel Date    : ${booking.date}
Travelers      : ${booking.travelers} Person(s)
Hotel Tier     : ${booking.hotelTier}
Transport      : ${booking.transport}

FINANCIAL BREAKDOWN:
Base Package Amount : ₹${baseAmount.toLocaleString("en-IN")}
CGST (9%)           : ₹${cgst.toLocaleString("en-IN")}
SGST (9%)           : ₹${sgst.toLocaleString("en-IN")}
----------------------------------------------------
TOTAL AMOUNT PAID   : ₹${totalAmount.toLocaleString("en-IN")}
====================================================
GSTIN: 27AAACR1234F1Z8
RoamRadar Coastal Intelligence & Tourism Solutions
Support: support@roamradar.io
====================================================
`;

    const blob = new Blob([textData], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Receipt_${booking.id}_RoamRadar.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success("Receipt text file downloaded!");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-strong border border-cyan-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        
        {/* Header & Close */}
        <div className="flex items-start justify-between border-b border-border/60 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-0.5 text-xs font-mono font-bold text-emerald-400 border border-emerald-500/20">
              <CheckCircle2 className="size-3.5 text-emerald-400" /> OFFICIAL TAX INVOICE & RECEIPT
            </div>
            <h2 className="text-xl font-extrabold text-foreground">
              Invoice #{invoiceNumber}
            </h2>
            <p className="text-xs text-muted-foreground font-mono">
              Booking Ref: {booking.id} • Issued: {issueDate}
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-full p-2 text-muted-foreground hover:bg-surface-2 hover:text-foreground transition-colors"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Printable Tax Invoice Card View */}
        <div className="rounded-2xl bg-surface-2/90 border border-cyan-500/20 p-5 space-y-5 text-xs">
          
          {/* Company & Billing Info */}
          <div className="grid grid-cols-2 gap-4 border-b border-border/60 pb-4">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase text-cyan-400 block mb-1">
                ISSUED BY
              </span>
              <strong className="text-foreground block text-sm">RoamRadar™ India</strong>
              <span className="text-muted-foreground block text-[11px]">
                Coastal Intelligence & Travel Solutions
              </span>
              <span className="text-muted-foreground block text-[10px] font-mono">
                GSTIN: 27AAACR1234F1Z8
              </span>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-mono font-bold uppercase text-cyan-400 block mb-1">
                BILLED TO
              </span>
              <strong className="text-foreground block text-sm">{customerName}</strong>
              <span className="text-muted-foreground block text-[11px]">{customerEmail}</span>
              <span className="text-emerald-400 font-mono text-[10px] block mt-0.5">
                Status: PAID ({booking.paymentMethod})
              </span>
            </div>
          </div>

          {/* Booking Summary Item */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase text-muted-foreground block">
              RESERVATION DETAILS
            </span>
            <div className="rounded-xl bg-slate-950/60 p-3.5 border border-white/5 space-y-1.5">
              <div className="flex justify-between font-bold text-foreground text-sm">
                <span>{booking.packageTitle}</span>
                <span className="text-emerald-400">₹{baseAmount.toLocaleString("en-IN")}</span>
              </div>
              <div className="text-muted-foreground text-[11px] grid grid-cols-2 gap-2 pt-1">
                <div>Destination: <strong className="text-foreground">{booking.destinationName}, {booking.state}</strong></div>
                <div>Travel Date: <strong className="text-cyan-300">{booking.date}</strong></div>
                <div>Travelers: <strong className="text-foreground">{booking.travelers} Person(s)</strong></div>
                <div>Hotel & Transport: <strong className="text-foreground">{booking.hotelTier} • {booking.transport}</strong></div>
              </div>
            </div>
          </div>

          {/* Detailed Tax Breakdown */}
          <div className="space-y-2 border-t border-border/40 pt-3">
            <span className="text-[10px] font-mono font-bold uppercase text-muted-foreground block">
              TAX & CESS BREAKDOWN
            </span>
            <div className="space-y-1.5 text-muted-foreground">
              <div className="flex justify-between">
                <span>Base Package Amount</span>
                <span className="text-foreground">₹{baseAmount.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span>Central GST (CGST 9%)</span>
                <span className="text-foreground">₹{cgst.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span>State GST (SGST 9%)</span>
                <span className="text-foreground">₹{sgst.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span>Eco-Tourism & Coastal Safety Cess</span>
                <span className="text-teal-400">₹{ecoCess} (Included)</span>
              </div>
              <div className="flex justify-between font-bold text-foreground text-sm border-t border-border/60 pt-2">
                <span>Grand Total Paid</span>
                <strong className="text-emerald-400 font-extrabold text-base">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </strong>
              </div>
            </div>
          </div>

          {/* Payment Reference & Security Verification */}
          <div className="rounded-xl bg-cyan-950/30 p-3 border border-cyan-500/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CreditCard className="size-4 text-cyan-400 shrink-0" />
              <div>
                <span className="text-[10px] text-muted-foreground block font-mono">PAYMENT REFERENCE ID</span>
                <strong className="text-cyan-300 font-mono font-bold text-xs">{paymentRef}</strong>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopyRef}
              className="text-[10px] font-bold text-cyan-300 hover:text-white"
            >
              <Copy className="size-3 mr-1" /> {copying ? "Copied!" : "Copy Ref"}
            </Button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <Button
            variant="ocean"
            size="lg"
            onClick={handlePrint}
            className="w-full sm:flex-1 font-bold rounded-2xl text-xs gap-2"
          >
            <Printer className="size-4" /> Download / Print PDF Receipt
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={handleDownloadText}
            className="w-full sm:flex-1 font-bold rounded-2xl text-xs border-cyan-500/30 text-cyan-300 gap-2"
          >
            <Download className="size-4" /> Download Text Receipt
          </Button>
        </div>

      </div>
    </div>
  );
}
