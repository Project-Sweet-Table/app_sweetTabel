"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  CheckCircle2,
  Clock,
  Instagram,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      const msg = "Nama Anda wajib diisi sebelum mengirim pesan.";
      setError(msg);
      toast.error(msg);
      return;
    }

    if (trimmedMessage.length < 10) {
      const msg = "Pesan atau saran minimal terdiri dari 10 karakter.";
      setError(msg);
      toast.error(msg);
      return;
    }

    setSubmitted(true);
    toast.success("Terima kasih! Pesan Anda telah dicatat tim SweetTable.");
  };

  const handleReset = () => {
    setName("");
    setTableNumber("");
    setMessage("");
    setError(null);
    setSubmitted(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header Halaman */}
      <div className="space-y-1.5">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#2C1810]">
          Hubungi Kami
        </h1>
        <p className="text-xs sm:text-sm text-[#6B4F3B]">
          Sampaikan saran menu, masukan layanan, atau pertanyaan seputar
          SweetTable[cite: 4].
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Informasi Lokasi & Kontak */}
        <section className="lg:col-span-5 rounded-3xl bg-[#2C1A12] text-[#FAF5EE] p-6 sm:p-7 space-y-5 shadow-md">
          <div>
            <h2 className="text-lg font-bold text-white">
              Lokasi &amp; Kontak SweetTable
            </h2>
            <p className="mt-1 text-xs text-[#D7C3AE]">
              Tim kami siap membantu kebutuhan pesanan di tempat maupun
              pemesanan khusus.
            </p>
          </div>

          <div className="space-y-4 text-xs sm:text-sm border-t border-[#462B1E] pt-5">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#472B1E] text-[#F3D5A5] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-white">
                  SweetTable Flagship Store
                </p>
                <p className="text-xs text-[#D7C3AE] leading-relaxed mt-0.5">
                  Jl. Zaenal Abidin Pagar Alam No. 45, Bandar Lampung
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#472B1E] text-[#F3D5A5] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-white">WhatsApp Layanan</p>
                <p className="text-xs text-[#D7C3AE]">+62 812-3456-7890</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#472B1E] text-[#F3D5A5] flex items-center justify-center shrink-0">
                <Instagram className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-white">Instagram Resmi</p>
                <p className="text-xs text-[#D7C3AE]">@sweettable.bakery</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#472B1E] text-[#F3D5A5] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-white">Jam Operasional</p>
                <p className="text-xs text-[#D7C3AE]">
                  Setiap Hari • 07.00 – 22.00 WIB
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Form Saran & Pertanyaan Pelanggan */}
        <section className="lg:col-span-7 rounded-3xl bg-white border border-[#E7D8C7] p-6 sm:p-7 shadow-xs">
          <h2 className="text-lg font-bold text-[#2C1810]">
            Kirim Pesan atau Masukan
          </h2>
          <p className="mt-1 text-xs text-[#6B4F3B]">
            Setiap masukan membantu kami menyajikan kopi dan pastry yang lebih
            baik.
          </p>

          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#E8F6EC] text-[#1F7A3E] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-bold text-[#2C1810]">
                  Terima Kasih atas Masukan Anda!
                </p>
                <p className="text-xs text-[#6B4F3B] max-w-sm mx-auto leading-relaxed">
                  Halo <strong>{name}</strong>, pesan Anda telah dicatat oleh
                  tim SweetTable{tableNumber ? ` (Meja ${tableNumber})` : ""}.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 inline-flex items-center justify-center rounded-xl border border-[#D8C7B4] px-4 py-2 text-xs font-semibold text-[#2C1A12] hover:bg-[#F5ECE1] transition cursor-pointer"
              >
                Kirim Pesan Lain
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#3B2314]"
                  >
                    Nama Anda <span className="text-[#B83B2B]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Raka Pratama"
                    className="w-full rounded-xl border border-[#D8C7B4] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2C1810] placeholder:text-[#A8917E] focus:outline-none focus:ring-2 focus:ring-[#C87D32]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-table"
                    className="block text-xs font-semibold text-[#3B2314]"
                  >
                    Nomor Meja (Opsional)
                  </label>
                  <input
                    id="contact-table"
                    type="text"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    placeholder="Contoh: #05"
                    className="w-full rounded-xl border border-[#D8C7B4] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2C1810] placeholder:text-[#A8917E] focus:outline-none focus:ring-2 focus:ring-[#C87D32]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#3B2314]"
                >
                  Pesan / Saran <span className="text-[#B83B2B]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tulis saran menu, kritik layanan, atau pertanyaan Anda..."
                  className="w-full rounded-xl border border-[#D8C7B4] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2C1810] placeholder:text-[#A8917E] focus:outline-none focus:ring-2 focus:ring-[#C87D32]"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#FDECEA] border border-[#F3B8B0] px-3.5 py-2.5 text-xs text-[#8C261B] font-medium"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#2C1A12] px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#472B1E] transition cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#F3D5A5]" />
                <span>Kirim Pesan</span>
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}