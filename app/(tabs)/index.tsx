import { Header } from "@/components/HeaderHome";
import { ItemNote } from "@/components/ItemNote";
import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NoteInput } from "@/components/NoteInput";
import { FilterButtons, FilterType } from "@/components/FilterButtons";
import { LinearGradient } from "expo-linear-gradient";
import { useState, useMemo } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function Index() {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const [filter, setFilter] = useState<FilterType>("All");

  const allNotes = useQuery(api.notes.getNotes);

  const notes = useMemo(() => {
    if (!allNotes) return [];
    if (filter === "Active") return allNotes.filter((n) => !n.completed);
    if (filter === "Completed") return allNotes.filter((n) => n.completed);
    return allNotes;
  }, [allNotes, filter]);

  const totalNotes = allNotes?.length ?? 0;
  const completedCount = allNotes?.filter((n) => n.completed).length ?? 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={colors.gradients.background}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.container}
      >
        <Header totalNotes={totalNotes} completedNotes={completedCount} />
        <NoteInput />
        <FilterButtons active={filter} onChange={setFilter} />

        <FlatList
          showsVerticalScrollIndicator={false}
          data={notes}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item }) => (
            <ItemNote
              title={item.title}
              isCompleted={item.completed}
              id={item._id}
              category={item.category}
            />
          )}
          ListEmptyComponent={
            <LinearGradient
              colors={colors.gradients.empty}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.emptyContainer}
            >
              <Text style={styles.emptyText}>
                {filter === "All"
                  ? "No notes yet. Add your first one!"
                  : filter === "Active"
                  ? "No active notes 🎉"
                  : "No completed notes yet"}
              </Text>
            </LinearGradient>
          }
        />
      </LinearGradient>
    </SafeAreaView>
  );
}

const createStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.bg,
    },
    container: {
      flex: 1,
      paddingInline: 12,
    },
    emptyContainer: {
      marginTop: 40,
      padding: 32,
      borderRadius: 20,
      alignItems: "center" as const,
    },
    emptyText: {
      fontSize: 16,
      fontWeight: "500" as const,
      color: colors.textMuted,
      textAlign: "center" as const,
    },
  });