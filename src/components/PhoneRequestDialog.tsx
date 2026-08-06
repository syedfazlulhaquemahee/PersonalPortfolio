import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Lock, X } from "lucide-react";
import { toast } from "sonner";
import { submitPhoneRequest } from "@/lib/phone-request.functions";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface PhoneRequestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  variant?: "light" | "dark";
}

export function PhoneRequestDialog({ open, onOpenChange, variant = "light" }: PhoneRequestDialogProps) {
  const submit = useServerFn(submitPhoneRequest);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const isDark = variant === "dark";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setLoading(true);
    try {
      await submit({ data: { name: name.trim(), email: email.trim(), reason: reason.trim() || undefined } });
      toast.success("Request sent! I'll get back to you soon.");
      setName("");
      setEmail("");
      setReason("");
      onOpenChange(false);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`sm:max-w-md ${
          isDark ? "border-white/10 bg-[#0a0a0f] text-white" : ""
        }`}
      >
        <DialogHeader>
          <DialogTitle className={isDark ? "text-white" : ""}>Request Phone Number</DialogTitle>
          <DialogDescription className={isDark ? "text-white/60" : ""}>
            Fill in your details and I'll share my number with you.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-1.5">
            <Label htmlFor="pr-name" className={isDark ? "text-white/80" : ""}>
              Name
            </Label>
            <Input
              id="pr-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              className={
                isDark
                  ? "border-white/10 bg-white/[0.03] text-white placeholder:text-white/30 focus-visible:ring-[#a78bfa]"
                  : ""
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="pr-email" className={isDark ? "text-white/80" : ""}>
              Email
            </Label>
            <Input
              id="pr-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className={
                isDark
                  ? "border-white/10 bg-white/[0.03] text-white placeholder:text-white/30 focus-visible:ring-[#a78bfa]"
                  : ""
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="pr-reason" className={isDark ? "text-white/80" : ""}>
              Reason (optional)
            </Label>
            <Textarea
              id="pr-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Why would you like to get in touch?"
              rows={3}
              className={
                isDark
                  ? "border-white/10 bg-white/[0.03] text-white placeholder:text-white/30 focus-visible:ring-[#a78bfa]"
                  : ""
              }
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              disabled={loading}
              className={isDark ? "text-white/70 hover:bg-white/10 hover:text-white" : ""}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading || !name.trim() || !email.trim()}
              className={
                isDark
                  ? "bg-[#a78bfa] text-black hover:bg-[#a78bfa]/90"
                  : ""
              }
            >
              {loading ? "Sending..." : "Send Request"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function LockedPhoneButton({
  variant = "light",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const isDark = variant === "dark";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group flex items-center gap-3 cursor-pointer ${className}`}
      >
        <Lock className={`size-4 ${isDark ? "text-[#a78bfa]" : "text-primary"}`} />
        <span className={isDark ? "text-white/50" : "text-foreground"}>
          Request Phone Number
        </span>
        <span
          className={`ml-auto text-xs px-2 py-0.5 rounded-full border ${
            isDark
              ? "border-white/10 text-white/40 group-hover:border-[#a78bfa]/40 group-hover:text-[#a78bfa]"
              : "border-hairline text-muted-foreground group-hover:border-primary/40 group-hover:text-primary"
          } transition-colors`}
        >
          Unlock
        </span>
      </button>
      <PhoneRequestDialog open={open} onOpenChange={setOpen} variant={variant} />
    </>
  );
}
