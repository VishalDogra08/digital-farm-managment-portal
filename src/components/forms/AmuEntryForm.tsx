// src/components/forms/AmuEntryForm.tsx
import React, { type ReactNode } from 'react';
import { useForm, type SubmitHandler, type UseFormRegister, type FieldErrors, type Path } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { amuSchema, type AmuFormData } from '../../schemas/amuSchema';

const administrationRoutes = [
    "Oral",
    "Intramuscular",
    "Subcutaneous",
    "Intravenous",
];

type FormFieldProps = {
    name: Path<AmuFormData>;
    label: string;
    register: UseFormRegister<AmuFormData>;
    errors: FieldErrors<AmuFormData>;
    type?: string;
    placeholder?: string;
    children?: ReactNode;
    options?: Record<string, any>;
};

const FormField: React.FC<FormFieldProps> = ({ name, label, register, errors, type = "text", placeholder, children, options }) => {
    const error = errors[name];
    const inputClassName = `input input-bordered w-full ${error ? 'input-error' : ''}`;
    const selectClassName = `select select-bordered w-full ${error ? 'select-error' : ''}`;

    return (
        <div className="form-control">
            <label className="label"><span className="label-text">{label}</span></label>
            {children ? (
                <select className={selectClassName} {...register(name, options)}>{children}</select>
            ) : (
                <input type={type} placeholder={placeholder} className={inputClassName} {...register(name, options)} />
            )}
            {error && <span className="text-error text-sm mt-1">{error.message?.toString()}</span>}
        </div>
    );
};

/**
 * AMU Entry form component.
 * Fulfills FR-3.1 and PRD Section 8.2.2.
 * Uses react-hook-form for state management and Zod for validation.
 */
const AmuEntryForm: React.FC = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<AmuFormData>({
        resolver: zodResolver(amuSchema),
    });

    const onSubmit: SubmitHandler<AmuFormData> = (data) => {
        // In a real application, this is where you would call the API
        // to submit the data to the backend (AMU Service).
        console.log("Form Submitted Successfully:", data);
        alert('AMU Logged! Check the console for the data.');
    };

    return (
        <div className="card bg-base-100 shadow-xl max-w-2xl mx-auto">
            <div className="card-body">
                <div className="mb-4">
                    <h2 className="card-title text-2xl">Log Antimicrobial Usage (AMU)</h2>
                    <p className="text-base-content/70">Enter the details for the antimicrobial treatment administered.</p>
                </div>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                        <FormField
                            name="animalId"
                            label="Animal ID"
                            register={register}
                            errors={errors}
                            placeholder="e.g., C-102"
                        />
                        <FormField
                            name="dateOfAdministration"
                            label="Date of Administration"
                            type="date"
                            register={register}
                            errors={errors}
                        />
                        <FormField
                            name="drugName"
                            label="Drug Name"
                            register={register}
                            errors={errors}
                            placeholder="e.g., Amoxicillin"
                        />
                        <FormField
                            name="dosage"
                            label="Dosage"
                            register={register}
                            errors={errors}
                            placeholder="e.g., 10 ml"
                        />
                        <FormField
                            name="administrationRoute"
                            label="Administration Route"
                            register={register}
                            errors={errors}
                        >
                            <option value="" disabled>Select a route</option>
                            {administrationRoutes.map(route => <option key={route} value={route}>{route}</option>)}
                        </FormField>
                        <FormField
                            name="withdrawalPeriod"
                            label="Withdrawal Period (in days)"
                            type="number"
                            register={register}
                            errors={errors}
                            placeholder="e.g., 14"
                            options={{ valueAsNumber: true }}
                        />
                        <div className="md:col-span-2">
                            <FormField
                                name="prescribingVeterinarian"
                                label="Prescribing Veterinarian"
                                register={register}
                                errors={errors}
                                placeholder="e.g., Dr. Smith"
                            />
                        </div>
                    </div>
                    <div className="card-actions justify-end mt-8">
                        <button type="submit" className="btn btn-primary">Log AMU Record</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AmuEntryForm;