import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@expo/ui/community/datetime-picker";
import { useState } from "react";
import Ionicons from "@react-native-vector-icons/ionicons";

export default function DateTimePickerScreen(route: any) {
  const [tuNgay, setTuNgay] = useState<Date>(new Date());
  const [denNgay, setDenNgay] = useState<Date>(new Date());
  const [isShowTuNgay, setIsShowTuNgay] = useState(false);
  const [isShowDenNgay, setisShowDenNgay] = useState(false);
  const formatDisplayDate = (date: Date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };
  const formatDateTimeUTC7 = (date: Date) => {
    if(!date || isNaN(date.getTime()))
    {
        date=new Date();
    }
    const nam  = date.getFullYear();
    const thang = String(date.getMonth() + 1).padStart(2, "0");
    const ngay = String(date.getDate()).padStart(2,"0");
    const gio = String(date.getHours()).padStart(2, "0");
    const phut = String(date.getMinutes()).padStart(2, "0");
    const giay = String(date.getSeconds()).padStart(2, "0");
    return `${nam}-${thang}-${ngay}T${gio}:${phut}:${giay}`
  }
  interface ChonNgayGioModel {
    labelText: string;
    value: Date;
    onPress?: () => void;
    mode?: "date" | "time" | "datetime";
    display: "default" | "spinner" | "calendar" | "clock";
    onChange?: (event: any, selectedDate?: Date) => void;
    isShow: boolean;
  }
  const onChangeTuNgay = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setIsShowTuNgay(false);
    if (event.type === "dismissed" || !selectedDate) return;

    // Đặt về 00:00:00 đầu ngày
    selectedDate.setHours(0, 0, 0, 0);
    setTuNgay(selectedDate);
    console.log(`Từ ngày ${formatDateTimeUTC7(tuNgay)}`);
  };
  const onChangeDenNgay = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setisShowDenNgay(false);
    if (event.type === "dismissed" || !selectedDate) return;

    // Đặt về 00:00:00 đầu ngày
    selectedDate.setHours(23, 59, 59, 999);
    setDenNgay(selectedDate);
   console.log(`Đến ngày ${formatDateTimeUTC7(denNgay)}`);
  };
  function ChonNgayGio(props: ChonNgayGioModel) {
    return (
      <View style={styles.ngayGioContainer}>
        <Text style={styles.labelText}>{props.labelText}</Text>

        <TouchableOpacity style={styles.dateField} onPress={props.onPress}>
          <Text style={styles.dateButtonText}>
            {formatDisplayDate(props.value)}
          </Text>
          <Ionicons
            style={styles.iconDateTime}
            name="calendar-outline"
            size={18}
            color="#1976D2"
          />
        </TouchableOpacity>
        {props.isShow && (
          <DateTimePicker
            value={props.value}
            mode={props.mode}
            display={props.display}
            onChange={props.onChange}
          />
        )}
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <View style={styles.khungChonNgayGio}>
        <ChonNgayGio
          labelText="Từ ngày"
          value={tuNgay}
          onPress={() => setIsShowTuNgay(!isShowTuNgay)}
          mode="date"
          display={Platform.OS == "ios" ? "spinner" : "default"}
          onChange={onChangeTuNgay}
          isShow={isShowTuNgay}
        />
        <ChonNgayGio
          labelText="Đến ngày"
          value={denNgay}
          onPress={() => setisShowDenNgay(!isShowDenNgay)}
          mode="date"
          display={Platform.OS == "ios" ? "spinner" : "default"}
          onChange={onChangeDenNgay}
          isShow={isShowDenNgay}
        />
        
      </View>
      <ChonNgayGio
          labelText="Đến ngày"
          value={denNgay}
          onPress={() => setisShowDenNgay(!isShowDenNgay)}
          mode="date"
          display={Platform.OS == "ios" ? "spinner" : "default"}
          onChange={onChangeDenNgay}
          isShow={isShowDenNgay}
        />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  khungChonNgayGio: {
    flexDirection: "row",
    justifyContent: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 10,
    gap: 10,
  },
  labelText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  ngayGioContainer: {
    flex: 1,
    paddingTop: 10,
    gap: 5,
  },
  dateField: {
    position: "relative",
    flexDirection: "row",
    justifyContent: "center",
    height: 36,
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    borderRadius: 5,
    alignItems: "center",
    // Đổ bóng cho Android 
    elevation: 3,
    // Đổ bóng cho iOS 
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 3

  },
  dateButton: {},
  dateButtonText: {
    flex: 1,
    borderRadius: 5,
  },
  iconDateTime: {
    position: "absolute",
    right: 8,
  },
});
