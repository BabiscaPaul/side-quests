import { useRef, useState } from "react";
import { View, Text } from "@tamagui/core";
import { StatusBar } from "expo-status-bar";
import PagerView from "react-native-pager-view";
import { StyleSheet } from "react-native";
import { BackButton, PrimaryButton, ProgressBar, CompanionBubble, SelectableCard } from "@/components";
import type { QuizQuestion, QuizAnswers, OptionValue } from "@/types";

const questions: QuizQuestion[] = [
  {
    id: "anxiety_level",
    companion: "Hey there! I'm your Side Quest companion. Let's get to know each other.",
    question: "How would you rate your social anxiety?",
    options: [
      { label: "Mild — I just want to be more social", value: 1 },
      { label: "Moderate — Social stuff makes me nervous", value: 2 },
      { label: "High — I avoid most social situations", value: 3 },
      { label: "Severe — Even small interactions are tough", value: 4 },
    ],
  },
  {
    id: "triggers",
    companion: "Got it. That's totally okay — we'll work at your pace.",
    question: "What situations feel hardest for you?",
    options: [
      { label: "Talking to strangers", value: "strangers" },
      { label: "Group conversations", value: "groups" },
      { label: "Phone calls", value: "phone_calls" },
      { label: "Being in crowded places", value: "crowds" },
    ],
    multiSelect: true,
  },
  {
    id: "goals",
    companion: "Nice, I know just where to start.",
    question: "What are you hoping to achieve?",
    options: [
      { label: "Make new friends", value: "make_friends" },
      { label: "Get better at small talk", value: "small_talk" },
      { label: "Feel confident in public", value: "confidence" },
      { label: "Deepen existing relationships", value: "deepen" },
    ],
    multiSelect: true,
  },
  {
    id: "difficulty",
    companion: "Almost done! One last thing.",
    question: "How challenging should your first quests be?",
    options: [
      { label: "Easy — Baby steps", value: "easy" },
      { label: "Medium — Push me a little", value: "medium" },
      { label: "Hard — I'm ready to jump in", value: "hard" },
    ],
  },
];

const initialSelections: Record<string, OptionValue[]> = Object.fromEntries(
  questions.map((q) => [q.id, []])
);

export default function QuizScreen() {
  const pagerRef = useRef<PagerView>(null);
  const [page, setPage] = useState(0);
  const [selections, setSelections] = useState<Record<string, OptionValue[]>>(initialSelections);

  const isLast = page === questions.length - 1;

  const handleSelect = (questionId: string, value: OptionValue, multiSelect: boolean) => {
    setSelections((prev) => {
      const current = prev[questionId];
      if (multiSelect) {
        return {
          ...prev,
          [questionId]: current.includes(value)
            ? current.filter((v) => v !== value)
            : [...current, value],
        };
      }
      return { ...prev, [questionId]: [value] };
    });
  };

  const handleSubmit = () => {
    // Build typed answers from selections
    const answers: QuizAnswers = {
      anxiety_level: selections.anxiety_level[0] as number,
      triggers: selections.triggers as string[],
      goals: selections.goals as string[],
      difficulty: selections.difficulty[0] as string,
    };
    // TODO: save to DB and navigate to Register/ Login
    console.log("Quiz complete:", answers);
  };

  return (
    <View flex={1} backgroundColor="$background">
      <StatusBar style="light" />
      <BackButton />

      <View marginTop={110} marginHorizontal="$6">
        <ProgressBar current={page + 1} total={questions.length} />
      </View>

      <PagerView
        ref={pagerRef}
        style={styles.pager}
        initialPage={0}
        onPageSelected={(e) => setPage(e.nativeEvent.position)}
      >
        {questions.map((question) => {
          const isMulti = question.multiSelect ?? false;
          const selected = selections[question.id];

          return (
            <View key={question.id} padding="$6">
              <View marginBottom="$6">
                <CompanionBubble message={question.companion} />
              </View>

              <Text
                color="$color"
                fontFamily="$heading"
                fontSize={22}
                fontWeight="700"
                marginBottom="$6"
              >
                {question.question}
              </Text>

              <View gap="$3">
                {question.options.map((option) => (
                  <SelectableCard
                    key={String(option.value)}
                    label={option.label}
                    selected={selected.includes(option.value)}
                    onPress={() => handleSelect(question.id, option.value, isMulti)}
                  />
                ))}
              </View>
            </View>
          );
        })}
      </PagerView>

      {isLast ? (
        <View paddingHorizontal="$6" marginBottom="$8">
          <PrimaryButton
            text="Start My Journey"
            onPress={handleSubmit}
            disabled={selections.difficulty.length === 0}
          />
        </View>
      ) : (
        <Text
          color="$colorMuted"
          fontSize={13}
          textAlign="center"
          marginBottom="$8"
        >
          Swipe to continue →
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  pager: {
    flex: 1,
  },
});
