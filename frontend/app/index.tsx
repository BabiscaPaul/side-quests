import { View, Text } from "@tamagui/core";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { PrimaryButton } from "@/components";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View
      flex={1}
      backgroundColor="$background"
      alignItems="center"
      justifyContent="center"
      padding="$6"
    >
      <StatusBar style="light" />

      <View flex={1} />

      <View
        width={120}
        height={120}
        borderRadius="$round"
        backgroundColor="$card"
        alignItems="center"
        justifyContent="center"
        marginBottom="$6"
      >
        <Text fontSize={48}>🐾</Text>
      </View>

      <Text
        color="$color"
        fontFamily="$heading"
        fontSize={36}
        fontWeight="800"
        marginBottom="$3"
      >
        Side Quests
      </Text>

      <Text
        color="$colorSecondary"
        fontFamily="$body"
        fontSize={16}
        textAlign="center"
        marginBottom="$2"
      >
        Your daily social adventure awaits.
      </Text>
      <Text
        color="$colorSecondary"
        fontFamily="$body"
        fontSize={14}
        textAlign="center"
      >
        Small quests. Real growth. One day at a time.
      </Text>

      <View flex={1} />

      <View width="100%" marginBottom="$8">
        <PrimaryButton
          text="Get Started"
          onPress={() => router.push("/onboarding/quiz")}
        />
      </View>
    </View>
  );
}
