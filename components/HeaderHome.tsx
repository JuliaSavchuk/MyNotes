import { api } from "@/convex/_generated/api";
import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { useAuthActions } from "@convex-dev/auth/react";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useQuery } from "convex/react";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface HeaderProps {
  totalNotes: number;
  completedNotes: number;
}

export const Header = ({ totalNotes, completedNotes }: HeaderProps) => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const { signOut } = useAuthActions();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.replace("/sign-in");
  };

  const currentUser = useQuery(api.users.currentUser);

  const progressPercentage =
    totalNotes === 0 ? 0 : Math.round((completedNotes / totalNotes) * 100);

  return (
    <LinearGradient
      colors={colors.gradients.background}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.header}
    >
      <View style={styles.titleContainer}>
        <LinearGradient
          colors={colors.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.iconContainer}
        >
          <Ionicons name="flash-outline" size={28} color="#fff" />
        </LinearGradient>

        <View style={styles.titleTextContainer}>
          <Text style={styles.title}>Today&apos;s Tasks</Text>
          <Text style={styles.subtitle}>
            {completedNotes} of {totalNotes} completed
          </Text>
        </View>

        <TouchableOpacity onPress={handleSignOut}>
          <Ionicons name="exit-outline" size={24} color="red" />
        </TouchableOpacity>
      </View>

      <Text style={styles.email}>{currentUser?.email}</Text>

      <View style={styles.progressContainer}>
        <View style={styles.progressBarContainer}>
          <View style={styles.progressBar}>
            <LinearGradient
              colors={colors.gradients.success}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.progressFill, { width: `${progressPercentage}%` }]}
            />
          </View>
          <Text style={styles.progressText}>{progressPercentage}%</Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const createStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    header: {
      paddingVertical: 32,
      paddingBottom: 24,
    },
    titleContainer: {
      flexDirection: "row" as const,
      alignItems: "center" as const,
      marginBottom: 20,
    },
    iconContainer: {
      width: 56,
      height: 56,
      borderRadius: 16,
      justifyContent: "center" as const,
      alignItems: "center" as const,
      marginRight: 16,
    },
    titleTextContainer: {
      flex: 1,
    },
    title: {
      fontSize: 32,
      fontWeight: "700" as const,
      letterSpacing: -1,
      marginBottom: 4,
      color: colors.text,
    },
    subtitle: {
      fontSize: 17,
      fontWeight: "500" as const,
      color: colors.textMuted,
    },
    email: {
      color: colors.textMuted,
      marginBottom: 8,
    },
    progressContainer: {
      marginTop: 8,
    },
    progressBarContainer: {
      flexDirection: "row" as const,
      alignItems: "center" as const,
      gap: 16,
    },
    progressBar: {
      flex: 1,
      height: 12,
      borderRadius: 6,
      overflow: "hidden" as const,
      backgroundColor: colors.border,
    },
    progressFill: {
      height: "100%" as const,
      borderRadius: 6,
    },
    progressText: {
      fontSize: 16,
      fontWeight: "700" as const,
      minWidth: 40,
      textAlign: "right" as const,
      color: colors.success,
    },
  });