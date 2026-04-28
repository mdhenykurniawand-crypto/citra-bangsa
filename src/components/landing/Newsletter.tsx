import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto grid items-center justify-center gap-8 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight text-primary">
            Hubungi Kami
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Punya pertanyaan atau butuh informasi lebih lanjut? Jangan ragu untuk menghubungi kami.
          </p>
        </div>
        <div className="mx-auto w-full max-w-2xl">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="text"
              placeholder="Nama Anda"
              className="max-w-lg"
              aria-label="Nama"
            />
            <Input
              type="email"
              placeholder="Email Anda"
              className="max-w-lg"
              aria-label="Email"
            />
            <Textarea
              placeholder="Pesan Anda"
              className="md:col-span-2"
              aria-label="Pesan"
              rows={5}
            />
            <div className="md:col-span-2 flex justify-center">
              <Button type="submit" size="lg">
                <Send className="mr-2 h-4 w-4" /> Kirim Pesan
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
