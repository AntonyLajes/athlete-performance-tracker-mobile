import { Input, InputField, } from "./ui/input";
import { twMerge } from "tailwind-merge";


interface TextInputProps extends React.ComponentPropsWithoutRef<typeof InputField> {
  label?: string;
}

export function TextInput({ label, className, ...InputFieldProps }: TextInputProps) {
    return (
        <Input className={twMerge('rounded-lg h-12', className)}>
            <InputField 
                className={'py-4 h-12'}
                {...InputFieldProps}
            />
        </Input>
    )
}