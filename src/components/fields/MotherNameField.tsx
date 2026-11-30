import type { UseFormRegister, UseFormSetValue } from 'react-hook-form';
import type { PayrollFormValues } from '../../types/payroll';
import { FieldShell, inputClass } from './FieldShell';

export function MotherNameField({ register, setValue, error }: { register: UseFormRegister<PayrollFormValues>; setValue: UseFormSetValue<PayrollFormValues>; error?: string }) {
  return (
    <FieldShell label="Nama Ibu Kandung" error={error}>
      <input className={inputClass} placeholder="NAMA IBU KANDUNG" maxLength={100} autoCapitalize="characters" {...register('motherName')} onChange={(event) => setValue('motherName', event.target.value.toUpperCase(), { shouldDirty: true, shouldValidate: true })} />
    </FieldShell>
  );
}
