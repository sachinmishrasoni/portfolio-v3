
"use client";

import { Controller, useFormContext } from "react-hook-form";
import { FiSettings } from "react-icons/fi";

import { TextField } from "@/components/ui/forms";

import type { ProjectFormInput } from "../../../project.schema";
import SettingSwitch from "@/components/common/SettingSwitch";
import FormSection from "@/components/common/FormSection";

const PublishingSettingsSection = () => {
    const {
        control,
        formState: { errors, isSubmitting },
    } = useFormContext<ProjectFormInput>();

    return (
        <FormSection
            icon={FiSettings}
            title="Publishing Settings"
            description="Control how this project appears on your portfolio."
        >
            <div className="grid grid-cols-2 gap-4">

                {/* Featured */}
                <Controller
                    name="featured"
                    control={control}
                    render={({ field }) => (
                        <SettingSwitch
                            id="project-featured"
                            label="Featured"
                            description="Show in featured section (e.g. homepage)."
                            checked={!!field.value}
                            onCheckedChange={field.onChange}
                            disabled={isSubmitting}
                        />
                    )}
                />

                {/* Published */}
                <Controller
                    name="published"
                    control={control}
                    render={({ field }) => (
                        <SettingSwitch
                            id="project-published"
                            label="Published"
                            description="Make this project visible on the public site."
                            checked={!!field.value}
                            onCheckedChange={field.onChange}
                            disabled={isSubmitting}
                        />
                    )}
                />

                {/* Display Order */}
                <div className="col-span-2">
                    <Controller
                        name="displayOrder"
                        control={control}
                        render={({ field }) => (
                            <TextField
                                variant="outlined"
                                id="project-display-order"
                                name={field.name}
                                type="number"
                                label="Display Order"
                                placeholder="Enter display order"
                                value={String(field.value ?? 0)}
                                onChange={(event) => {
                                    const value = event.target.value;

                                    field.onChange(value === "" ? 0 : Number(value));
                                }}
                                onBlur={field.onBlur}
                                disabled={isSubmitting}
                                error={errors.displayOrder?.message}
                                hint="Smaller numbers appear first."
                            />
                        )}
                    />
                </div>

            </div>
        </FormSection>
    );
};

export default PublishingSettingsSection;