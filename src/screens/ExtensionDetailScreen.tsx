import { Button, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';

import { clearCurrentExtension, viewExtension } from '../redux/reducers/extensionReducer';
import { useFocusEffect } from '@react-navigation/native';
import axios from 'axios';
import { Extension } from '../variable-types/extension';

const ExtensionDetailScreen = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const [extension, setExtension] = useState<Extension | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { extensionId } = route.params;

  const handleBack = () => {
    navigation.goBack();
  };

  const handleCategoryPress = (categoryName: string) => {
    navigation.navigate('Category', { categoryName });
  };

  const handleEdit = () => {
    navigation.navigate('EditExtension', { extensionId });
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', () => {
      dispatch(clearCurrentExtension());
    });
    return unsubscribe;
  }, [navigation, route]);

  useFocusEffect(
    useCallback(() => {
      let isMounted = true;

      const fetchDetails = async () => {
        try {
          const response = await axios.get<Extension>(`http://10.0.2.2:3000/extensions/${extensionId}`);
          if (isMounted) {
            setExtension(response.data);
            dispatch(viewExtension(response.data));
          }
        } catch (error) {
          if (axios.isAxiosError(error) && error.response?.status === 404) {
            setError('Không lấy được thông tin extension.');
          } else {
            setError(`Không tải được thông tin extension: ${error.message}. json-server có đang chạy không?`);
          }
        }
      };

      fetchDetails();

      return () => {
        isMounted = false;
        dispatch(clearCurrentExtension());
      };
    },[extensionId, dispatch])
  );

  if (!extension) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Không tìm được thông tin của extension này.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.toolbar}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Image style={styles.backIcon} source={require('../../assets/images/back.png')} />
        </TouchableOpacity>
        <Text style={styles.title}>{extension?.name}</Text>
      </View>

      <Image style={styles.image} source={{ uri: extension.image }} />
      
      <View style={styles.content}>
        <Text style={[styles.title, { fontSize: 20, color: 'black' }]}>Mô tả</Text>
        <View style={styles.divider} />
        <Text style={styles.description}>{extension.description}</Text>

        <Text style={[styles.title, { fontSize: 20, color: 'black' }]}>Năm ra mắt</Text>
        <View style={styles.divider} />
        <Text style={styles.description}>{extension.releaseYear}</Text>

        <TouchableOpacity style={styles.categoryBadge} onPress={() => handleCategoryPress(extension.category)}>
          <Text style={styles.categoryText}>{extension.category}</Text>
        </TouchableOpacity>

        <Button title='Sửa thông tin' onPress={handleEdit} />
      </View>
    </SafeAreaView>
  );
};

export default ExtensionDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  toolbar: {
    width: '100%',
    padding: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    elevation: 5
  },
  backButton: {
    backgroundColor: '#cbcbcbff',
    width: 36,
    height: 36,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center'
  },
  backIcon: {
    width: 24,
    height: 24
  },
  title: {
    color: '#007537',
    fontSize: 16,
    fontWeight: 'bold',
  },
  image: {
    width: 250,
    height: 250,
    marginBottom: 10,
    marginTop: 10,
    alignSelf: 'center'
  },
  description: {
    fontSize: 16,
    marginTop: 8,
    marginBottom: 8
  },
  content: {
    paddingLeft: 10,
    paddingRight: 10,
    justifyContent: 'center'
  },
  categoryBadge: {
    width: '50%',
    backgroundColor: '#007537',
    marginTop: 8,
    marginBottom: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    overflow: 'hidden',
    alignSelf: 'center'
  },
  categoryText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center'
  },
  divider: {
    width: '100%',
    height: 2,
    backgroundColor: '#007537'
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
  },
});