import { StyleSheet, TextInput, TextInputProps, TouchableOpacity, View } from 'react-native';
import React, { FC, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

interface CustomTextInputProps extends TextInputProps {
  isPassword?: boolean;
  value: string;
  onChangeText: (text: string) => void;
};

const Input: FC<CustomTextInputProps> = ({
  isPassword = false,
  value,
  onChangeText,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(true);
  const toggleShowPassword = () => setShowPassword(!showPassword);

  return (
    <View style={[styles.container, isFocused && styles.focusedContainer]}>
      <TextInput
        style={styles.input}
        onFocus={handleFocus}
        onBlur={handleBlur}
        secureTextEntry={isPassword && !showPassword}
        value={value}
        onChangeText={onChangeText}
        {...rest}
      />
      {isPassword && (
        <TouchableOpacity onPress={toggleShowPassword} style={styles.iconContainer}>
          <Ionicons
            name={showPassword ? 'eye-off' : 'eye'}
            size={24}
            color='gray'
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Input;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16
  },
  focusedContainer: { borderColor: '#009245' },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16
  },
  iconContainer: { paddingLeft: 10 }
});