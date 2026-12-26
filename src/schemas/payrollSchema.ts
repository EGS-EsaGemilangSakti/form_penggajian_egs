import { isAgeAllowed } from '../utils/age';
import { z } from 'zod';
import { MIN_ACCOUNT_VALIDATION_SCORE } from '../constants/accountValidation';
import { BANKS } from '../constants/banks';
import { PONTIANAK_POSITIONS, BLITZ_POSITIONS, BIYAN_SECURITY_POSITIONS, KALIMANTAN_CARGO_POSITIONS, PAXEL_SPRINTER_POSITIONS, JNT_EXPRESS_BALIKPAPAN_POSITIONS, EMPLOYMENT_STATUSES, LAZADA_HUBS, LAZADA_POSITIONS, OWNERSHIP_STATUSES, PLACEMENTS, POSITIONS } from '../constants/placements';
import { GENDERS, MARITAL_STATUSES, PTKP_CODES, RELIGIONS } from '../constants/personal';
import { FAMILY_CARD_MIME_TYPES, KTP_MIME_TYPES, MAX_FILE_SIZE, POWER_OF_ATTORNEY_MIME_TYPES } from '../utils/validators';
import { parseDisplayDate } from '../utils/formatters';

const fileListSchema = z.custom<FileList>();

function validateUploadFile(
  fileList: unknown,
  mimeTypes: string[],
  label: string,
  requiredMessage: string,
  invalidMessage: string,
  ctx: z.RefinementCtx,
  path: string[],
): boolean {
  if (!(fileList instanceof FileList) || fileList.length === 0) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path, message: requiredMessage });
    return false;
  }

  const file = fileList.item(0);
  if (!file || !mimeTypes.includes(file.type) || file.size > MAX_FILE_SIZE) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path,
      message: `${invalidMessage}: ${file?.name || label}`,
    });
    return false;
  }

  return true;
}

export const payrollSchema = z
  .object({
    email: z.string().trim().email('Email tidak valid'),
    fullName: z.string().trim().min(1, 'Nama wajib diisi').regex(/^[A-Z .]+$/, 'Nama hanya boleh huruf kapital, titik, dan spasi'),
    address: z.string().trim().min(10, 'Alamat minimal 10 karakter').max(500, 'Alamat maksimal 500 karakter'),
    addressDetail: z.string().trim().min(5, 'Detail alamat minimal 5 karakter').max(200, 'Detail alamat maksimal 200 karakter'),
    provinceCode: z.string().regex(/^\d{2}$/, 'Provinsi wajib dipilih'),
    provinceName: z.string().min(1, 'Provinsi wajib dipilih'),
    regencyCode: z.string().regex(/^\d{4}$/, 'Kabupaten/kota wajib dipilih'),
    regencyName: z.string().min(1, 'Kabupaten/kota wajib dipilih'),
    districtCode: z.string().regex(/^\d{6}$/, 'Kecamatan wajib dipilih'),
    districtName: z.string().min(1, 'Kecamatan wajib dipilih'),
    villageCode: z.string().regex(/^\d{10}$/, 'Kelurahan/desa wajib dipilih'),
    villageName: z.string().min(1, 'Kelurahan/desa wajib dipilih'),
    postalCode: z.string().regex(/^\d{5}$/, 'Kode pos wajib 5 digit'),
    addressKtpSameAsDomicile: z.boolean().default(true),
    ktpAddress: z.string().default(''),
    ktpAddressDetail: z.string().default(''),
    ktpProvinceCode: z.string().default(''),
    ktpProvinceName: z.string().default(''),
    ktpRegencyCode: z.string().default(''),
    ktpRegencyName: z.string().default(''),
    ktpDistrictCode: z.string().default(''),
    ktpDistrictName: z.string().default(''),
    ktpVillageCode: z.string().default(''),
    ktpVillageName: z.string().default(''),
    ktpPostalCode: z.string().default(''),
    nik: z.string().regex(/^\d{16}$/, 'NIK wajib 16 digit angka'),
    birthPlaceCode: z.string().regex(/^\d{4}$/, 'Tempat lahir wajib dipilih dari daftar kota/kabupaten'),
    birthPlace: z.string().trim().min(1, 'Tempat lahir wajib dipilih dari daftar').regex(/^[A-Za-z ]+$/, 'Tempat lahir wajib dipilih dari daftar'),
    birthPlaceProvince: z.string().min(1, 'Provinsi tempat lahir wajib terisi'),
    birthDate: z.string()
      .refine((value) => parseDisplayDate(value) !== null, 'Tanggal lahir wajib berformat DD/MM/YYYY')
      .refine((value) => {
        const date = parseDisplayDate(value);
        return date !== null && date <= new Date();
      }, 'Tanggal lahir tidak boleh masa depan'),
    gender: z.enum(GENDERS, { message: 'Jenis kelamin wajib dipilih' }),
    maritalStatus: z.enum(MARITAL_STATUSES, { message: 'Status pernikahan wajib dipilih' }),
    religion: z.enum(RELIGIONS, { message: 'Agama wajib dipilih' }),
    ptkpCode: z.enum(PTKP_CODES, { message: 'PTKP wajib dipilih' }),
    motherName: z.string().trim().min(1, 'Nama ibu kandung wajib diisi').regex(/^[A-Z .'-]+$/, 'Nama ibu kandung hanya boleh huruf kapital, titik, apostrof, dan tanda hubung'),
    phone: z.string().regex(/^\d{10,15}$/, 'Nomor telepon wajib 10-15 digit'),
    placement: z.enum(PLACEMENTS, { message: 'Penempatan wajib dipilih' }),
    hub: z.string(),
    employeeId: z.string()
      .max(100, 'ID maksimal 100 digit')
      .regex(/^\d*$/, 'ID hanya boleh berisi angka'),
    employmentStatus: z.enum(EMPLOYMENT_STATUSES, { message: 'Status karyawan wajib dipilih' }),
    position: z.enum([...POSITIONS, ...LAZADA_POSITIONS, ...BIYAN_SECURITY_POSITIONS, ...BLITZ_POSITIONS, ...PONTIANAK_POSITIONS, ...KALIMANTAN_CARGO_POSITIONS, ...PAXEL_SPRINTER_POSITIONS, ...JNT_EXPRESS_BALIKPAPAN_POSITIONS], { message: 'Posisi wajib dipilih' }),
    firstWorkDate: z.string().refine((value) => parseDisplayDate(value) !== null, 'Tanggal kerja pertama wajib berformat DD/MM/YYYY'),
    bankCode: z.string().refine((code) => BANKS.some((bank) => bank.bank_code === code), 'Bank wajib dipilih'),
    bankName: z.string().min(1, 'Bank wajib dipilih'),
    accountNumber: z.string().regex(/^\d{5,30}$/, 'Nomor rekening wajib 5-30 digit angka'),
    accountOwner: z.string().trim().min(1, 'Nama pemilik rekening wajib diisi').regex(/^[A-Z .]+$/, 'Nama pemilik rekening hanya boleh huruf kapital, titik, dan spasi'),
    accountValidation: z.object({
      status: z.enum(['UNVALIDATED', 'VALID', 'INVALID']),
      score: z.number().nullable(),
      validatedName: z.string(),
      validationTimestamp: z.string(),
      message: z.string(),
    }),
    ownershipStatus: z.enum(OWNERSHIP_STATUSES, { message: 'Status kepemilikan rekening wajib dipilih' }),
    ktpFile: fileListSchema,
    familyCardFile: fileListSchema,
    powerOfAttorneyFile: z.custom<FileList>().optional(),
    dataAgreement: z.literal(true, { errorMap: () => ({ message: 'Pernyataan wajib disetujui' }) }),
    website: z.string().optional(),
    formSessionToken: z.string().min(1, 'Sesi formulir belum siap. Muat ulang halaman dan coba lagi.'),
  })
  .superRefine((data, ctx) => {
    if (!data.addressKtpSameAsDomicile) {
      if (data.ktpAddress.trim().length < 10 || data.ktpAddress.trim().length > 500) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['ktpAddress'], message: 'Alamat KTP minimal 10 karakter' });
      if (data.ktpAddressDetail.trim().length < 5 || data.ktpAddressDetail.trim().length > 200) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['ktpAddressDetail'], message: 'Detail alamat KTP minimal 5 karakter' });
      if (!/^\d{2}$/.test(data.ktpProvinceCode) || !data.ktpProvinceName) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['ktpProvinceCode'], message: 'Provinsi alamat KTP wajib dipilih' });
      if (!/^\d{4}$/.test(data.ktpRegencyCode) || !data.ktpRegencyName) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['ktpRegencyCode'], message: 'Kabupaten/kota alamat KTP wajib dipilih' });
      if (!/^\d{6}$/.test(data.ktpDistrictCode) || !data.ktpDistrictName) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['ktpDistrictCode'], message: 'Kecamatan alamat KTP wajib dipilih' });
      if (!/^\d{10}$/.test(data.ktpVillageCode) || !data.ktpVillageName) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['ktpVillageCode'], message: 'Kelurahan/desa alamat KTP wajib dipilih' });
      if (!/^\d{5}$/.test(data.ktpPostalCode)) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['ktpPostalCode'], message: 'Kode pos alamat KTP wajib 5 digit' });
    }
    if (!isAgeAllowed(data.birthDate, data.placement)) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['placement'], message: 'Usia Tidak Memenuhi Persyaratan: cabang ini mensyaratkan usia 18–50 tahun' });
    if (data.placement === 'LAZADA') {
      if (!LAZADA_HUBS.includes(data.hub as (typeof LAZADA_HUBS)[number])) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['hub'], message: 'Hub wajib dipilih' });
      }
      if (!data.employeeId.trim()) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['employeeId'], message: 'ID wajib diisi' });
      }
      if (!LAZADA_POSITIONS.includes(data.position as (typeof LAZADA_POSITIONS)[number])) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['position'], message: 'Posisi LAZADA tidak valid' });
      }
    } else if (data.placement === 'J&T CARGO Pontianak 99A') {
      if (!PONTIANAK_POSITIONS.includes(data.position as (typeof PONTIANAK_POSITIONS)[number])) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['position'], message: 'Posisi J&T CARGO Pontianak 99A tidak valid' });
      }
    } else if (data.placement === 'PT.BLITZ ELECTRIC') {
      if (data.position !== 'SPRINTER') {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['position'], message: 'Posisi PT.BLITZ ELECTRIC harus SPRINTER' });
      }
    } else if (data.placement === 'BIYAN SECURITY') {
      if (!BIYAN_SECURITY_POSITIONS.includes(data.position as (typeof BIYAN_SECURITY_POSITIONS)[number])) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['position'], message: 'Posisi BIYAN SECURITY harus SECURITY' });
      }
    } else if (['CARGO BANJARMASIN', 'CARGO SAMARINDA', 'CARGO BALIKPAPAN'].includes(data.placement)) {
      if (!KALIMANTAN_CARGO_POSITIONS.includes(data.position as (typeof KALIMANTAN_CARGO_POSITIONS)[number])) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['position'], message: 'Posisi Cargo Kalimantan harus KOORDINATOR, REGULER, atau FREELANCE' });
      }
    } else if (data.placement === 'PAXEL SPRINTER') {
      if (!PAXEL_SPRINTER_POSITIONS.includes(data.position as (typeof PAXEL_SPRINTER_POSITIONS)[number])) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['position'], message: 'Posisi PAXEL SPRINTER harus KOORDINATOR atau SPRINTER' });
      }
    } else if (data.placement === 'J&T EXPRESS BALIKPAPAN') {
      if (!JNT_EXPRESS_BALIKPAPAN_POSITIONS.includes(data.position as (typeof JNT_EXPRESS_BALIKPAPAN_POSITIONS)[number])) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['position'], message: 'Posisi J&T EXPRESS BALIKPAPAN harus FREELANCE, REGULER, atau KOORDINATOR LAPANGAN' });
      }
    } else if (!POSITIONS.includes(data.position as (typeof POSITIONS)[number])) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['position'], message: 'Posisi tidak valid untuk penempatan ini' });
    }

    if (data.accountValidation.status !== 'VALID' || data.accountValidation.score === null || data.accountValidation.score < MIN_ACCOUNT_VALIDATION_SCORE) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['accountValidation'], message: `Rekening wajib divalidasi dengan score minimal ${MIN_ACCOUNT_VALIDATION_SCORE}` });
    }
    validateUploadFile(data.ktpFile, KTP_MIME_TYPES, 'KTP', 'KTP wajib diunggah', 'KTP wajib pdf, jpg, jpeg, atau png maksimal 5MB', ctx, ['ktpFile']);
    validateUploadFile(data.familyCardFile, FAMILY_CARD_MIME_TYPES, 'Kartu Keluarga', 'Kartu Keluarga wajib diunggah', 'Kartu Keluarga wajib pdf, jpg, jpeg, atau png maksimal 5MB', ctx, ['familyCardFile']);

    const powerOfAttorneyFile = data.powerOfAttorneyFile;
    const hasPowerOfAttorney = powerOfAttorneyFile instanceof FileList && powerOfAttorneyFile.length > 0;
    if (data.ownershipStatus === 'ORANG LAIN' || hasPowerOfAttorney) {
      validateUploadFile(powerOfAttorneyFile, POWER_OF_ATTORNEY_MIME_TYPES, 'Surat Kuasa', 'Surat kuasa wajib diunggah', 'Surat kuasa wajib pdf, jpg, jpeg, atau png maksimal 5MB', ctx, ['powerOfAttorneyFile']);
    }
  });

export type PayrollSchema = z.infer<typeof payrollSchema>;
