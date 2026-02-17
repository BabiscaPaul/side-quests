import { View, Text } from "@tamagui/core";

interface PrimaryButtonProps {
  text: string;
  onPress: () => void;
  backgroundColor?: string;
  textColor?: string;
  disabled?: boolean;
}

export function PrimaryButton({
  text,
  onPress,
  backgroundColor = "$primary",
  textColor = "$white",
  disabled = false,
}: PrimaryButtonProps) {
  return (
    <View
      backgroundColor={disabled ? "$colorMuted" : backgroundColor}
      paddingVertical="$4"
      paddingHorizontal="$8"
      borderRadius="$round"
      width="100%"
      alignItems="center"
      opacity={disabled ? 0.5 : 1}
      pressStyle={disabled ? {} : { opacity: 0.8, scale: 0.98 }}
      onPress={disabled ? undefined : onPress}
    >
      <Text color={textColor} fontFamily="$body" fontSize={18} fontWeight="700">
        {text}
      </Text>
    </View>
  );
}
