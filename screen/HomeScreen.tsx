import MaterialIcons from "@react-native-vector-icons/material-icons";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { danhSachMenu } from "../data/menu";
import { useEffect, useMemo, useState } from "react";
import { MenuModel } from "../models/MenuModel";

function MenuControl(props: MenuModel) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={props.onPress}>
      <MaterialIcons name={props.iconName as any} size={50} color="#fff" />
      <Text style={styles.menuText}>{props.text}</Text>
    </TouchableOpacity>
  );
}

export default function HomeScreen(route: any) {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const avatarBasePath = "https://reactnative.dev/img/tiny_logo.png";
  const avatartURL = useMemo(() => {
    return `${avatarBasePath}?v=${new Date().getTime()}`;
  }, [avatarBasePath]);
  const menu = danhSachMenu();
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => {
      clearInterval(timer);
    };
  }, []);
  const formatDateTime = (value: Date | string) => {
    if (!value) return;
    const date = new Date(value);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDay()).padStart(2, "0");
    const hour = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    return `${day}/${month}/${year} ${hour}:${minutes}:${seconds}`;
  };
  const handleOnPressMenu = (item: MenuModel) => {
    Alert.alert(`Bạn vừa click menu ${item.text}`);
  };
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["left", "right", "bottom"]}>
      <View style={styles.container}>
        {/* Khu vực infoContainer */}
        <View style={styles.infoContainer}>
          <View style={styles.imageGroup}>
            <Image
              style={styles.avatarImage}
              source={{
                uri: avatartURL,
              }}
            />
            <Text style={styles.currentTime}>
              {formatDateTime(currentTime.toISOString())}
            </Text>
          </View>

          {/* Khu vực thông tin */}
          <View style={styles.infoContent}>
            <View style={styles.groupText}>
              <Text style={styles.tieuDe}>Họ tên:</Text>
              <Text style={styles.noiDung} numberOfLines={1}>Nguyễn Vũ Kiệt</Text>
            </View>
            <View style={styles.groupText}>
              <Text style={styles.tieuDe}>Bộ phận:</Text>
              <Text style={styles.noiDung }numberOfLines={1}>Công nghệ thông tin</Text>
            </View>
            <View style={styles.groupText}>
              <Text style={styles.tieuDe}>Chức vụ:</Text>
              <Text style={styles.noiDung} numberOfLines={1}>Nhân viên</Text>
            </View>

            <TouchableOpacity style={styles.groupDangXuat}>
              <MaterialIcons name="logout" size={20} color="#fff" />
              <Text style={styles.dangXuatText}>Đăng xuất</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* Khu vực danh sách menu  */}
        <View style={styles.menuContainer}>
          <FlatList
            data={menu}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.columnWrapper}
            renderItem={({ item }) => (
              <MenuControl
                id={item.id}
                iconName={item.iconName}
                text={item.text}
                onPress={() => handleOnPressMenu(item)}
              />
            )}
            contentContainerStyle={{paddingBottom: 100}}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderWidth: 1,
    borderColor: "red",
  },
  imageGroup: {
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  currentTime: {
    fontSize: 14,
    color: '#19a731',
    fontWeight: 'bold'
  },
  menuContainer: {
    flex: 1,
   
  },
  menuItem: {
    width: "49%",

    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1546e7",
    aspectRatio: 1.1,
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 5,
  },
  menuText: {
    fontSize: 20,
    fontStyle: "normal",
    fontWeight: "bold",
    color: "#fff",
  },
  groupDangXuat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#f14671",
    borderRadius: 6,

    // Tự co lại theo kích thước chữ & icon
    alignSelf: "flex-end",

    // Tạo khoảng cách đệm vừa vặn quanh chữ
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 10,
  },
  dangXuatText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  infoContainer: {
    flexDirection: "row",
    gap: 15,
    //justifyContent: 'center',
    //alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    borderRadius: 10,
    margin: 10,
  },
  groupText: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginTop: 5,
    // borderWidth: 1,
    // borderColor: '#ccc',
    gap: 5,
  },
  tieuDe: {
    fontSize: 14,
    color: "#6f1bdd",
    fontWeight: "bold",
  },
  noiDung: {
    fontSize: 14,
    color: "#3413ec",
    fontWeight: "bold",
    flex: 1,
    //flexShrink: 1
  },
  infoContent: {
    flex: 1,
    justifyContent: "center",
    // alignItems: 'center'
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 100,
  },
});
