import { Select as UISelect, SelectItem, SelectTrigger, SelectInput, SelectPortal, SelectBackdrop, SelectContent, SelectDragIndicatorWrapper, SelectDragIndicator, SelectIcon } from "./ui/select";
import React, { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react-native";

interface SelectProps extends Omit<React.ComponentPropsWithoutRef<typeof UISelect>, 'children'> {
    options: { label: string; value: string }[];
    placeholder?: string;
    value?: string;
    onValueChange?: (value: string) => void;
}

export function Select({ options, placeholder = 'Select an option', value, onValueChange, ...uiSelectProps }: SelectProps) {
    
    const selectedLabel = value 
        ? options.find(opt => opt.value === value)?.label 
        : undefined;
    
    return (
        <UISelect {...uiSelectProps}>
            <SelectTrigger className="w-full rounded-lg h-12 justify-between">
                <SelectInput 
                    placeholder={placeholder}
                    value={selectedLabel}
                    editable={false}
                />
                <SelectIcon as={ChevronDown} className="mr-3"/>
            </SelectTrigger>
            <SelectPortal>
                <SelectBackdrop/>
                <SelectContent>
                    <SelectDragIndicatorWrapper>
                        <SelectDragIndicator/>
                    </SelectDragIndicatorWrapper>
                    {options.map((option) => (
                        <SelectItem 
                            key={option.value} 
                            label={option.label} 
                            value={option.value}
                            onPress={() => {
                                onValueChange?.(option.value);
                            }}
                        />
                    ))}
                </SelectContent>
            </SelectPortal>
        </UISelect>
    )
}