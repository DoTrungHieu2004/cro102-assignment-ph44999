import { Button, Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { FC } from 'react';

import { Extension } from '../variable-types/extension';

interface ExtensionItemProps {
  item: Extension;
  onPress: (item: Extension) => void;
};

const numColumns = 2;
const itemWidth = Dimensions.get('window').width / numColumns - 30;

const ExtensionItem: FC<ExtensionItemProps> = ({ item, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => onPress(item)}
    >
      <Image source={{ uri: item.image }} style={styles.itemImage} resizeMode='contain' />
      <Text style={styles.itemName}>{item.name}</Text>
      <Text style={styles.itemCategory}>{item.category}</Text>
    </TouchableOpacity>
  );
};

export default ExtensionItem;

const styles = StyleSheet.create({
  itemContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
    width: itemWidth,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3
  },
  itemImage: {
    width: 60,
    height: 60,
    marginBottom: 10
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007537',
    textAlign: 'center',
    marginBottom: 5
  },
  itemCategory: {
    fontSize: 12,
    textAlign: 'center'
  }
});