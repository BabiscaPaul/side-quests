import { View, Text } from "@tamagui/core";
import { useRouter } from "expo-router";

export function BackButton() {
  const router = useRouter();

  return (
    <View
      position="absolute"
      top={60}
      left={20}
      zIndex={10}
      backgroundColor="$card"
      borderRadius="$round"
      paddingHorizontal={14}
      paddingVertical={10}
      borderWidth={1}
      borderColor="$borderColor"
      onPress={() => router.back()}
      pressStyle={{ opacity: 0.7, scale: 0.95 }}
    >
      <Text color="$color" fontSize={16} fontWeight="600">
        ←
      </Text>
    </View>
  );
}
