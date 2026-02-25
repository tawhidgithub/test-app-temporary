import { findUser } from "@/services/recover";
import { setToken } from "@/store/authSlice";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { useDispatch } from "react-redux";

export default function FindScreen() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch<any>();

  async function onFind() {
    try {
      setLoading(true);
      const res = await findUser(email);
      if (res?.success && res.data?.jwtToken) {
        dispatch(setToken(res.data.jwtToken));
        router.push("/recover/verify");
      } else {
        Alert.alert("Not found", res?.message || "User not found");
      }
    } catch (err: any) {
      Alert.alert("Error", err?.message || JSON.stringify(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recover account — Find</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Button
        title={loading ? "Searching..." : "Find User"}
        onPress={onFind}
        disabled={loading || !email}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: {
    borderWidth: 1,
    padding: 8,
    marginBottom: 12,
    borderRadius: 6,
    borderColor: "#fff",
    color: "#fff",
  },
  title: { fontSize: 18, marginBottom: 12 },
});
