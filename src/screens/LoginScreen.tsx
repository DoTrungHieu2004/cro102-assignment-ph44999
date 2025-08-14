import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { FC, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useDispatch } from 'react-redux';

import Input from '../components/Input';
import { AuthScreenProps } from '../variable-types/types';
import { AppDispatch } from '../redux/store/store';
import { loginSuccess, setLoading as setLoadingGlobal } from '../redux/reducers/authReducer';

interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
};

type Props = AuthScreenProps<'Login'>;

const LoginScreen: FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch<AppDispatch>();

  const validateEmail = (inputEmail: string) => {
    if (!inputEmail.includes('@') || !inputEmail.includes('.')) {
      setEmailError('Sai định dạng email.');
      return false;
    }
    setEmailError('');
    return true;
  };

  const validatePassword = (inputPassword: string) => {
    if (inputPassword.length < 6) {
      setPasswordError('Mật khẩu phải từ 6 ký tự trở lên.');
      return false;
    }
    if (!/[A-Z]/.test(inputPassword)) {
      setPasswordError('Mật khẩu phải có 1 ký tự chữ in hoa.');
      return false;
    }
    if (!/\d/.test(inputPassword)) {
      setPasswordError('Mật khẩu phải có 1 ký tự số.');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const handleLogin = async () => {
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);

    if (!isEmailValid || !isPasswordValid) {
      return; // Dừng lại nếu validate thất bại
    }

    setLoading(true);
    dispatch(setLoadingGlobal(true));
    try {
      const response = await axios.get(`http://10.0.2.2:3000/users?email=${email}&password=${password}`);
      const data: User[] = await response.data;

      if (response.status === 200 && data.length > 0) {
        const user = data[0];
        console.log('Đăng nhập thành công!', user);
        Alert.alert('Đăng nhập thành công', `Chào mừng quay trở lại, ${user.username}`);

        if (rememberMe) {
          await AsyncStorage.setItem('user', JSON.stringify('user'));
        } else {
          await AsyncStorage.removeItem('user');
        }

        dispatch(loginSuccess(user));
      } else {
        Alert.alert('Đăng nhập thất bại', 'Sai email hoặc mật khẩu. Vui lòng thử lại.');
      }
    } catch (error) {
      console.error('Lỗi khi đăng nhập:', error);
      Alert.alert('Lỗi', 'Có lỗi khi đăng nhập');
    } finally {
      setLoading(false);
      dispatch(setLoadingGlobal(false));
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS ? 'padding' : 'height'}>
      <SafeAreaView style={styles.content}>
        <Image style={styles.logo} source={require('../../assets/images/extension-logo.jpg')} />
        <Text style={styles.title}>Extensions++</Text>
        <Text style={styles.subtitle}>Đăng nhập để tiếp tục</Text>

        <Input
          placeholder='Email'
          keyboardType='email-address'
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setEmailError('');
          }}
          onBlur={() => validateEmail(email)}
        />
        {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
        <Input
          placeholder='Mật khẩu'
          isPassword
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setPasswordError('');
          }}
          onBlur={() => validatePassword(password)}
        />
        {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

        <TouchableOpacity
          style={styles.checkboxContainer}
          onPress={() => setRememberMe(!rememberMe)}
        >
          <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
            {rememberMe && <Text style={styles.checkboxCheckmark}>✓</Text>}
          </View>
          <Text style={styles.checkboxLabel}>Nhớ thông tin của tôi</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} disabled={loading}>
          {loading ? (
            <ActivityIndicator color='#fff' />
          ) : (
            <Text style={styles.buttonText}>Đăng nhập</Text>
          )}
        </TouchableOpacity>

        <Text
          style={styles.registerLink}
          onPress={() => navigation.navigate('Register')}
        >
          Không có tài khoản? Đâng ký
        </Text>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff'
  },
  content: {
    padding: 16,
    alignItems: 'center',
    width: '100%'
  },
  logo: {
    width: 80,
    height: 80
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007537',
    marginTop: 20,
    marginBottom: 20
  },
  errorText: {
    color: 'red',
    alignSelf: 'flex-start',
    marginLeft: 5,
    marginBottom: 10,
    fontSize: 12
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 20
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    marginTop: 10,
    marginBottom: 20,
    alignItems: 'center'
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#007537',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    backgroundColor: '#fff'
  },
  checkboxChecked: {
    backgroundColor: '#007537',
    borderColor: '#007537'
  },
  checkboxCheckmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold'
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#555'
  },
  loginBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 40,
    backgroundColor: '#007537',
    borderRadius: 8,
    marginBottom: 40
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  registerLink: {
    color: '#009245',
    fontSize: 14,
    textDecorationLine: 'underline'
  }
});