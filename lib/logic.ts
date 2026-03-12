export type Inputs = {
  productName: string;
  price: number;
  cogs: number;
  dailyBudget: number;
  goalDays: number;
  targetAudience: string;
  objective: 'sales' | 'leads';
};

export type Outputs = {
  offer: { positioning: string[]; bundling: string[]; priceTweaks: string[]; hooks: string[]; };
  profit: { marginPerUnit: number; marginPct: number; beUnitsToCoverAdsPerDay: number; beUnitsToTarget: number; roasMin: number; warning: string[]; };
  ads: { campaignStructure: string[]; budgetSplit: string[]; killRules: string[]; scaleRules: string[]; checklist4872: string[]; };
};

const rupiah = (n: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Math.max(0, Math.round(n)));

export function generateOutputs(inputs: Inputs): Outputs {
  const marginPerUnit = inputs.price - inputs.cogs;
  const marginPct = inputs.price > 0 ? (marginPerUnit / inputs.price) * 100 : 0;

  const warning: string[] = [];
  if (inputs.price <= 0 || inputs.cogs < 0 || inputs.dailyBudget < 0) warning.push('Input angka tidak valid.');
  if (marginPerUnit <= 0) warning.push('Margin minus atau nol. Naikkan harga atau turunkan modal dasar (HPP).');
  if (marginPct < 35) warning.push('Margin < 35%. Iklan Meta saat Ramadhan mahal, margin tipis sangat rawan boncos.');

  const beUnitsToCoverAdsPerDay = marginPerUnit > 0 ? inputs.dailyBudget / marginPerUnit : Infinity;
  const roasMin = marginPct > 0 ? 100 / marginPct : Infinity;
  const totalAdsSpend = inputs.dailyBudget * inputs.goalDays;
  const beUnitsToTarget = marginPerUnit > 0 ? totalAdsSpend / marginPerUnit : Infinity;

  return {
    offer: {
      positioning: [
        `"Solusi Instan": Posisikan ${inputs.productName} sebagai jawaban paling cepat buat masalah ${inputs.targetAudience}.`,
        'Fokus "Langsung Pakai": Orang sibuk pas Ramadhan, tonjolkan hasil instan dibanding fitur rumit.',
        'Edisi Lebaran: Buat kesan eksklusif "Edisi Terbatas Lebaran" biar orang takut kehabisan (FOMO).',
      ],
      bundling: [
        'Paket Stok Aman: "Beli 2 Lebih Hemat, Stok Aman Sampai Lebaran" (AOV naik).',
        'Paket Plus Bonus: Kasih bonus murah yang relevan (misal panduan/pouch) biar rasanya untung banyak.',
        'Paket Keluarga: Jual paketan isi 3 atau lebih, Ramadhan adalah bulan belanja untuk keluarga.',
      ],
      priceTweaks: [
        `Harga Psikologis: Coba ubah ${rupiah(inputs.price)} jadi ${rupiah(Math.ceil(inputs.price / 1000) * 1000 - 1)}.`,
        'Order Bump: Tawarkan barang pelengkap murah (10-20% harga utama) tepat sebelum mereka bayar.',
        'Naikkan Harga + Subsidi Ongkir: Margin tipis? Naikkan harga 10%, tapi buat promo "Gratis Ongkir".',
      ],
      hooks: [
        `"Iklan lagi mahal! Pastikan ${inputs.productName} ini nutup modal lu dulu."`,
        '"Jangan cuma ngejar laris, kejar sisa bersih di kantong. Hitung dulu!"',
        `"Budget ${rupiah(inputs.dailyBudget)}/hari? Minimal harus laku berapa biar profit? Ini hitungannya."`,
      ],
    },
    profit: {
      marginPerUnit, marginPct, beUnitsToCoverAdsPerDay, beUnitsToTarget, roasMin, warning,
    },
    ads: {
      campaignStructure: [
        `Objective Utama: ${inputs.objective === 'sales' ? 'Sales / Conversions' : 'Leads / Pesan'}.`,
        'Bikin 1 Campaign: Di dalamnya bagi jadi 2 Adset (Cari Orang Baru) + 1 Adset (Retargeting).',
        'Cari Orang Baru: Gunakan Broad (Tanpa minat) atau Interest yang paling relevan. Retarget: Kejar yang interaksi 7-14 hari terakhir.',
      ],
      budgetSplit: [
        'Bagi Budget: 70% buat cari orang baru (Cold), 30% buat ngejar yang udah kenal (Retarget).',
        'Jangan Kebanyakan Iklan: Isi 2-3 materi iklan (kreatif) per adset biar cepat ketahuan mana yang bagus.',
        'Rumus Konten: Pakai 1 gambar/video andalan, tapi bikin 2 variasi teks (Copywriting/Hook) yang berbeda.',
      ],
      killRules: [
        'Sabar 48 Jam: Jangan panik di hari pertama. Biarkan algoritma Facebook belajar dulu.',
        'Kapan Harus Matiin Iklan?: Kalau biaya per tayang (CPM) mahal banget, nggak ada yang klik (CTR drop), dan nol pembelian.',
        'Evaluasi Toko Lu: Kalau banyak yang klik iklan tapi nggak ada yang beli, berarti tawaran lu kurang seksi atau web lu lemot.',
      ],
      scaleRules: [
        'Aturan Nambah Budget: Naikkan budget 20-30% pelan-pelan setiap 24 jam kalau hasilnya udah stabil.',
        `Syarat Scale: Kalau untung (ROAS) di atas ${isFinite(roasMin) ? roasMin.toFixed(2) : 'Target'} berturut-turut selama 2 hari.`,
        'Metode Salin (Duplicate): Kalau mau gas budget gede sekaligus, mending duplikat adset-nya biar algoritma nggak rusak.',
      ],
      checklist4872: [
        'Cek Kreatif: Apakah gambar/video lu bikin orang berhenti scrolling?',
        'Cek Penawaran: Apakah orang paham manfaat produk lu dalam 3 detik?',
        'Cek Landing Page / WA: Balasan admin cepat? Tombol beli gampang dipencet?',
        'Cek Retargeting: Iklan ngejar ulang lu udah jalan belum?',
      ],
    },
  };
}