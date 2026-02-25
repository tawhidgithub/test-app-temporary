import { resetPassword } from "@/services/recover";
import { clearToken } from "@/store/authSlice";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function ResetScreen() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const token = useSelector((s: any) => s.auth?.token) as string | null;
  const dispatch = useDispatch<any>();

  async function onReset() {
    if (!token) return Alert.alert("Missing token", "You need to verify first");
    try {
      setLoading(true);
      const res = await resetPassword(token, password);
      if (res?.success) {
        Alert.alert("Success", res.message || "Password reset", [
          {
            text: "OK",
            onPress: () => {
              dispatch(clearToken());
              router.push("/");
            },
          },
        ]);
      } else {
        Alert.alert("Failed", res?.message || "Reset failed");
      }
    } catch (err: any) {
      Alert.alert("Error", err?.message || JSON.stringify(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recover account — Reset Password</Text>
      <TextInput
        placeholder="New password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
      <Button
        title={loading ? "Resetting..." : "Reset Password"}
        onPress={onReset}
        disabled={loading || !password}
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
