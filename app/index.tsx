import useAppState from "@/hooks/use-app-state";
import { useRouter } from "expo-router";
import { Button, Text } from "react-native";

export default function SignIn() {
  const { setAppState } = useAppState();
  const router = useRouter();

  function handleSignIn() {
    setAppState({ isLoggedIn: true, isOnboarded: false });
    router.replace("/dashboard");
  }

  return (
    <>
      <Text>Hello SignIn</Text>
      <Button title="Sign In" onPress={handleSignIn}></Button>
    </>
  );
}
