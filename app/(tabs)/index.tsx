import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function SignIn() {

  const router = useRouter();
  const [phone, setPhone] = useState("");

  const handlePhoneChange = (text) => {
    let cleaned = text.replace(/\D/g, "");

    if (cleaned.length > 3 && cleaned.length <= 6) {
      cleaned = cleaned.replace(/(\d{3})(\d+)/, "$1 $2");
    } else if (cleaned.length > 6) {
      cleaned = cleaned.replace(/(\d{3})(\d{3})(\d+)/, "$1 $2 $3");
    }

    setPhone(cleaned);
  };

  const validatePhone = () => {

    const phoneNumber = phone.replace(/\s/g, "");
    const phoneRegex = /^(0[35789])[0-9]{8}$/;

    if (!phoneRegex.test(phoneNumber)) {
      alert("Số điện thoại không hợp lệ");
      return;
    }

    router.push("/home");
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Đăng nhập</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập số điện thoại"
        keyboardType="numeric"
        value={phone}
        onChangeText={handlePhoneChange}
      />

      <TouchableOpacity style={styles.button} onPress={validatePhone}>
        <Text style={styles.buttonText}>Tiếp tục</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:"center", padding:20, backgroundColor: "#FFFFFF" },
  title:{ fontSize:26, fontWeight:"bold", textAlign:"center", marginBottom:30 },
  input:{ borderWidth:1, padding:12, borderRadius:8, marginBottom:20 },
  button:{ backgroundColor:"#1976D2", padding:15, borderRadius:8 },
  buttonText:{ color:"white", textAlign:"center", fontWeight:"bold" }
});