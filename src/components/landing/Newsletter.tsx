import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";

const Newsletter = () => {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight text-primary">
            Berlangganan Buletin Kesehatan Kami
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Dapatkan tips kesehatan, berita, dan pembaruan terbaru dari HealthReach langsung ke kotak masuk Anda.
          </p>
        </div>
        <div className="mx-auto w-full max-w-sm space-y-2">
          <form className="flex space-x-2">
            <Input
              type="email"
              placeholder="Masukkan email Anda"
              className="max-w-lg flex-1"
              aria-label="Email"
            />
            <Button type="submit">
              <Mail className="mr-2 h-4 w-4" /> Berlangganan
            </Button>
          </form>
          <p className="text-xs text-muted-foreground">
            Kami menghargai privasi Anda. Berhenti berlangganan kapan saja.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
