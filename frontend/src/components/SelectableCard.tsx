import { View, Text } from "@tamagui/core";

interface SelectableCardProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

export function SelectableCard({ label, selected, onPress }: SelectableCardProps) {
  return (
    <View
      backgroundColor={selected ? "$primary" : "$card"}
      borderRadius="$3"
      padding="$4"
      borderWidth={1}
      borderColor={selected ? "$primary" : "$borderColor"}
      onPress={onPress}
      pressStyle={{ opacity: 0.8, scale: 0.98 }}
    >
      <Text
        color={selected ? "$white" : "$color"}
        fontSize={15}
        fontWeight={selected ? "600" : "400"}
      >
        {label}
      </Text>
    </View>
  );
}
