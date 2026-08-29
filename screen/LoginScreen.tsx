import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableWithoutFeedback,
  Keyboard,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { dataLanguage } from "../data/dataLanguage";
import { useEffect, useState } from "react";
import { Dropdown } from "react-native-element-dropdown";
import MaterialIcons from "@react-native-vector-icons/material-icons";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default function LoginScreen({ navigation }: any) {
  const lstNgonNgu = dataLanguage();
  const [selectedNgonNgu, setSelectedNgonNgu] = useState<string>("vi");
  const [tenDN, setTenDN] = useState<string>("");
  const [matKhau, setMatKhau] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isRemember, setIsRemember] = useState<boolean>(false);
  useEffect(() => {
    // console.log(ngonNgu);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["bottom", "left", "right"]}>
      <KeyboardAwareScrollView
        style={{ flex: 1, backgroundColor: "#F4F6F8" }}
        contentContainerStyle={styles.scrollContent}
        enableOnAndroid={true}
        extraScrollHeight={Platform.OS === "android" ? 80 : 30}
        extraHeight={Platform.OS === "android" ? 60 : 20}
        keyboardShouldPersistTaps="handled"
        enableAutomaticScroll={true}
        enableResetScrollToCoords={false}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            {/* Khu vực ngôn ngữ */}
            <View style={styles.languageContainer}>
              <Dropdown
                data={lstNgonNgu}
                labelField="label"
                valueField="value"
                value={selectedNgonNgu}
                onChange={(item) => setSelectedNgonNgu(item.value)}
                style={styles.styleDropDown}
              />
            </View>
            {/* Khu vực logo */}
            <View style={styles.logoContainer}>
              {/* Logo */}
              <Image
                style={styles.imgLogo}
                source={require("../assets/icon.png")}
              />
              {/* Tên ứng dụng */}
              <Text style={styles.tenUngDung}>QUẢN LÝ KHÁCH</Text>
            </View>
            {/* Tiêu đề trang */}
            <Text style={styles.tieuDe}>Đăng nhập</Text>
            <View style={styles.tenDNContainer}>
              <Text style={styles.tieuDeDangNhap}>Tên đăng nhập:</Text>
              <TextInput
                style={styles.input}
                placeholder="Tên đăng nhập"
                value={tenDN}
                onChangeText={(value) => setTenDN(value)}
                autoCapitalize="none"
              />
            </View>

            {/* Khu vực mật khẩu */}

            <View style={styles.passwordContainer}>
              <Text style={styles.tieuDeDangNhap}>Mật khẩu</Text>
              <View style={styles.matKhau}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Mật khẩu"
                  secureTextEntry={!showPassword}
                  value={matKhau}
                  onChangeText={(value) => setMatKhau(value)}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <MaterialIcons
                    name={showPassword ? "visibility" : "visibility-off"}
                    size={22}
                    color="#666"
                  />
                </TouchableOpacity>
              </View>
            </View>
            {/* Khu vực ghi nhớ mật khẩu  */}
            <View style={styles.rememberContainer}>
              <TouchableOpacity
                style={styles.itemRemember}
                onPress={() => setIsRemember(!isRemember)}
              >
                <MaterialIcons
                  name={isRemember ? "check-box" : "check-box-outline-blank"}
                  size={28}
                  color="#0a89bb"
                />
                <Text style={styles.textRemember}>Ghi nhớ đăng nhập</Text>
              </TouchableOpacity>
            </View>
            {/* Nút Đăng nhập tối ưu */}
            <View style={styles.dangNhapContainer}>
              <TouchableOpacity style={styles.nutDangNhap} activeOpacity={0.8}>
                <MaterialIcons name="login" size={24} color="#FFF" />
                <Text style={styles.textDangNhap}>Đăng nhập</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "red",
  },
  dangNhapContainer: {
    paddingHorizontal: 10,
    marginTop: 20,
  },
  scrollContent: {
    // flexGrow: 1,
    // paddingBottom: 20,
  },
  nutDangNhap: {
    flexDirection: "row",
    backgroundColor: "#1971e6", // Màu xanh khớp với tiêu đề "Đăng nhập"
    borderRadius: 8,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    shadowColor: "#1971e6", // Tạo hiệu ứng đổ bóng nhẹ (iOS)
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3, // Tạo hiệu ứng đổ bóng nhẹ (Android)
  },
  textDangNhap: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  tenDNContainer: {
    flexDirection: "column",
    paddingHorizontal: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#CCCCCC",
    backgroundColor: "white",
    borderRadius: 8,
    marginTop: 5,
    height: 50,
    fontSize: 15,
  },
  tieuDeDangNhap: {
    fontSize: 15,
    color: "#126de4",
    fontWeight: "bold",
    marginTop: 5,
    marginBottom: 5,
  },
  matKhau: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 8,
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 5,
  },
  passwordContainer: {
    flexDirection: "column",
    paddingHorizontal: 10,
  },
  rememberContainer: {
    flexDirection: "row",
    paddingHorizontal: 10,
    alignItems: "center",
    gap: 8,
    paddingTop: 6,
  },
  itemRemember: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  textRemember: {
    fontSize: 15,

    fontWeight: "bold",
    color: "#2013d3",
  },
  logoContainer: {
    alignItems: "center",
    marginTop: 50,
  },
  imgLogo: {
    width: 100,
    height: 100,
    borderRadius: 100,
  },
  tenUngDung: {
    fontWeight: "bold",
    color: "#df17b3",
    fontSize: 20,
    paddingTop: 20,
  },
  tieuDe: {
    fontWeight: "bold",
    color: "#1971e6",
    fontSize: 20,
    paddingTop: 20,
    alignSelf: "center",
    marginBottom: 40,
  },
  languageContainer: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 999,
  },
  styleDropDown: {
    width: 145,
    height: 38,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#DDD",
    backgroundColor: "#FFF",
    paddingHorizontal: 12,
  },
  passwordInput: {
    flex: 1,
    fontSize: 15,
  },

  contentContainer: {},
});
