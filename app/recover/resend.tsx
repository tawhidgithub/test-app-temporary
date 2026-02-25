import { resendOtp } from "@/services/recover";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";

export default function ResendScreen() {
  const [loading, setLoading] = useState(false);
  const token = useSelector((s: any) => s.auth?.token) as string | null;
  const router = useRouter();

  async function onResend() {
    if (!token)
      return Alert.alert("Missing token", "You need to find the user first");
    try {
      setLoading(true);
      const res = await resendOtp(token);
      if (res?.success) {
        Alert.alert("Sent", res.message || "OTP resent", [
          { text: "OK", onPress: () => router.push("/recover/verify") },
        ]);
      } else {
        Alert.alert("Failed", res?.message || "Resend failed");
      }
    } catch (err: any) {
      Alert.alert("Error", err?.message || JSON.stringify(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recover account — Resend OTP</Text>
      <Button
        title={loading ? "Sending..." : "Resend OTP"}
        onPress={onResend}
        disabled={loading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, marginBottom: 12 },
});
