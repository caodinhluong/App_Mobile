import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons'; // Cài đặt expo install react-native-vector-icons
import { DrawerNavigationProp } from '@react-navigation/drawer';

type RootDrawerParamList = {
  home: undefined;
  login: undefined;
  // thêm các màn khác vào đây
};
function CustomDrawerContent(props:any) {
  const navigation = useNavigation<DrawerNavigationProp<RootDrawerParamList>>();

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.drawerHeader}>
        <Text style={styles.drawerHeaderText}>Menu</Text>
        <TouchableOpacity onPress={() => navigation.closeDrawer()}>
          <Ionicons name="close" size={24} color="black" />
        </TouchableOpacity>
      </View>
      <DrawerItemList {...props} />
      {/* Bạn có thể thêm các mục menu tùy chỉnh khác ở đây */}
      <TouchableOpacity
        style={styles.drawerItem}
        onPress={() => {
          // Xử lý logic đăng xuất
          console.log('Đăng xuất');
          navigation.navigate('login'); // Chuyển đến màn hình đăng nhập
          navigation.closeDrawer();
        }}
      >
        <Text style={styles.drawerItemText}>Đăng xuất</Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  drawerHeader: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 10,
  },
  drawerHeaderText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  drawerItem: {
    padding: 10,
    marginLeft: 10,
  },
  drawerItemText: {
    fontSize: 16,
  },
});

export default CustomDrawerContent;