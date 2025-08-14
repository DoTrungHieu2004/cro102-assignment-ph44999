import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity } from 'react-native';
import React, { FC, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import Input from '../components/Input';
import { AuthScreenProps } from '../variable-types/types';

type Props = AuthScreenProps<'Register'>;

const RegisterScreen: FC<Props> = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateUsername = (inputUsername: string) => {
    if (inputUsername.length < 3) {
      setUsernameError('Tên người dùng phải từ 3 ký tự trở lên.');
      return false;
    }
    setUsernameError('');
    return true;
  };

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

  const validateConfirmPassword = (inputCP: string) => {
    if (inputCP !== password) {
      setConfirmPasswordError('Mật khẩu không trùng khớp.');
      return false;
    }
    setConfirmPasswordError('');
    return true;
  };

  const handleRegister = async () => {
    const isUsernameValid = validateUsername(username);
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);
    const isConfirmPasswordValid = validateConfirmPassword(confirmPassword);

    if (!isUsernameValid || !isEmailValid || !isPasswordValid || !isConfirmPasswordValid) {
      return;
    }

    setLoading(true);
    try {
      const emailCheck = await fetch(`http://10.0.2.2:3000/users?email=${email}`);
      const emailCheckData = await emailCheck.json();
      if (emailCheck.ok && emailCheckData.length > 0) {
        setEmailError('Email này đã đăng ký trước rồi.');
        setLoading(false);
        return;
      }

      const newUser = {
        username,
        email,
        password,
        avatar: `https://api.dicebear.com/7.x/pixel-art/png?seed=${username}`
      };

      const response = await fetch(`http://10.0.2.2:3000/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser)
      });
      const registeredUser = await response.json();

      if (response.ok) {
        console.log('Đăng ký thành công:', registeredUser);
        navigation.replace('Login');
      } else {
        console.error('Đăng ký không thành công:', response.status, registeredUser);
        Alert.alert('Lỗi', 'Đăng ký không thành công.');
      }
    } catch (error) {
      console.error('Có lỗi khi đăng ký:', error);
      Alert.alert('Lỗi', 'Có lỗi trong quá trình tạo tài khoản. Hãy thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS ? 'padding' : 'height'}>
      <SafeAreaView style={styles.content}>
        <Image style={styles.logo} source={require('../../assets/images/extension-logo.jpg')} />
        <Text style={styles.title}>Extensions++</Text>
        <Text style={styles.subtitle}>Đăng ký tài khoản</Text>

        <Input
          placeholder='Tên người dùng'
          value={username}
          onChangeText={(text) => {
            setUsername(text);
            setUsernameError('');
          }}
          onBlur={() => validateUsername(username)}
        />
        {usernameError ? <Text style={styles.errorText}>{usernameError}</Text> : null}
        <Input
          placeholder='Email'
          keyboardType='email-address'
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setUsernameError('');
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
        <Input
          placeholder='Nhập lại mật khẩu'
          isPassword
          value={confirmPassword}
          onChangeText={(text) => {
            setConfirmPassword(text);
            setConfirmPasswordError('');
          }}
          onBlur={() => validateConfirmPassword(confirmPassword)}
        />
        {confirmPasswordError ? <Text style={styles.errorText}>{confirmPasswordError}</Text> : null}

        <TouchableOpacity style={[styles.button, { backgroundColor: '#007537'} ]} onPress={handleRegister} disabled={loading}>
          {loading ? (
            <ActivityIndicator color='#fff' />
          ) : (
            <Text style={styles.buttonText}>Đăng ký</Text>
          )}
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#333333ff' }]}
          onPress={() => navigation.replace('Login')}
        >
          <Text style={styles.buttonText}>Quay về đăng nhập</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;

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
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 40,
    borderRadius: 8,
    marginBottom: 10
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
});