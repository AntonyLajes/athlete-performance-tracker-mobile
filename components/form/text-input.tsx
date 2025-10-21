import { TextInput as Input } from '../text-input';
import { Text } from '../ui/text';
import { useFormContext, Controller } from 'react-hook-form';
import { VStack } from '../ui/vstack';

interface TextInputProps {
  name: string;
  label?: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  className?: string;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  parseAsNumber?: boolean;
}

export default function TextInput({
  name,
  label,
  placeholder,
  secureTextEntry = false,
  className = '',
  keyboardType = 'default',
  parseAsNumber = false,
}: TextInputProps) {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const error = errors[name]?.message as string;

  return (
    <VStack className="gap-2">
      {label && <Text className="text-typography-900 text-md">{label}</Text>}
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            className={className}
            placeholder={placeholder}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            onBlur={onBlur}
            onChangeText={(text) => {
              if (parseAsNumber) {
                const numValue = text === '' ? 0 : parseInt(text, 10) || 0;
                onChange(numValue);
              } else {
                onChange(text);
              }
            }}
            value={parseAsNumber ? value?.toString() || '' : value}
          />
        )}
      />

      {error && <Text className="text-error-500 text-xs">{error}</Text>}
    </VStack>
  );
}
