import React, { useContext } from 'react';
import { View, Text, Button } from 'react-native';
import { BookContext } from '../context/BookContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Catalog'>;
};

export default function BookListScreen({ navigation }: Props) {
  const context = useContext(BookContext);
  if (!context) return null;

  return (
    <View style={{ padding: 20 }}>
      {context.state.books.map((book) => (
        <View key={book.id} style={{ marginBottom: 15 }}>
          <Text style={{ fontSize: 18 }}>{book.title}</Text>
          <Button
            title="View Details"
            onPress={() =>
              navigation.navigate('Details', { bookId: book.id })
            }
          />
        </View>
      ))}
    </View>
  );
}