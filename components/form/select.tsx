import { useFormContext } from "react-hook-form";
import { VStack } from "../ui/vstack";
import { Text } from "../ui/text";
import { Controller } from "react-hook-form";
import { Select as UISelect } from "../select";

export interface SelectProps {
    options: { label: string; value: string }[];
    name: string;
    label?: string;
    placeholder?: string;
    className?: string;
    disabled?: boolean;
}
export default function Select({ options, name, label, placeholder, className, disabled }: SelectProps) {
    const { control, formState: { errors } } = useFormContext();
    const error = errors[name]?.message as string;
    
    return (
        <VStack className="gap-2">
            {label && <Text className="text-typography-900 text-md">{label}</Text>}
            <Controller
                control={control}
                name={name}
                render={({ field: { onChange, value } }) => (
                    <UISelect 
                        options={options}
                        placeholder={placeholder}
                        className={className}
                        onValueChange={onChange}
                        value={value}
                        isDisabled={disabled}
                    />
                )}
            />
            {error && <Text className="text-error-500 text-xs">{error}</Text>}
        </VStack>
    )

}