import { createContext, useContext, useState, type ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { ShieldCheck, Loader2, Sparkles, Lock } from "lucide-react";

interface ContactModalContextType {
  isOpen: boolean;
  openContactModal: (defaultObjective?: string) => void;
  closeContactModal: () => void;
}

const ContactModalContext = createContext<ContactModalContextType>({
  isOpen: false,
  openContactModal: () => {},
  closeContactModal: () => {},
});

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [objective, setObjective] = useState("Cloud Infrastructure Defense");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const openContactModal = (defaultObjective?: string) => {
    if (defaultObjective) setObjective(defaultObjective);
    setIsOpen(true);
  };

  const closeContactModal = () => setIsOpen(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error("Required fields missing", {
        description: "Please enter your name and work email.",
      });
      return;
    }

    if (!formData.email.includes("@") || !formData.email.includes(".")) {
      toast.error("Invalid email address", {
        description: "Please enter a valid business email address.",
      });
      return;
    }

    setIsSubmitting(true);
    // Simulate API request latency
    await new Promise((resolve) => setTimeout(resolve, 900));

    setIsSubmitting(false);
    setIsOpen(false);
    setFormData({ name: "", email: "", company: "", message: "" });

    toast.success("Security Review Requested!", {
      description: "A Quadrinomax senior cybersecurity architect will reach out within 15 minutes.",
      duration: 6000,
    });
  };

  return (
    <ContactModalContext.Provider value={{ isOpen, openContactModal, closeContactModal }}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-lg border border-[#dcd8d3] bg-white sm:rounded-lg shadow-xl text-[#002147]">
          <DialogHeader>
            <p className="eyebrow text-xs">Quadrinomax Advisory</p>
            <DialogTitle className="font-display text-xl sm:text-2xl font-normal text-[#002147] tracking-tight">
              Schedule Security Architecture Review
            </DialogTitle>
            <DialogDescription className="text-xs text-[#5c6f84] leading-relaxed">
              Connect with a Quadrinomax principal security engineer for a live architecture audit & custom threat surface review.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-wider text-[#5c6f84]">Full Name *</Label>
                <Input
                  id="contact-name"
                  placeholder="e.g. Elena Rostova"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-[#f3f1ee] border-[#dcd8d3] text-sm text-[#002147]"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-wider text-[#5c6f84]">Work Email *</Label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="elena@enterprise.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-[#f3f1ee] border-[#dcd8d3] text-sm text-[#002147]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-company" className="text-xs font-semibold uppercase tracking-wider text-[#5c6f84]">Company Name</Label>
              <Input
                id="contact-company"
                placeholder="Acme Corp, Inc."
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="bg-[#f3f1ee] border-[#dcd8d3] text-sm text-[#002147]"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold uppercase tracking-wider text-[#5c6f84]">Primary Security Objective</Label>
              <Select value={objective} onValueChange={setObjective}>
                <SelectTrigger className="bg-[#f3f1ee] border-[#dcd8d3] text-sm text-[#002147]">
                  <SelectValue placeholder="Select primary objective" />
                </SelectTrigger>
                <SelectContent className="bg-white border-[#dcd8d3]">
                  <SelectItem value="Cloud Infrastructure Defense">Cloud Infrastructure Defense (AWS/GCP/Azure)</SelectItem>
                  <SelectItem value="24/7 Managed SOC & Incident Response">24/7 Managed SOC & Incident Response</SelectItem>
                  <SelectItem value="Endpoint & Zero Trust EDR">Endpoint & Zero Trust Identity Protection</SelectItem>
                  <SelectItem value="Compliance & Penetration Testing">SOC 2 / ISO 27001 / HIPAA Readiness</SelectItem>
                  <SelectItem value="Custom Enterprise SLA">Custom Enterprise / Sovereign Cloud SLA</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-wider text-[#5c6f84]">Scope or Message (Optional)</Label>
              <Textarea
                id="contact-message"
                placeholder="Describe your current cloud footprint, compliance deadlines, or active pain points..."
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="bg-[#f3f1ee] border-[#dcd8d3] text-sm text-[#002147] resize-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-1.5 text-[11px] text-[#5c6f84]">
                <Lock className="h-3 w-3 text-[#002147]" />
                <span>NDA & SOC 2 Type II protected</span>
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="gap-2 rounded-full bg-[#002147] text-white hover:bg-[#122f53] text-xs font-semibold uppercase tracking-wider px-6 py-2.5"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Request Demo</span>
                  </>
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </ContactModalContext.Provider>
  );
}

export function useContactModal() {
  return useContext(ContactModalContext);
}
