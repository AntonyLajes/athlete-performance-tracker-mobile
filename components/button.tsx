import React from "react";
import { Button as UIButton, ButtonText } from "./ui/button";
import { twMerge } from "tailwind-merge";
import { Spinner } from "./ui/spinner";
import { tv, type VariantProps } from "tailwind-variants";

const buttonVariants = tv({
    slots: {
        button: "w-full h-12 rounded-lg active:opacity-80",
        text: "font-semibold text-base",
    },
    variants: {
        variant: {
            primary: {
              button: "bg-primary-600 border border-primary-600",
              text: "text-white",
            },
            secondary: {
              button: "bg-secondary-600 border border-secondary-600",
              text: "text-white",
            },
            outline: {
              button: "bg-transparent border border-primary-600",
              text: "text-primary-600",
            },
            ghost: {
              button: "bg-transparent border-none",
              text: "text-primary-600",
            },
            destructive: {
              button: "bg-error-600 border border-error-600",
              text: "text-white",
            },
        },
        disabled: {
            true: {
                button: "opacity-50",
                text: "opacity-50",
            },
        },
    },
    defaultVariants: {
        variant: "primary"
    }
})

type ButtonVariant = VariantProps<typeof buttonVariants>;

interface ButtonProps extends React.ComponentProps<typeof UIButton> {
    text: string;
    isLoading?: boolean;
    variant?: ButtonVariant['variant'];
}

export function Button({ className, text, isLoading, disabled,  variant, ...props }: ButtonProps) {
    const styles = buttonVariants({ variant, disabled: disabled ?? false });
    return (
        <UIButton className={styles.button({ class: className })} disabled={disabled || isLoading} {...props}>
            <ButtonText className={styles.text()}>
                {isLoading ? <Spinner /> : text}
            </ButtonText>
        </UIButton>
    )
}