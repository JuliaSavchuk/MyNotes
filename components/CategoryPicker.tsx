import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export type Category = "Work" | "Personal" | "Shopping" | "Other";

interface CategoryConfig {
  label: Category;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export const CATEGORIES: CategoryConfig[] = [
  { label: "Work",     icon: "briefcase",       color: "#6366F1" },
  { label: "Personal", icon: "person",           color: "#EC4899" },
  { label: "Shopping", icon: "cart",             color: "#F59E0B" },
  { label: "Other",    icon: "ellipsis-horizontal-circle", color: "#10B981" },
];

interface CategoryPickerProps {
  selected: Category;
  onChange: (category: Category) => void;
}

export function CategoryPicker({ selected, onChange }: CategoryPickerProps) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {CATEGORIES.map((cat) => {
        const isActive = selected === cat.label;
        return (
          <TouchableOpacity
            key={cat.label}
            activeOpacity={0.75}
            onPress={() => onChange(cat.label)}
            style={[
              styles.chip,
              {
                backgroundColor: isActive ? cat.color : colors.empty,
                borderColor: isActive ? cat.color : "transparent",
              },
            ]}
          >
            <Ionicons
              name={cat.icon}
              size={14}
              color={isActive ? "#fff" : colors.textMuted}
            />
            <Text
              style={[
                styles.chipLabel,
                { color: isActive ? "#fff" : colors.textMuted },
              ]}
            >
              {cat.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

export function CategoryBadge({ category }: { category?: string }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const config = CATEGORIES.find((c) => c.label === category) ?? CATEGORIES[3];

  return (
    <View style={[styles.badge, { backgroundColor: config.color + "22" }]}>
      <Ionicons name={config.icon} size={11} color={config.color} />
      <Text style={[styles.badgeLabel, { color: config.color }]}>
        {config.label}
      </Text>
    </View>
  );
}

const createStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      gap: 8,
      paddingVertical: 4,
    },
    chip: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
      paddingHorizontal: 12,
      paddingVertical: 7,
      borderRadius: 20,
      borderWidth: 1.5,
    },
    chipLabel: {
      fontSize: 13,
      fontWeight: "600",
    },
    badge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 10,
      alignSelf: "flex-start",
    },
    badgeLabel: {
      fontSize: 11,
      fontWeight: "600",
    },
  });