import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ActivityIndicator, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { AppStackParamList, AuthStackParamList, RootStackParamList } from '../variable-types/types';
import BottomTabNavigator from './BottomTabNavigator';
import { AppDispatch, RootState } from '../redux/store/store';
import { setInitialAuth } from '../redux/reducers/authReducer';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ExtensionDetailScreen from '../screens/ExtensionDetailScreen';
import CategoryScreen from '../screens/CategoryScreen';
import AddNewExtension from '../screens/AddNewExtension';
import EditExtension from '../screens/EditExtension';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const AppStack = createNativeStackNavigator<AppStackParamList>();

const AuthStackNavigator = () => {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name='Login' component={LoginScreen} />
      <AuthStack.Screen name='Register' component={RegisterScreen} />
    </AuthStack.Navigator>
  );
};

const AppStackNavigator = () => {
  return (
    <AppStack.Navigator screenOptions={{ headerShown: false }}>
      <AppStack.Screen name='HomeTabs' component={BottomTabNavigator} />
      <AppStack.Screen name="ExtensionDetail" component={ExtensionDetailScreen} />
      <AppStack.Screen name='Category' component={CategoryScreen} />
      <AppStack.Screen name='AddNewExtension' component={AddNewExtension} />
      <AppStack.Screen name='EditExtension' component={EditExtension} />
    </AppStack.Navigator>
  );
};

const RootStack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const { isAuthenticated, isLoading } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const userJSON = await AsyncStorage.getItem('user');
        const user = userJSON ? JSON.parse(userJSON) : null;
        dispatch(setInitialAuth(user));
      } catch (error) {
        console.error("Failed to check auth status from AsyncStorage", error);
        dispatch(setInitialAuth(null));
      }
    };

    checkAuthStatus();
  }, [dispatch]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size='large' color='#0000ff' />
      </View>
    );
  };

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <RootStack.Screen name='AppStack' component={AppStackNavigator} />
        ) : (
          <RootStack.Screen name='AuthStack' component={AuthStackNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;