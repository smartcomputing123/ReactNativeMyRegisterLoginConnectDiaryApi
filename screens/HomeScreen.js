import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApi, postApi } from "../api";

export default function HomeScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [diaryDateTime, setDiaryDateTime] = useState("");
  const [activity, setActivity] = useState("");

  const loadProfile = async () => {
    const accessToken = await AsyncStorage.getItem("access_token");
    const accessCode = await AsyncStorage.getItem("access_code");

    const result = await getApi({
      action: "profile",
      access_token: accessToken,
      access_code: accessCode,
    });

    if (result.success) {
      setUsername(result.user.username);
    } else {
      Alert.alert("Error", result.message);
      navigation.replace("Login");
    }
  };

  const saveDiary = async () => {
    if (diaryDateTime === "" || activity === "") {
      Alert.alert("Error", "Please enter datetime and activity");
      return;
    }

    const accessToken = await AsyncStorage.getItem("access_token");
    const accessCode = await AsyncStorage.getItem("access_code");

    const result = await postApi({
      action: "diary",
      access_token: accessToken,
      access_code: accessCode,
      diary_datetime: diaryDateTime,
      activity,
    });

    if (result.success) {
      Alert.alert("Success", result.message);
      setDiaryDateTime("");
      setActivity("");
      navigation.navigate("Diary Entries");
    } else {
      Alert.alert("Error", result.message);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome, {username}</Text>

      <Text style={styles.label}>Diary Datetime</Text>
      <TextInput
        style={styles.input}
        placeholder="2026-07-01 14:30"
        value={diaryDateTime}
        onChangeText={setDiaryDateTime}
      />

      <Text style={styles.label}>Activity</Text>
      <TextInput
        style={styles.textArea}
        placeholder="What did you do today?"
        value={activity}
        onChangeText={setActivity}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={saveDiary}>
        <Text style={styles.buttonText}>Save Diary</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.openDrawer()}
      >
        <Text style={styles.buttonText}>Open Drawer</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f4f4f4",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  textArea: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    height: 120,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  secondaryButton: {
    backgroundColor: "#6c757d",
    padding: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
});
