import { verifyOtp } from "@/services/recover";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { useSelector } from "react-redux";

export default function VerifyScreen() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const token = useSelector((s: any) => s.auth?.token) as string | null;

  async function onVerify() {
    if (!token)
      return Alert.alert("Missing token", "You need to find the user first");
    try {
      setLoading(true);
      const res = await verifyOtp(token, otp);
      if (res?.success) {
        Alert.alert("Verified", res.message || "OTP verified", [
          { text: "OK", onPress: () => router.push("/recover/reset") },
        ]);
      } else {
        Alert.alert("Failed", res?.message || "Verification failed");
      }
    } catch (err: any) {
      Alert.alert("Error", err?.message || JSON.stringify(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recover account — Verify OTP</Text>
      <TextInput
        placeholder="OTP"
        value={otp}
        onChangeText={setOtp}
        style={styles.input}
        keyboardType="number-pad"
      />
      <Button
        title={loading ? "Verifying..." : "Verify OTP"}
        onPress={onVerify}
        disabled={loading || !otp}
      />
      <View style={{ height: 12 }} />
      <Button
        title="Resend OTP"
        onPress={() => router.push("/recover/resend")}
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
