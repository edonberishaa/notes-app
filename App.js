import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, SafeAreaView } from "react-native";
import { NotesProvider } from "./src/context/NotesContext";
import HomeScreen from "./src/screens/HomeScreen";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  return (
    <NotesProvider>
      <StatusBar style="light" />
      <SafeAreaView style={styles.container}>
        <AppNavigator />
      </SafeAreaView>
    </NotesProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
