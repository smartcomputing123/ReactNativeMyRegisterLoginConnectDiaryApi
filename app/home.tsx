import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { getApi, postApi } from "../api";

export default function HomeScreen() {
  const [username, setUsername] = useState("");
  const [diaryDateTime, setDiaryDateTime] = useState("");
  const [activity, setActivity] = useState("");

  const loadProfile = async () => {
    try {
      const accessToken = await AsyncStorage.getItem("access_token");
      const accessCode = await AsyncStorage.getItem("access_code");

      if (!accessToken || !accessCode) {
        router.replace("/login");
        return;
      }

      const result = await getApi({
        action: "profile",
        access_token: accessToken,
        access_code: accessCode,
      });

      if (result.success) {
        setUsername(result.user.username);
      } else {
        Alert.alert("Error", result.message);
        router.replace("/login");
      }
    } catch (error) {
      Alert.alert("Error", "Unable to connect to server.");
    }
  };

  const saveDiary = async () => {
    if (diaryDateTime === "" || activity === "") {
      Alert.alert("Error", "Please enter date/time and activity.");
      return;
    }

    try {
      const accessToken = await AsyncStorage.getItem("access_token");
      const accessCode = await AsyncStorage.getItem("access_code");

      const result = await postApi({
        action: "diary",
        access_token: accessToken,
        access_code: accessCode,
        diary_datetime: diaryDateTime,
        activity: activity,
      });

      if (result.success) {
        Alert.alert("Success", "Diary saved.");
        setDiaryDateTime("");
        setActivity("");
        router.push("/diary");
      } else {
        Alert.alert("Error", result.message);
      }
    } catch (error) {
      Alert.alert("Error", "Unable to save diary.");
    }
  };

  const logoutUser = async () => {
    await AsyncStorage.removeItem("access_token");
    await AsyncStorage.removeItem("access_code");
    router.replace("/login");
  };

  useEffect(() => {
    loadProfile();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>MyDiary1</Text>

      <Text style={styles.welcome}>Welcome, {username}</Text>

      <Text style={styles.label}>Date and Time</Text>
      <TextInput
        style={styles.input}
        placeholder="2026-07-01 15:30"
        value={diaryDateTime}
        onChangeText={setDiaryDateTime}
      />

      <Text style={styles.label}>Activity</Text>
      <TextInput
        style={styles.textArea}
        placeholder="What did you do today?"
        multiline
        value={activity}
        onChangeText={setActivity}
      />

      <TouchableOpacity style={styles.button} onPress={saveDiary}>
        <Text style={styles.buttonText}>Save Diary</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => router.push("/diary")}
      >
        <Text style={styles.buttonText}>View Diary Entries</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={logoutUser}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#f4f4f4",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 40,
    marginBottom: 15,
  },

  welcome: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 30,
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
  },

  input: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },

  textArea: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 8,
    padding: 12,
    height: 120,
    textAlignVertical: "top",
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },

  secondaryButton: {
    backgroundColor: "#28a745",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },

  logoutButton: {
    backgroundColor: "#dc3545",
    padding: 15,
    borderRadius: 8,
  },

  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
});