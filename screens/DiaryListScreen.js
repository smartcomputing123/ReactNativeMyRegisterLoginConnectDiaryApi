import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApi } from "../api";

export default function DiaryListScreen() {
  const [diaries, setDiaries] = useState([]);

  const loadDiaries = async () => {
    try {
      const accessToken = await AsyncStorage.getItem("access_token");
      const accessCode = await AsyncStorage.getItem("access_code");

      const result = await getApi({
        action: "diary",
        access_token: accessToken,
        access_code: accessCode,
      });

      if (result.success) {
        setDiaries(result.diaries);
      } else {
        Alert.alert("Error", result.message);
      }
    } catch (error) {
      Alert.alert("Error", "Cannot connect to server");
    }
  };

  useEffect(() => {
    const timer = setInterval(loadDiaries, 1000);
    loadDiaries();

    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Diary Entries</Text>

      <TouchableOpacity style={styles.button} onPress={loadDiaries}>
        <Text style={styles.buttonText}>Refresh Diary</Text>
      </TouchableOpacity>

      <FlatList
        data={diaries}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.date}>{item.diary_datetime}</Text>
            <Text style={styles.activity}>{item.activity}</Text>
          </View>
        )}
      />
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
    textAlign: "center",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  date: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 5,
  },
  activity: {
    fontSize: 16,
  },
});
