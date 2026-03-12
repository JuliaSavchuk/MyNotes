import { api } from "@/convex/_generated/api";
import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useQuery } from "convex/react";
import { StyleSheet, Text, View } from "react-native";

const ProgressStats = () => {
  const { colors } = useTheme();
  const styles = createProgressStatsStyles(colors);

  const notes = useQuery(api.notes.getNotes);

  const totalTodos = notes?.length ?? 0;
  const completedTodos = notes?.filter((note) => note.completed).length ?? 0;
  const activeTodos = notes?.filter((note) => !note.completed).length ?? 0;

  const stats = [
    {
      value: totalTodos,
      label: "Total Todos",
      icon: "list" as const,
      gradient: colors.gradients.primary,
      border: colors.primary,
    },
    {
      value: completedTodos,
      label: "Completed",
      icon: "checkmark-circle" as const,
      gradient: colors.gradients.success,
      border: colors.success,
    },
    {
      value: activeTodos,
      label: "Active",
      icon: "time" as const,
      gradient: colors.gradients.warning,
      border: colors.warning,
    },
  ];

  return (
    // ✅ Градієнт фону контейнера статистики — surface
    <LinearGradient
      colors={colors.gradients.surface}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.section}
    >
      <Text style={styles.sectionTitle}>Progress Stats</Text>

      <View style={styles.statsContainer}>
        {stats.map((stat) => (
          <View
            key={stat.label}
            style={[styles.statCard, { borderLeftColor: stat.border }]}
          >
            <View style={styles.statIconContainer}>
              {/* ✅ Градієнт для іконок індикаторів */}
              <LinearGradient
                colors={stat.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.statIcon}
              >
                <Ionicons name={stat.icon} size={20} color="#fff" />
              </LinearGradient>
            </View>
            <View>
              <Text style={styles.statNumber}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          </View>
        ))}
      </View>
    </LinearGradient>
  );
};

export default ProgressStats;

const createProgressStatsStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    section: {
      borderRadius: 20,
      padding: 24,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 8,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: "700" as const,
      marginBottom: 20,
      letterSpacing: -0.5,
      color: colors.text,
    },
    statsContainer: {
      gap: 16,
    },
    statCard: {
      flexDirection: "row" as const,
      alignItems: "center" as const,
      padding: 20,
      borderRadius: 16,
      borderLeftWidth: 4,
      backgroundColor: colors.bg,
    },
    statIconContainer: {
      marginRight: 16,
    },
    statIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: "center" as const,
      alignItems: "center" as const,
    },
    statNumber: {
      fontSize: 28,
      fontWeight: "800" as const,
      letterSpacing: -1,
      color: colors.text,
    },
    statLabel: {
      fontSize: 14,
      fontWeight: "600" as const,
      marginTop: 2,
      color: colors.textMuted,
    },
  });