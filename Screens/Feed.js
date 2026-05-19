import { View, FlatList, StyleSheet } from 'react-native';
import CardFeed from '../Components/CardFeed';
import NavBar from '../Components/NavBar';

import { postFeed } from '../Data/data';

export default function Feed() {
  return (
    <View style={styles.container}>
      <FlatList
        data={postFeed}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CardFeed post={item}/>}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
      <NavBar/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6F8',
  },
  listContent: {
    paddingVertical: 12,
  }
});
