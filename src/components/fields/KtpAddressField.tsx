import { useEffect } from 'react';
import type { FieldErrors, UseFormRegister, UseFormSetValue, UseFormWatch } from 'react-hook-form';
import { useDistricts, useProvinces, useRegencies, useVillages } from '../../hooks/useRegional';
import type { PayrollFormValues } from '../../types/payroll';
import { sanitizeText, sanitizeTextInput, finalizeTextInput } from '../../utils/sanitize';
import { FieldShell, inputClass } from './FieldShell';
import { SearchableSelect } from './SearchableSelect';

function composeKtpAddress(values: Pick<PayrollFormValues, 'ktpAddressDetail' | 'ktpVillageName' | 'ktpDistrictName' | 'ktpRegencyName' | 'ktpProvinceName' | 'ktpPostalCode'>): string {
  return [
    sanitizeText(values.ktpAddressDetail),
    values.ktpVillageName ? `DESA/KEL. ${values.ktpVillageName}` : '',
    values.ktpDistrictName ? `KEC. ${values.ktpDistrictName}` : '',
    values.ktpRegencyName,
    values.ktpProvinceName,
    values.ktpPostalCode ? `KODE POS ${values.ktpPostalCode}` : '',
  ].filter(Boolean).join(', ');
}

export function KtpAddressField({
  register,
  setValue,
  watch,
  errors,
}: {
  register: UseFormRegister<PayrollFormValues>;
  setValue: UseFormSetValue<PayrollFormValues>;
  watch: UseFormWatch<PayrollFormValues>;
  errors: FieldErrors<PayrollFormValues>;
}) {
  const values = watch();
  const ktpAddressDetail = values.ktpAddressDetail;
  const ktpProvinceCode = values.ktpProvinceCode;
  const ktpRegencyCode = values.ktpRegencyCode;
  const ktpDistrictCode = values.ktpDistrictCode;
  const ktpVillageName = values.ktpVillageName;
  const ktpDistrictName = values.ktpDistrictName;
  const ktpRegencyName = values.ktpRegencyName;
  const ktpProvinceName = values.ktpProvinceName;
  const ktpPostalCode = values.ktpPostalCode;
  const provinces = useProvinces();
  const regencies = useRegencies(ktpProvinceCode);
  const districts = useDistricts(ktpRegencyCode);
  const villages = useVillages(ktpDistrictCode);
  const selectedVillage = villages.data?.find((item) => item.code === values.ktpVillageCode);
  const villagePostalCodes = (selectedVillage?.postal_codes ?? []).filter((code) => /^\d{5}$/.test(code));

  useEffect(() => {
    setValue('ktpAddress', composeKtpAddress({ ktpAddressDetail, ktpVillageName, ktpDistrictName, ktpRegencyName, ktpProvinceName, ktpPostalCode }), { shouldValidate: true });
  }, [ktpAddressDetail, ktpVillageName, ktpDistrictName, ktpRegencyName, ktpProvinceName, ktpPostalCode, setValue]);

  return (
    <div className="grid min-w-0 gap-4 md:col-span-2 md:grid-cols-2">
      <input type="hidden" {...register('ktpAddress')} />
      <FieldShell label="Provinsi" error={errors.ktpProvinceCode?.message || errors.ktpProvinceName?.message}>
        <SearchableSelect
          value={ktpProvinceCode}
          placeholder="Pilih provinsi"
          searchPlaceholder="Cari provinsi"
          loading={provinces.isLoading}
          loadingText="Memuat provinsi"
          disabled={provinces.isLoading}
          options={(provinces.data ?? []).map((item) => ({ value: item.code, label: item.name }))}
          onChange={(selectedValue) => {
            const selected = provinces.data?.find((item) => item.code === selectedValue);
            setValue('ktpProvinceCode', selected?.code ?? '', { shouldValidate: true });
            setValue('ktpProvinceName', selected?.name ?? '', { shouldValidate: true });
            setValue('ktpRegencyCode', '', { shouldValidate: true });
            setValue('ktpRegencyName', '', { shouldValidate: true });
            setValue('ktpDistrictCode', '', { shouldValidate: true });
            setValue('ktpDistrictName', '', { shouldValidate: true });
            setValue('ktpVillageCode', '', { shouldValidate: true });
            setValue('ktpVillageName', '', { shouldValidate: true });
            setValue('ktpPostalCode', '', { shouldValidate: true });
          }}
        />
      </FieldShell>

      <FieldShell label="Kabupaten/Kota" error={errors.ktpRegencyCode?.message || errors.ktpRegencyName?.message}>
        <SearchableSelect
          value={ktpRegencyCode}
          placeholder="Pilih kabupaten/kota"
          searchPlaceholder="Cari kabupaten/kota"
          loading={regencies.isLoading}
          loadingText="Memuat kabupaten/kota"
          disabled={!ktpProvinceCode || regencies.isLoading}
          options={(regencies.data ?? []).map((item) => ({ value: item.code, label: item.name, searchText: item.province }))}
          onChange={(selectedValue) => {
            const selected = regencies.data?.find((item) => item.code === selectedValue);
            setValue('ktpRegencyCode', selected?.code ?? '', { shouldValidate: true });
            setValue('ktpRegencyName', selected?.name ?? '', { shouldValidate: true });
            setValue('ktpDistrictCode', '', { shouldValidate: true });
            setValue('ktpDistrictName', '', { shouldValidate: true });
            setValue('ktpVillageCode', '', { shouldValidate: true });
            setValue('ktpVillageName', '', { shouldValidate: true });
            setValue('ktpPostalCode', '', { shouldValidate: true });
          }}
        />
      </FieldShell>

      <FieldShell label="Kecamatan" error={errors.ktpDistrictCode?.message || errors.ktpDistrictName?.message}>
        <SearchableSelect
          value={ktpDistrictCode}
          placeholder="Pilih kecamatan"
          searchPlaceholder="Cari kecamatan"
          loading={districts.isLoading}
          loadingText="Memuat kecamatan"
          disabled={!ktpRegencyCode || districts.isLoading}
          options={(districts.data ?? []).map((item) => ({ value: item.code, label: item.name, searchText: `${item.regency} ${item.province}` }))}
          onChange={(selectedValue) => {
            const selected = districts.data?.find((item) => item.code === selectedValue);
            setValue('ktpDistrictCode', selected?.code ?? '', { shouldValidate: true });
            setValue('ktpDistrictName', selected?.name ?? '', { shouldValidate: true });
            setValue('ktpVillageCode', '', { shouldValidate: true });
            setValue('ktpVillageName', '', { shouldValidate: true });
            setValue('ktpPostalCode', '', { shouldValidate: true });
          }}
        />
      </FieldShell>

      <FieldShell label="Kelurahan/Desa" error={errors.ktpVillageCode?.message || errors.ktpVillageName?.message}>
        <SearchableSelect
          value={values.ktpVillageCode}
          placeholder="Pilih kelurahan/desa"
          searchPlaceholder="Cari kelurahan/desa"
          loading={villages.isLoading}
          loadingText="Memuat kelurahan/desa"
          disabled={!ktpDistrictCode || villages.isLoading}
          options={(villages.data ?? []).map((item) => ({ value: item.code, label: item.name, searchText: `${item.district} ${item.regency} ${item.province} ${(item.postal_codes ?? []).join(' ')}` }))}
          onChange={(selectedValue) => {
            const selected = villages.data?.find((item) => item.code === selectedValue);
            setValue('ktpVillageCode', selected?.code ?? '', { shouldValidate: true });
            setValue('ktpVillageName', selected?.name ?? '', { shouldValidate: true });
            const postalCodes = (selected?.postal_codes ?? []).filter((code) => /^\d{5}$/.test(code));
            setValue('ktpPostalCode', postalCodes.length === 1 ? postalCodes[0] : '', { shouldValidate: true });
          }}
        />
      </FieldShell>

      <FieldShell label="Kode Pos" error={errors.ktpPostalCode?.message}>
        {villagePostalCodes.length > 1 ? (
          <SearchableSelect
            value={ktpPostalCode}
            placeholder="Pilih kode pos"
            searchPlaceholder="Cari kode pos"
            options={villagePostalCodes.map((code) => ({ value: code, label: code }))}
            onChange={(value) => setValue('ktpPostalCode', value, { shouldValidate: true })}
          />
        ) : (
          <input
            className={inputClass}
            inputMode="numeric"
            maxLength={5}
            value={ktpPostalCode}
            onChange={(event) => setValue('ktpPostalCode', event.target.value.replace(/\D/g, ''), { shouldValidate: true })}
          />
        )}
        {villagePostalCodes.length === 0 && selectedVillage ? <p className="mt-1 text-xs text-muted-foreground">Kode pos untuk wilayah ini tidak tersedia di data; silakan isi manual.</p> : null}
      </FieldShell>

      <FieldShell label="Detail Alamat" error={errors.ktpAddressDetail?.message} className="md:col-span-2">
        <textarea
          className={`${inputClass} min-h-24 resize-y`}
          maxLength={200}
          placeholder="Contoh: Jl. Merdeka No. 12, RT 003/RW 004, Blok A, patokan dekat masjid"
          value={ktpAddressDetail}
          onBlur={(event) => setValue('ktpAddressDetail', finalizeTextInput(event.target.value), { shouldValidate: true, shouldTouch: true })}
          onChange={(event) => setValue('ktpAddressDetail', sanitizeTextInput(event.target.value), { shouldValidate: true })}
        />
      </FieldShell>

      {errors.ktpAddress?.message ? <p className="text-sm text-accent md:col-span-2">{errors.ktpAddress.message}</p> : null}
    </div>
  );
}
