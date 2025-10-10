import { TextInput as Input } from "../text-input";
import { Text } from "../ui/text";
import { z } from "zod";
import { useFormContext, Controller } from "react-hook-form";
import { VStack } from "../ui/vstack";

interface TextInputProps {
    name: string;
    label?: string;
    placeholder?: string;
    secureTextEntry?: boolean;
    className?: string;
}


export default function TextInput({ 
    name, 
    label, 
    placeholder, 
    secureTextEntry = false, 
    className = '' 
}: TextInputProps) {
    const { control, formState: { errors } } = useFormContext();
    const error = errors[name]?.message as string;
    
    return (
        <VStack className="gap-2">
            {
                label && (
                    <Text className="text-typography-900 text-md">{label}</Text>
                )
            }
            <Controller
                control={control}
                name={name}
                render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                        className={className}
                        placeholder={placeholder} 
                        secureTextEntry={secureTextEntry}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                    />
                )}
            />

            {
                error && (
                    <Text className="text-error-500 text-xs">{error}</Text>
                )
            }
        </VStack>
    )

}