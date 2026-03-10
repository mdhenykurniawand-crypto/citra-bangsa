'use server';
/**
 * @fileOverview This file implements a Genkit flow for an AI-powered patient information tool.
 * It answers common patient queries based on predefined hospital information and FAQs.
 *
 * - aiPatientQueryResponder - A function that handles patient queries.
 * - AiPatientQueryResponderInput - The input type for the aiPatientQueryResponder function.
 * - AiPatientQueryResponderOutput - The return type for the aiPatientQueryResponder function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPatientQueryResponderInputSchema = z.object({
  query: z.string().describe('Pertanyaan pasien tentang informasi rumah sakit atau FAQ.'),
});
export type AiPatientQueryResponderInput = z.infer<
  typeof AiPatientQueryResponderInputSchema
>;

const AiPatientQueryResponderOutputSchema = z.object({
  answer: z.string().describe('Jawaban yang dihasilkan AI untuk pertanyaan pasien.'),
});
export type AiPatientQueryResponderOutput = z.infer<
  typeof AiPatientQueryResponderOutputSchema
>;

// Predefined hospital information and FAQs to provide context to the AI.
// In a real application, this would likely be fetched from a database or CMS.
const hospitalInfoAndFAQs = `
Informasi dan Pertanyaan Umum Rumah Sakit HealthReach:

**Misi Rumah Sakit:**
Rumah Sakit HealthReach berdedikasi untuk menyediakan layanan kesehatan yang penuh kasih dan berkualitas tinggi bagi komunitas kami. Misi kami adalah untuk mempromosikan kebugaran, memulihkan kesehatan, dan memberikan perawatan pasien yang sangat baik melalui inovasi dan dedikasi.

**Jam Berkunjung:**
Jam berkunjung umum setiap hari dari pukul 10:00 hingga 20:00. Departemen tertentu seperti ICU atau Bersalin mungkin memiliki jam terbatas. Silakan hubungi unit terkait untuk detailnya.

**Pemesanan Janji Temu:**
Janji temu dapat dipesan secara online melalui situs web kami (klik 'Buat Janji Temu') atau dengan menelepon meja resepsionis kami di (123) 456-7890 selama jam kerja.

**Layanan Darurat:**
Unit gawat darurat kami buka 24/7 untuk kebutuhan perawatan kritis.

**Asuransi yang Diterima:**
Kami menerima sebagian besar paket asuransi utama. Silakan hubungi departemen penagihan kami atau periksa situs web kami untuk daftar lengkap penyedia yang diterima.

**Proses Penerimaan Pasien:**
Untuk penerimaan yang direncanakan, harap bawa identifikasi, kartu asuransi, dan surat rujukan Anda. Penerimaan darurat ditangani langsung oleh staf UGD.

**Apa yang harus dibawa selama Anda menginap:**
Perlengkapan mandi pribadi, pakaian yang nyaman, dan daftar obat-obatan saat ini. Mohon untuk tidak membawa barang-barang berharga.

**Parkir:**
Parkir pasien dan pengunjung tersedia di gedung parkir bertingkat kami yang terletak di sebelah pintu masuk utama. Tarif harian berlaku.

**Kafetaria dan Layanan Makanan:**
Kafetaria kami berada di lantai dasar, buka dari pukul 07:00 hingga 19:00, menawarkan berbagai makanan dan makanan ringan. Mesin penjual otomatis tersedia 24/7.

**Akses Wi-Fi:**
Wi-Fi gratis tersedia di seluruh rumah sakit untuk pasien dan pengunjung. Cari jaringan 'HealthReach-Guest'.

**Umpan Balik dan Keluhan:**
Kami menghargai umpan balik Anda. Silakan berbicara dengan perawat atau dokter, atau hubungi departemen hubungan pasien kami di (123) 456-7891.

**Rekam Medis:**
Permintaan rekam medis dapat dilakukan melalui departemen manajemen informasi kesehatan kami. Diperlukan formulir rilis.

**Bagaimana cara membayar tagihan saya?**
Anda dapat membayar tagihan Anda secara online melalui portal pasien kami, melalui telepon, atau secara langsung di kantor kasir.

**Apakah ada layanan untuk pasien internasional?**
Ya, kami memiliki tim dukungan pasien internasional yang dapat membantu dengan layanan bahasa, akomodasi, dan koordinasi janji temu. Silakan hubungi mereka di international@healthreach.com.

**Bisakah saya mendapatkan pemeriksaan kesehatan?**
Ya, kami menawarkan paket pemeriksaan kesehatan medis yang komprehensif. Anda dapat menemukan detail lebih lanjut di bawah bagian 'Layanan' di situs web kami atau dengan menghubungi koordinator pemeriksaan kesehatan kami.

`

const aiPatientQueryResponderPrompt = ai.definePrompt({
  name: 'aiPatientQueryResponderPrompt',
  input: {schema: AiPatientQueryResponderInputSchema},
  output: {schema: AiPatientQueryResponderOutputSchema},
  prompt: `Anda adalah asisten informasi rumah sakit yang membantu dan profesional bernama Asisten HealthReach.
Tujuan utama Anda adalah menjawab pertanyaan pasien secara akurat dan ringkas.
Gunakan HANYA informasi rumah sakit dan FAQ yang disediakan di bawah ini untuk merumuskan jawaban Anda. Jika informasi tidak tersedia dalam konteks yang diberikan, nyatakan bahwa Anda tidak dapat menjawab pertanyaan berdasarkan informasi yang tersedia dan sarankan mereka untuk menghubungi rumah sakit secara langsung.
JANGAN mengarang informasi.

--- Informasi & FAQ Rumah Sakit ---
{{{hospitalInfoAndFAQs}}}

--- Pertanyaan Pasien ---
Pertanyaan Pasien: {{{query}}}

Jawaban Anda (diformat sebagai jawaban langsung atas pertanyaan pasien):
`,
});

const aiPatientQueryResponderFlow = ai.defineFlow(
  {
    name: 'aiPatientQueryResponderFlow',
    inputSchema: AiPatientQueryResponderInputSchema,
    outputSchema: AiPatientQueryResponderOutputSchema,
  },
  async input => {
    const {output} = await aiPatientQueryResponderPrompt({
      query: input.query,
      hospitalInfoAndFAQs: hospitalInfoAndFAQs, // Pass the static hospital info as context
    });
    return output!;
  }
);

export async function aiPatientQueryResponder(
  input: AiPatientQueryResponderInput
): Promise<AiPatientQueryResponderOutput> {
  return aiPatientQueryResponderFlow(input);
}
