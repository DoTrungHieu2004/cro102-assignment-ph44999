import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import React, { FC } from 'react';

import { HomeTabScreenProps } from '../variable-types/types';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../redux/store/store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { logout } from '../redux/reducers/authReducer';

type Props = HomeTabScreenProps<'Me'>;

const MyProfileScreen: FC<Props> = () => {
  const dispatch = useDispatch<AppDispatch>();

  const handleLogout = async () => {
    Alert.alert(
      'Đăng xuất',
      'Bạn chắc chắn có muốn đăng xuất không?',
      [
        {
          text: 'Không',
          style: 'cancel'
        },
        {
          text: 'Có',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('user');
              console.log('Thông tin xác thực người dùng đã được xóa khỏi AsyncStorage.');
              dispatch(logout());
            } catch (error) {
              console.error('Lỗi khi đăng xuất:', error);
              Alert.alert('Lỗi', 'Không thể đăng xuất được. Hãy thử lại sau.');
            }
          }
        }
      ]
    );
  };
  
  return (
    <View style={styles.container}>
      <View style={styles.infoContainer}>
        <Image style={styles.avatar} />
        <View style={styles.userAndEmail}>
          <Text style={styles.username}>Tên người dùng</Text>
          <Text style={styles.email}>email ở đây</Text>
        </View>
      </View>

      <Text style={styles.logout} onPress={handleLogout}>Đăng xuất</Text>
    </View>
  );
};

export default MyProfileScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    paddingLeft: 10,
    paddingRight: 10
  },
  infoContainer: {
    width: '100%',
    flexDirection: 'row',
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'black'
  },
  userAndEmail: {
    marginLeft: 10,
    marginRight: 10,
    justifyContent: 'center'
  },
  avatar: {
    width: 60,
    height: 60,
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 50
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007537'
  },
  email: {
    fontSize: 14,
    color: 'gray'
  },
  logout: {
    color: 'red',
    fontSize: 14
  }
});