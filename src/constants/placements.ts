export const PLACEMENTS = [
  'JNT CARGO CIREBON',
  'MONDE',
  'JNT SEMARANG',
  'JNT TEGAL',
  'JNT PATI',
  'JNT EXPRESS MEDAN',
  'JNT SMQ 05',
  'JNT SMQ 99',
  'OB HQ',
  'SPRINTER JET JKT',
  'GO TO BALI',
  'CARGO BKI',
  'CARGO LAMONGAN',
  'JNT CARGO SURABAYA',
  'JNT CARGO LAMPUNG',
  'JNT EXPRESS LAMPUNG',
  'JNT EXPRESS PEKANBARU',
  'JNT CARGO PKU',
  'JNT JKM CARGO CAKUNG',
  'JNT CARGO KOSAMBI',
  'JNT PALANGKARAYA',
  'MEDQUEST',
  'PT BIYAN BEKASI',
  'BIYAN SECURITY',
  'LAZADA',
  'PT.BLITZ ELECTRIC',
  'J&T CARGO Pontianak 99A',
  'CARGO BANJARMASIN',
  'CARGO SAMARINDA',
  'CARGO BALIKPAPAN',
  'PAXEL SPRINTER',
  'J&T EXPRESS BALIKPAPAN'
] as const;

export const EMPLOYMENT_STATUSES = ['Freelance', 'Kontrak', 'Reguler'] as const;
export const POSITIONS = ['Admin', 'Kordinator', 'Sorter', 'Driver', 'Kurir', 'Office Boy'] as const;
export const LAZADA_POSITIONS = ['KURIR', 'Harian Lepas (HL)'] as const;
export const PONTIANAK_POSITIONS = ['SORTER', 'BONGKAR MUAT', 'CLEANING SERVICE', 'SECURITY', 'KORDINATOR'] as const;
export const BLITZ_POSITIONS = ['SPRINTER'] as const;
export const BIYAN_SECURITY_POSITIONS = ['SECURITY'] as const;
export const KALIMANTAN_CARGO_POSITIONS = ['KOORDINATOR', 'REGULER', 'FREELANCE'] as const;
export const PAXEL_SPRINTER_POSITIONS = ['KORDINATOR', 'SPRINTER'] as const;
export const JNT_EXPRESS_BALIKPAPAN_POSITIONS = ['FREELANCE', 'REGULER', 'KOORDINATOR LAPANGAN'] as const;

export function getPositionsForPlacement(placement: string): readonly string[] {
  if (['CARGO BANJARMASIN', 'CARGO SAMARINDA', 'CARGO BALIKPAPAN'].includes(placement)) return KALIMANTAN_CARGO_POSITIONS;
  if (placement === 'J&T CARGO Pontianak 99A') return PONTIANAK_POSITIONS;
  if (placement === 'PT.BLITZ ELECTRIC') return BLITZ_POSITIONS;
  if (placement === 'LAZADA') return LAZADA_POSITIONS;
  if (placement === 'BIYAN SECURITY') return BIYAN_SECURITY_POSITIONS;
  if (placement === 'PAXEL SPRINTER') return PAXEL_SPRINTER_POSITIONS;
  if (placement === 'J&T EXPRESS BALIKPAPAN') return JNT_EXPRESS_BALIKPAPAN_POSITIONS;
  return POSITIONS;
}
export const LAZADA_HUBS = [
  'DKI Jakarta / Kota Jakarta Barat',
  'DKI Jakarta / Kota Jakarta Pusat',
  'DKI Jakarta / Kota Jakarta Selatan',
  'DKI Jakarta / Kota Jakarta Timur',
  'DKI Jakarta / Kota Jakarta Utara',
  'Kab. Badung',
  'Kab. Bandung Barat',
  'Kab. Bantul',
  'Kab. Banyumas',
  'Kab. Batang',
  'Kab. Bekasi',
  'Kab. Bogor',
  'Kab. Cianjur',
  'Kab. Cilacap',
  'Kab. Cirebon',
  'Kab. Deli Serdang',
  'Kab. Garut',
  'Kab. Grobogan',
  'Kab. Karanganyar',
  'Kab. Karawang',
  'Kab. Klaten',
  'Kab. Ogan Ilir',
  'Kab. Pasuruan',
  'Kab. Pati',
  'Kab. Purwakarta',
  'Kab. Semarang',
  'Kab. Serang',
  'Kab. Sidoarjo',
  'Kab. Sukoharjo',
  'Kab. Tangerang',
  'Kab. Wonogiri',
  'Kota Balikpapan',
  'Kota Bandar Lampung',
  'Kota Bandung',
  'Kota Bekasi',
  'Kota Bogor',
  'Kota Cimahi',
  'Kota Denpasar',
  'Kota Depok',
  'Kota Makassar',
  'Kota Malang',
  'Kota Medan',
  'Kota Padang',
  'Kota Palembang',
  'Kota Pekanbaru',
  'Kota Semarang',
  'Kota Serang',
  'Kota Surabaya',
  'Kota Tangerang',
  'Kota Tangerang Selatan',
] as const;
export const OWNERSHIP_STATUSES = ['PRIBADI', 'ORANG LAIN'] as const;
