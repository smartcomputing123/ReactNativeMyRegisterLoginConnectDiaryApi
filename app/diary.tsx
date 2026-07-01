import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { getApi } from "../api";

interface DiaryEntry {
  id: number;
  diary_datetime: string;
  activity: string;
  created_at: string;
}

export default function DiaryScreen() {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDiaries = async () => {
    try {
      setLoading(true);

      const accessToken = await AsyncStorage.getItem("access_token");
      const accessCode = await AsyncStorage.getItem("access_code");

      if (!accessToken || !accessCode) {
        Alert.alert("Session Expired", "Please login again.");
        router.replace("/login");
        return;
      }

      const result = await getApi({
        action: "diary",
        access_token: accessToken,
        access_code: accessCode,
      });

      if (result.success) {
        setDiaries(result.diaries || []);
      } else {
        Alert.alert("Error", result.message);
      }
    } catch (error) {
      Alert.alert("Error", "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDiaries();
  }, []);

  const renderDiary = ({
    item,
  }: {
    item: DiaryEntry;
  }) => (
    <View style={styles.card}>
      <Text style={styles.date}>
        {item.diary_datetime}
      </Text>

      <Text style={styles.activity}>
        {item.activity}
      </Text>

      <Text style={styles.created}>
        Created: {item.created_at}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        My Diary Entries
      </Text>

      <TouchableOpacity
        style={styles.refreshButton}
        onPress={loadDiaries}
      >
        <Text style={styles.buttonText}>
          Refresh
        </Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator
          size="large"
          style={{ marginTop: 30 }}
        />
      ) : (
        <FlatList
          data={diaries}
          keyExtractor={(item) =>
            item.id.toString()
          }
          renderItem={renderDiary}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No diary entries found.
            </Text>
          }
        />
      )}

      <TouchableOpacity
        style={styles.homeButton}
        onPress={() => router.push("/home")}
      >
        <Text style={styles.buttonText}>
          Back to Home
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f4f4f4",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 40,
    marginBottom: 20,
  },

  refreshButton: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },

  homeButton: {
    backgroundColor: "#28a745",
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
    marginBottom: 20,
  },

  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
  },

  date: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#007bff",
    marginBottom: 8,
  },

  activity: {
    fontSize: 16,
    marginBottom: 10,
  },

  created: {
    fontSize: 12,
    color: "#666666",
  },

  emptyText: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 18,
    color: "#666666",
  },
});