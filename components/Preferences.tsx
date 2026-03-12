import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";

const Preferences = () => {
  const [isAutoSync, setIsAutoSync] = useState(true);
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true);

  const { isDarkMode, toggleDarkMode, colors } = useTheme();
  const styles = createSettingsStyles(colors);

  const settingItems = [
    {
      icon: "moon" as const,
      label: "Dark Mode",
      gradient: colors.gradients.primary,
      value: isDarkMode,
      onChange: toggleDarkMode,
      trackColor: colors.primary,
    },
    {
      icon: "notifications" as const,
      label: "Notifications",
      gradient: colors.gradients.warning,
      value: isNotificationsEnabled,
      onChange: () => setIsNotificationsEnabled((v) => !v),
      trackColor: colors.warning,
    },
    {
      icon: "sync" as const,
      label: "Auto Sync",
      gradient: colors.gradients.success,
      value: isAutoSync,
      onChange: () => setIsAutoSync((v) => !v),
      trackColor: colors.success,
    },
  ];

  return (
    <LinearGradient
      colors={colors.gradients.surface}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.section}
    >
      <Text style={styles.sectionTitle}>Preferences</Text>

      {settingItems.map((item, index) => (
        <View
          key={item.label}
          style={[
            styles.settingItem,
            index === settingItems.length - 1 && { borderBottomWidth: 0 },
          ]}
        >
          <View style={styles.settingLeft}>
            <LinearGradient
              colors={item.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.settingIcon}
            >
              <Ionicons name={item.icon} size={18} color="#fff" />
            </LinearGradient>
            <Text style={styles.settingText}>{item.label}</Text>
          </View>
          <Switch
            value={item.value}
            onValueChange={item.onChange}
            thumbColor={"#fff"}
            trackColor={{ false: colors.border, true: item.trackColor }}
            ios_backgroundColor={colors.border}
          />
        </View>
      ))}
    </LinearGradient>
  );
};

export default Preferences;

const createSettingsStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    section: {
      borderRadius: 16,
      padding: 20,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "700" as const,
      marginBottom: 16,
      color: colors.text,
    },
    settingItem: {
      flexDirection: "row" as const,
      alignItems: "center" as const,
      justifyContent: "space-between" as const,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    settingLeft: {
      flexDirection: "row" as const,
      alignItems: "center" as const,
      gap: 12,
    },
    settingIcon: {
      width: 36,
      height: 36,
      borderRadius: 10,
      justifyContent: "center" as const,
      alignItems: "center" as const,
    },
    settingText: {
      fontSize: 16,
      fontWeight: "600" as const,
      color: colors.text,
    },
  });