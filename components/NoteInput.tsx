import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { LinearGradient } from "expo-linear-gradient";
import { Category, CategoryPicker } from "@/components/CategoryPicker";

export const NoteInput = () => {
  const { colors } = useTheme();
  const styles = createNoteInputStyles(colors);

  const [newNote, setNewNote] = useState<string>("");
  const [category, setCategory] = useState<Category>("Other");

  const createNote = useMutation(api.notes.createNote);

  const handleAddNote = async () => {
    if (!newNote.trim()) return;
    await createNote({ title: newNote.trim(), completed: false, category });
    setNewNote("");
    setCategory("Other");
  };

  return (
    <View style={styles.inputSection}>
      <LinearGradient
        colors={colors.gradients.surface}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.inputWrapper}
      >
        <TextInput
          style={styles.input}
          placeholder="What needs to be done?"
          value={newNote}
          onChangeText={setNewNote}
          onSubmitEditing={handleAddNote}
          placeholderTextColor={colors.textMuted}
        />

        <TouchableOpacity
          onPress={handleAddNote}
          activeOpacity={0.8}
          disabled={!newNote.trim()}
        >
          <LinearGradient
            colors={newNote.trim() ? colors.gradients.success : colors.gradients.empty}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.addButton, !newNote.trim() && styles.addButtonDisabled]}
          >
            <Ionicons name="add" size={24} color="#ffffff" />
          </LinearGradient>
        </TouchableOpacity>
      </LinearGradient>

      {/* Category picker */}
      <View style={styles.pickerWrapper}>
        <CategoryPicker selected={category} onChange={setCategory} />
      </View>
    </View>
  );
};

const createNoteInputStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    inputSection: {
      paddingBottom: 16,
      gap: 10,
    },
    inputWrapper: {
      flexDirection: "row" as const,
      alignItems: "center" as const,
      gap: 12,
      borderRadius: 20,
      padding: 8,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 8,
    },
    input: {
      flex: 1,
      fontSize: 17,
      paddingHorizontal: 16,
      paddingVertical: 12,
      color: colors.text,
      backgroundColor: colors.backgrounds.input,
      borderRadius: 16,
    },
    addButton: {
      width: 56,
      height: 56,
      borderRadius: 28,
      justifyContent: "center" as const,
      alignItems: "center" as const,
      shadowColor: colors.success,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    addButtonDisabled: {
      opacity: 0.4,
      shadowOpacity: 0,
      elevation: 0,
    },
    pickerWrapper: {
      paddingLeft: 4,
    },
  });