'use client';

import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('Saran & Masukan Menu');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !message.trim()) {
      setError('Mohon isi Nama Lengkap dan Pesan Masukan Anda terlebih dahulu.');
      return;
    }

    setSubmittedName(name.trim());
    setName('');
    setContact('');
    setTopic('Saran & Masukan Menu');
    setMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="space-y-2 max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#2C1810]">
          Hubungi SweetTable
        </h1>
        <p className="text-sm text-[#6B4F3B]">
          Kunjungi kafe 3 lantai kami, hubungi tim kami via WhatsApp/Instagram, atau kirimkan saran dan masukan langsung untuk meningkatkan pengalaman Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Info Alamat & Kanal Resmi */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl bg-[#2C1A12] text-[#FAF5EE] p-6 space-y-5 shadow-md">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#472B1E] text-[#F3D5A5] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-semibold text-sm text-white">Alamat Kafe</h2>
                <p className="text-xs sm:text-sm text-[#E5D5C5] mt-1 leading-relaxed">
                  Jl. Kemang Raya No. 28B (Ruko 3 Lantai), Bangka, Mampang Prapatan, Jakarta Selatan 12730
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#472B1E] text-[#F3D5A5] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-semibold text-sm text-white">
                  Jam Layanan
                </h2>
                <p className="text-xs sm:text-sm text-[#E5D5C5] mt-1">
                  Senin – Jumat: 07.00 – 22.00 WIB
                  <br />
                  Sabtu – Minggu: 07.00 – 23.00 WIB
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-[#462B1E] flex flex-col sm:flex-row gap-3">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] text-[#112A18] px-4 py-2.5 text-xs font-bold hover:opacity-90 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Kami</span>
              </a>
              <a
                href="https://instagram.com/sweettable.cafe"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#472B1E] border border-[#653F2D] text-white px-4 py-2.5 text-xs font-semibold hover:bg-[#5A3720] transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 text-[#F3D5A5]"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>@sweettable.cafe</span>
              </a>
            </div>
          </div>
        </div>

        {/* Form Masukan Pelanggan Interaktif */}
        <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E5D3BF] p-6 sm:p-8 shadow-sm">
          <h2 className="text-lg font-bold text-[#2C1810]">
            Form Masukan Pelanggan
          </h2>
          <p className="text-xs text-[#6B4F3B] mt-1 mb-5">
            Punya kritik, saran menu baru, atau ingin memesan hampers / reservasi area lantai 2 &amp; 3? Tulis pesan Anda di bawah ini.
          </p>

          {submittedName && (
            <div
              role="status"
              className="mb-5 rounded-2xl bg-[#E8F6EC] border border-[#B4E0C2] p-4 flex items-start gap-3 text-[#1B5E32]"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <strong>Terima kasih, {submittedName}!</strong> Masukan Anda telah berhasil dikirim dan tercatat untuk tim SweetTable.
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl bg-[#FDECEA] border border-[#F3B8B0] px-4 py-3 text-xs text-[#8C261B] font-medium"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="feedback-name"
                  className="block text-xs font-semibold text-[#3B2314] mb-1.5"
                >
                  Nama Lengkap <span className="text-[#B83B2B]">*</span>
                </label>
                <input
                  id="feedback-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Anda"
                  className="w-full rounded-xl border border-[#D8C7B4] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C87D32]"
                />
              </div>

              <div>
                <label
                  htmlFor="feedback-contact"
                  className="block text-xs font-semibold text-[#3B2314] mb-1.5"
                >
                  Email / No. WhatsApp (Opsional)
                </label>
                <input
                  id="feedback-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="email@contoh.com / 0812..."
                  className="w-full rounded-xl border border-[#D8C7B4] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C87D32]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="feedback-topic"
                className="block text-xs font-semibold text-[#3B2314] mb-1.5"
              >
                Kategori Masukan
              </label>
              <select
                id="feedback-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-[#D8C7B4] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C87D32]"
              >
                <option value="Saran & Masukan Menu">Saran &amp; Masukan Menu</option>
                <option value="Pelayanan & Kebersihan Meja">
                  Pelayanan &amp; Kebersihan Meja
                </option>
                <option value="Reservasi & Acara Komunitas">
                  Reservasi &amp; Acara Komunitas
                </option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="feedback-message"
                className="block text-xs font-semibold text-[#3B2314] mb-1.5"
              >
                Pesan Masukan <span className="text-[#B83B2B]">*</span>
              </label>
              <textarea
                id="feedback-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ceritakan pengalaman atau masukan Anda..."
                className="w-full rounded-xl border border-[#D8C7B4] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C87D32]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2C1A12] text-white px-6 py-3 text-sm font-semibold hover:bg-[#472B1E] transition cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#F3D5A5]" />
              <span>Kirim Masukan</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
