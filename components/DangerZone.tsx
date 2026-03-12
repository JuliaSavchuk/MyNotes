import { api } from "@/convex/_generated/api";
import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useMutation } from "convex/react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const DangerZone = () => {
  const { colors } = useTheme();
  const styles = createSettingsStyles(colors);

  const clearAllNotes = useMutation(api.notes.clearAllNotes);

  const handleResetApp = async () => {
    Alert.alert(
      "Reset App",
      "Are you sure you want to delete all notes? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete All",
          style: "destructive",
          onPress: async () => await clearAllNotes(),
        },
      ]
    );
  };

  return (
    <LinearGradient
      colors={colors.gradients.danger}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.section}
    >
      <Text style={styles.sectionTitleDanger}>Danger Zone</Text>

      <TouchableOpacity
        style={[styles.actionButton, { borderBottomWidth: 0 }]}
        onPress={handleResetApp}
        activeOpacity={0.7}
      >
        <View style={styles.actionLeft}>
          <LinearGradient
            colors={[colors.gradients.danger[1], colors.gradients.danger[0]]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.actionIcon}
          >
            <Ionicons name="trash" size={18} color="#ffffff" />
          </LinearGradient>
          <Text style={styles.actionTextDanger}>Reset App</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={"#fff"} />
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default DangerZone;

const createSettingsStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    section: {
      borderRadius: 16,
      padding: 20,
      shadowColor: colors.danger,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 3,
    },
    sectionTitleDanger: {
      fontSize: 18,
      fontWeight: "700" as const,
      marginBottom: 16,
      color: "#fff",
    },
    actionButton: {
      flexDirection: "row" as const,
      alignItems: "center" as const,
      justifyContent: "space-between" as const,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: "rgba(255,255,255,0.2)",
    },
    actionLeft: {
      flexDirection: "row" as const,
      alignItems: "center" as const,
      gap: 12,
    },
    actionIcon: {
      width: 36,
      height: 36,
      borderRadius: 10,
      justifyContent: "center" as const,
      alignItems: "center" as const,
    },
    actionTextDanger: {
      fontSize: 16,
      fontWeight: "600" as const,
      color: "#fff",
    },
  });