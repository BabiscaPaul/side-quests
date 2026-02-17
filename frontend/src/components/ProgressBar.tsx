import { View, Text } from "@tamagui/core";

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = (current / total) * 100;

  return (
    <View>
      <View
        height={4}
        backgroundColor="$card"
        borderRadius="$round"
        overflow="hidden"
      >
        <View
          height={4}
          width={`${percentage}%`}
          backgroundColor="$primary"
          borderRadius="$round"
        />
      </View>
      <Text color="$colorMuted" fontSize={12} marginTop="$2" textAlign="right">
        {current} of {total}
      </Text>
    </View>
  );
}
