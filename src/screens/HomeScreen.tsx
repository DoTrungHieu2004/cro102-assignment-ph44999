import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { FC, useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import { HomeTabScreenProps } from '../variable-types/types';
import { Extension } from '../variable-types/extension';
import ExtensionItem from '../components/ExtensionItem';
import { renderListAction } from '../redux/actions/extensionAction';
import { viewExtension } from '../redux/reducers/extensionReducer';

type Props = HomeTabScreenProps<'Home'>;

const numColumns = 2;

const HomeScreen: FC<Props> = ({ navigation }) => {
  const extensions = useSelector((state: any) => state.extension.extensionList);
  const dispatch = useDispatch();

  const handleItemPress = (item: Extension) => {
    dispatch(viewExtension(item));
    navigation.navigate('ExtensionDetail', { extensionId: item.id });
  };

  const handleAddNav = () => {
    navigation.navigate('AddNewExtension');
  };

  useEffect(() => {
    dispatch(renderListAction());
  }, [dispatch]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.toolbar}>
        <Text style={styles.title}>Chào mừng đến với Extension!</Text>
        <TouchableOpacity style={styles.favButton}>
          <Image style={styles.favIcon} source={require('../../assets/images/favorite.png')} />
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.button} onPress={handleAddNav}>
        <Text style={styles.buttonText}>Thêm extension mới</Text>
      </TouchableOpacity>
      <FlatList
        data={extensions}
        renderItem={({ item }) => (
          <ExtensionItem item={item} onPress={handleItemPress} />
        )}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.flatListContent}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  toolbar: {
    width: '100%',
    padding: 10,
    justifyContent: 'space-around',
    alignItems: 'center',
    flexDirection: 'row',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black'
  },
  favButton: {
    backgroundColor: '#cbcbcbff',
    width: 36,
    height: 36,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center'
  },
  favIcon: {
    width: 24,
    height: 24
  },
  button: {
    width: '90%',
    height: 40,
    margin: 10,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#007537',
    borderRadius: 8,
    elevation: 5
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  flatListContent: { paddingBottom: 20 },
  row: {
    flex: 1,
    justifyContent: 'space-around',
    marginBottom: 10
  }
});