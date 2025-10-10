import { Center } from "@/components/ui/center";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Input } from "../../../components/ui/input";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, SignUpSchema } from "../../schemas/auth/sign-up.schema";
import TextInput from "../../../components/form/text-input";
import { Button } from "../../../components/button";
import { useRouter } from "expo-router"
import { Box } from "../../../components/ui/box";


const defaultValues: SignUpSchema = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    sport: '',
};


export default function SignUp() {
    const methods = useForm<SignUpSchema>({
        resolver: zodResolver(signUpSchema),
        defaultValues,
    });

    const onSubmit = (data: SignUpSchema) => {
        console.log(data);
    };

    return (
            <Box className="h-full p-4 gap-4 w-full">
                <FormProvider {...methods}>
                    <VStack className="justify-between h-full pb-16">
                        <VStack className="gap-4 mt-12">
                            <TextInput name="name" label="Name" placeholder="Enter your name" />
                            <TextInput name="email" label="Email" placeholder="Enter your email" />
                            <TextInput name="password" label="Password" placeholder="Enter your password" secureTextEntry />   
                            <TextInput name="confirmPassword" label="Confirm Password" placeholder="Enter your confirm password" secureTextEntry />
                            <TextInput name="sport" label="Sport" placeholder="Enter your sport" />
                        </VStack>
                        <Button text="Sign Up"
                            onPress={methods.handleSubmit(onSubmit)}
                            variant="primary"
                        />
                    </VStack>
                </FormProvider>
            </Box>
    )
}