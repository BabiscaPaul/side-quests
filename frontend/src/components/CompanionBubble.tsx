import { View, Text } from "@tamagui/core";

interface CompanionBubbleProps {
  message: string;
}

export function CompanionBubble({ message }: CompanionBubbleProps) {
  return (
    <View
      backgroundColor="$card"
      borderRadius="$4"
      padding="$4"
      borderWidth={1}
      borderColor="$borderColor"
    >
      <Text color="$colorSecondary" fontSize={15} lineHeight={22}>
        {message}
      </Text>
    </View>
  );
}
