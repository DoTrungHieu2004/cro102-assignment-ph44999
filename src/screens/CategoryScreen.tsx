import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { FC, useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { AppStackParamList } from '../variable-types/types';
import { Extension } from '../variable-types/extension';
import ExtensionItem from '../components/ExtensionItem';
import axios from 'axios';

type Props = NativeStackScreenProps<AppStackParamList, 'Category'>;

const numColumns = 2;

const CategoryScreen: FC<Props> = ({ route, navigation }) => {
  const { categoryName } = route.params;
  const [extensions, setExtensions] = useState<Extension[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleItemPress = (item: Extension) => {
    navigation.navigate('ExtensionDetail', { extensionId: item.id });
  };

  useEffect(() => {
    const fetchExtensionsByCategory = async () => {
      try {
        const response = await axios.get(`http://10.0.2.2:3000/extensions?category=${categoryName}`);
        const data: Extension[] = await response.data;
        setExtensions(data);
      } catch (error) {
        console.error('Lỗi hiển thị dữ liệu:', error);
        setError(`Lỗi hiển thị dữ liệu cho thể loại ${categoryName}: ${error.message}`);
      }
    };

    fetchExtensionsByCategory();
  }, [categoryName]);

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView>
      <View style={styles.toolbar}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Image style={styles.backIcon} source={require('../../assets/images/back.png')} />
        </TouchableOpacity>
        <Text style={styles.title}>Extension {categoryName}</Text>
      </View>
      <FlatList
        data={extensions}
        renderItem={({ item }) => (
          <ExtensionItem item={item} onPress={handleItemPress} />
        )}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.flatListContent}
        ListEmptyComponent={<Text style={styles.emptyListText}>Không có extension nào trong thể loại này.</Text>}
      />
    </SafeAreaView>
  );
};

export default CategoryScreen;

const styles = StyleSheet.create({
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
  row: {
    flex: 1,
    justifyContent: 'space-around',
    marginBottom: 10
  },
  flatListContent: { paddingBottom: 20 },
  emptyListText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 18,
    color: '#666',
  }
});