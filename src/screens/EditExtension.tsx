import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../variable-types/types';
import axios from 'axios';
import { Extension } from '../variable-types/extension';
import { useDispatch } from 'react-redux';
import { editExtensionAction } from '../redux/actions/extensionAction';

type Props = NativeStackScreenProps<AppStackParamList, 'EditExtension'>;

const EditExtension = ({ route, navigation }) => {
  const { extensionId } = route.params;
  const dispatch = useDispatch();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [releaseYear, setReleaseYear] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');

  const handleBack = () => {
    navigation.goBack();
  };

  const handleEdit = () => {
    const objEditItem = {
      name: name,
      description: description,
      releaseYear: releaseYear,
      image: image,
      category: category
    };
    dispatch(editExtensionAction(extensionId, objEditItem));
    navigation.goBack();
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [extensionResponse] = await Promise.all([
          axios.get<Extension>(`http://10.0.2.2:3000/extensions/${extensionId}`)
        ]);

        const extensionData = extensionResponse.data;

        // Set form fields with existing data
        setName(extensionData.name);
        setDescription(extensionData.description);
        setReleaseYear(String(extensionData.releaseYear));
        setImage(extensionData.image);
        setCategory(extensionData.category);
      } catch (error) {
        console.error('Failed to fetch data:', error);
        navigation.goBack();
      }
    };
    fetchData();
  }, [extensionId, navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Sửa thông tin extension</Text>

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

      <TouchableOpacity style={styles.button} onPress={handleEdit}>
        <Text style={styles.btnText}>Lưu dữ liệu</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, { backgroundColor: 'red' }]} onPress={handleBack}>
        <Text style={styles.btnText}>Quay lại</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default EditExtension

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