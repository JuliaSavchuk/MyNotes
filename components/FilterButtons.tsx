import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export type FilterType = "All" | "Active" | "Completed";

interface FilterButtonsProps {
  active: FilterType;
  onChange: (filter: FilterType) => void;
}

const FILTERS: FilterType[] = ["All", "Active", "Completed"];

export function FilterButtons({ active, onChange }: FilterButtonsProps) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      {FILTERS.map((filter) => {
        const isActive = active === filter;
        return (
          <TouchableOpacity
            key={filter}
            activeOpacity={0.75}
            onPress={() => onChange(filter)}
            style={[
              styles.button,
              isActive
                ? { backgroundColor: colors.primary }
                : { backgroundColor: colors.empty },
            ]}
          >
            <Text
              style={[
                styles.label,
                { color: isActive ? "#fff" : colors.textMuted },
              ]}
            >
              {filter}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const createStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      gap: 8,
      marginBottom: 16,
    },
    button: {
      flex: 1,
      paddingVertical: 10,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
    },
    label: {
      fontSize: 14,
      fontWeight: "600",
    },
  });