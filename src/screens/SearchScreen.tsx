import { StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import Input from '../components/Input';

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <View style={styles.container}>
      <Input
        placeholder='Tìm kiếm extension...'
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      <Text style={styles.recentSearch}>TÌM KIẾM GẦN ĐÂY</Text>
    </View>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    paddingLeft: 20,
    paddingRight: 20
  },
  recentSearch: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 8
  }
});