import { createContext, useContext, useState, type ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { ShieldCheck, Lock } from "lucide-react";

interface ContactModalContextType {
  isOpen: boolean;
  openContactModal: (defaultObjective?: string) => void;
  closeContactModal: () => void;
}

const objectiveOptions = [
  "Technology and security consultation",
  "Discuss your technical requirements",
  "Cybersecurity and digital forensics",
  "Research and development",
  "Training and professional development",
  "Career opportunities",
  "Partnership opportunities",
  "Insights and research",
  "Start a project",
  "Cloud Security Assessment",
  "Endpoint Security Assessment",
  "Network Security Assessment",
  "Application Security Assessment",
  "Managed Security Assessment",
  "Security Operations Assessment",
  "Starter Plan Request",
  "Growth Plan Request",
  "Enterprise Plan Request",
] as const;

const ContactModalContext = createContext<ContactModalContextType>({
  isOpen: false,
  openContactModal: () => {},
  closeContactModal: () => {},
});

function resolveSelectObjective(defaultObjective?: string) {
  if (!defaultObjective) return "Technology and security consultation";
  if (objectiveOptions.includes(defaultObjective as (typeof objectiveOptions)[number])) {
    return defaultObjective;
  }
  if (/Assessment$/i.test(defaultObjective)) {
    return "Cybersecurity and digital forensics";
  }
  if (/Plan Request$/i.test(defaultObjective)) {
    return "Training and professional development";
  }
  return "Technology and security consultation";
}

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [objective, setObjective] = useState("Technology and security consultation");
  const [mailSubjectObjective, setMailSubjectObjective] = useState(
    "Technology and security consultation",
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const openContactModal = (defaultObjective?: string) => {
    if (defaultObjective) {
      setMailSubjectObjective(defaultObjective);
      setObjective(resolveSelectObjective(defaultObjective));
    }
    setIsOpen(true);
  };

  const closeContactModal = () => setIsOpen(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error("Required fields missing", {
        description: "Please enter your name and email address.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error("Invalid email address", {
        description: "Please enter a valid email address.",
      });
      return;
    }

    const selectedObjective = mailSubjectObjective.trim() || objective;
    const body = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Organization: ${formData.company.trim() || "Not provided"}`,
      `Area of interest: ${selectedObjective}`,
      "",
      formData.message.trim(),
    ].join("\n");
    window.location.href = `mailto:security@quadrinomax.com?subject=${encodeURIComponent(`QuadrinoMAX enquiry: ${selectedObjective}`)}&body=${encodeURIComponent(body)}`;
    setIsOpen(false);
    setFormData({ name: "", email: "", company: "", message: "" });
    setObjective("Technology and security consultation");
    setMailSubjectObjective("Technology and security consultation");
    toast.info("Continue in your email app", {
      description: "Your enquiry has been prepared in a message addressed to QuadrinoMAX.",
    });
  };

  return (
    <ContactModalContext.Provider value={{ isOpen, openContactModal, closeContactModal }}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-h-[calc(100vh-2rem)] max-w-lg overflow-y-auto border border-[#dcd8d3] bg-white text-[#002147] shadow-xl sm:rounded-lg">
          <DialogHeader>
            <p className="eyebrow text-xs">QuadrinoMAX</p>
            <DialogTitle className="font-display text-xl sm:text-2xl font-normal text-[#002147] tracking-tight">
              Start a conversation
            </DialogTitle>
            <DialogDescription className="text-xs text-[#5c6f84] leading-relaxed">
              Tell us about your technology, research, training, or security requirements.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label
                  htmlFor="contact-name"
                  className="text-xs font-semibold uppercase tracking-wider text-[#5c6f84]"
                >
                  Full Name *
                </Label>
                <Input
                  id="contact-name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-[#f3f1ee] border-[#dcd8d3] text-sm text-[#002147]"
                />
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="contact-email"
                  className="text-xs font-semibold uppercase tracking-wider text-[#5c6f84]"
                >
                  Work Email *
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-[#f3f1ee] border-[#dcd8d3] text-sm text-[#002147]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="contact-company"
                className="text-xs font-semibold uppercase tracking-wider text-[#5c6f84]"
              >
                Company Name
              </Label>
              <Input
                id="contact-company"
                placeholder="Organization name"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="bg-[#f3f1ee] border-[#dcd8d3] text-sm text-[#002147]"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold uppercase tracking-wider text-[#5c6f84]">
                Area of interest
              </Label>
              <Select value={objective} onValueChange={setObjective}>
                <SelectTrigger className="bg-[#f3f1ee] border-[#dcd8d3] text-sm text-[#002147]">
                  <SelectValue placeholder="Select primary objective" />
                </SelectTrigger>
                <SelectContent className="bg-white border-[#dcd8d3]">
                  <SelectItem value="Technology and security consultation">
                    Technology and security consultation
                  </SelectItem>
                  <SelectItem value="Discuss your technical requirements">
                    Discuss your technical requirements
                  </SelectItem>
                  <SelectItem value="Cybersecurity and digital forensics">
                    Cybersecurity and digital forensics
                  </SelectItem>
                  <SelectItem value="Research and development">Research and development</SelectItem>
                  <SelectItem value="Training and professional development">
                    Training and professional development
                  </SelectItem>
                  <SelectItem value="Career opportunities">Career opportunities</SelectItem>
                  <SelectItem value="Partnership opportunities">
                    Partnership opportunities
                  </SelectItem>
                  <SelectItem value="Insights and research">Insights and research</SelectItem>
                  <SelectItem value="Start a project">Start a project</SelectItem>
                  <SelectItem value="Cloud Security Assessment">Cloud Security Assessment</SelectItem>
                  <SelectItem value="Endpoint Security Assessment">
                    Endpoint Security Assessment
                  </SelectItem>
                  <SelectItem value="Network Security Assessment">
                    Network Security Assessment
                  </SelectItem>
                  <SelectItem value="Application Security Assessment">
                    Application Security Assessment
                  </SelectItem>
                  <SelectItem value="Managed Security Assessment">
                    Managed Security Assessment
                  </SelectItem>
                  <SelectItem value="Security Operations Assessment">
                    Security Operations Assessment
                  </SelectItem>
                  <SelectItem value="Starter Plan Request">Starter Plan Request</SelectItem>
                  <SelectItem value="Growth Plan Request">Growth Plan Request</SelectItem>
                  <SelectItem value="Enterprise Plan Request">Enterprise Plan Request</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="contact-message"
                className="text-xs font-semibold uppercase tracking-wider text-[#5c6f84]"
              >
                Scope or Message (Optional)
              </Label>
              <Textarea
                id="contact-message"
                placeholder="How can QuadrinoMAX help?"
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="bg-[#f3f1ee] border-[#dcd8d3] text-sm text-[#002147] resize-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-1.5 text-[11px] text-[#5c6f84]">
                <Lock className="h-3 w-3 text-[#002147]" />
                <span>Your email app will open to send this enquiry</span>
              </div>
              <Button
                type="submit"
                className="gap-2 rounded-full bg-[#002147] text-white hover:bg-[#122f53] text-xs font-semibold uppercase tracking-wider px-6 py-2.5"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Prepare enquiry</span>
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
