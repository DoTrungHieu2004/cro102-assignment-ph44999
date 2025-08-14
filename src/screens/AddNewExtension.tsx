import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { addExtensionAction } from '../redux/actions/extensionAction';
import { Extension } from '../variable-types/extension';

const AddNewExtension = ({ navigation }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [releaseYear, setReleaseYear] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');

  const dispatch = useDispatch();

  const handleBack = () => {
    navigation.goBack();
  };

  const handleAdd = () => {
    if (!name || !description || !releaseYear || !image || !category) {
      Alert.alert('Lỗi', 'Phải nhập đầy đủ thông tin');
    } else {
      const objNewItem: Omit<Extension, 'id'> = { name, description, releaseYear: parseInt(releaseYear), image, category };
      dispatch(addExtensionAction(objNewItem));
      navigation.goBack();
    }
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Thêm extension mới</Text>

      <Image
        style={styles.image}
        source={image ? { uri: image } : require('../../assets/images/empty.jpg')}
      />

      <TextInput
        placeholder='Tên'
        value={name}
        onChangeText={setName}
        style={styles.input}
        numberOfLines={1}
      />
      <TextInput
        placeholder='Mô tả'
        value={description}
        onChangeText={setDescription}
        style={styles.input}
        multiline
      />
      <TextInput
        placeholder='Năm ra mắt'
        value={releaseYear}
        onChangeText={setReleaseYear}
        style={styles.input}
        numberOfLines={1}
        keyboardType='number-pad'
      />
      <TextInput
        placeholder='Link ảnh'
        value={image}
        onChangeText={setImage}
        style={styles.input}
        numberOfLines={1}
      />
      <TextInput
        placeholder='Thể loại'
        value={category}
        onChangeText={setCategory}
        style={styles.input}
        numberOfLines={1}
      />

      <TouchableOpacity style={styles.button} onPress={handleAdd}>
        <Text style={styles.btnText}>Lưu dữ liệu</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, { backgroundColor: 'red' }]} onPress={handleBack}>
        <Text style={styles.btnText}>Quay lại</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default AddNewExtension;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
    alignItems: 'center'
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007357'
  },
  image: {
    width: 150,
    height: 150,
    marginTop: 10,
    marginBottom: 10
  },
  input: {
    width: '90%',
    padding: 16,
    marginBottom: 6,
    borderColor: 'black',
    borderWidth: 2,
    borderRadius: 8
  },
  button: {
    width: '90%',
    height: 40,
    marginBottom: 6,
    backgroundColor: '#007357',
    borderRadius: 8,
    elevation: 5,
    justifyContent: 'center',
    alignItems: 'center'
  },
  btnText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold'
  }
});