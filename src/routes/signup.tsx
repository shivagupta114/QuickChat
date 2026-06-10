import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Camera, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/quickchat/logo";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { motion } from "motion/react";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Create account · QuickChat" }] }),
  component: SignupPage,
});

function strength(pw: string) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}

function SignupPage() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const score = useMemo(() => strength(pw), [pw]);
  const labels = ["Too weak", "Weak", "Okay", "Strong", "Excellent"];
  const colors = ["bg-destructive", "bg-orange-500", "bg-amber-400", "bg-emerald-500", "bg-emerald-400"];

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); toast.success("Account created!"); navigate({ to: "/chat" }); }, 900);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8"><Logo className="justify-center" /></div>
        <div className="rounded-2xl glass-strong p-7 shadow-glow">
          <h1 className="font-display text-2xl font-bold">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Start chatting in under a minute.</p>

          <div className="mt-6 flex justify-center">
            <label className="group relative cursor-pointer">
              <div className="h-20 w-20 rounded-full bg-gradient-brand grid place-items-center text-2xl font-semibold text-primary-foreground ring-2 ring-white/10">
                <Camera className="h-6 w-6 opacity-80" />
              </div>
              <span className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-card border grid place-items-center">
                <Camera className="h-3.5 w-3.5" />
              </span>
              <input type="file" accept="image/*" className="hidden" />
            </label>
          </div>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="first">First name</Label>
                <Input id="first" placeholder="Ada" required className="h-11" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="last">Last name</Label>
                <Input id="last" placeholder="Lovelace" required className="h-11" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@company.com" required className="h-11" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pw">Password</Label>
              <div className="relative">
                <Input id="pw" type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••••" required className="h-11 pr-10" />
                <button type="button" onClick={() => setShow(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {pw && (
                <div className="mt-2 space-y-1">
                  <div className="grid grid-cols-4 gap-1">
                    {[0,1,2,3].map(i => (
                      <div key={i} className={cn("h-1 rounded-full bg-secondary", i < score && colors[score-1])} />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">{labels[score]}</p>
                </div>
              )}
            </div>

            <Button type="submit" disabled={loading} className="w-full h-11 bg-gradient-brand text-primary-foreground shadow-glow">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-sm text-center text-muted-foreground">
            Already have an account? <Link to="/login" className="text-primary hover:underline font-medium">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
