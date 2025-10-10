import { Center } from "@/components/ui/center";
import { VStack } from "@/components/ui/vstack";
import { Input } from "../../../components/ui/input";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema, SignInSchema } from "../../schemas/auth/sign-in.schema";
import TextInput from "../../../components/form/text-input";
import { Button } from "../../../components/button";
import { useRouter } from "expo-router"

const defaultValues: SignInSchema = {
    email: '',
    password: '',
};

export default function SignIn() {
    const router = useRouter();
    const methods = useForm<SignInSchema>({
        resolver: zodResolver(signInSchema),
        defaultValues,
    });

    const onSubmit = (data: SignInSchema) => {
        console.log(data);
    };

    return (
        <Center className="flex-1 bg-background-100 p-4 gap-4">
            <VStack className="gap-4 w-full">
                <FormProvider {...methods}>
                    <TextInput name="email" label="Email" placeholder="Enter your email" />
                    <TextInput name="password" label="Password" placeholder="Enter your password" secureTextEntry />   
                    <Button text="Sign In"
                        onPress={methods.handleSubmit(onSubmit)}
                        variant="primary"
                    />
                    <Button 
                        text="Sign Up"
                        variant="outline"
                        onPress={() => router.push("/auth/sign-up")}
                    />
                </FormProvider>
            </VStack>
        </Center>
    )
}