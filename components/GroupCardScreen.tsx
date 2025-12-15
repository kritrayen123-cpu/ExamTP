import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function Group() {
  const Students = [
    { id: '1', nom: 'aaa', nbr: '23' },
    { id: '2', nom: 'bbb', nbr: '21' },
    { id: '3', nom: 'ccc', nbr: '14' },
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={Students}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.info}>
              <Text style={styles.name}>{item.nom}</Text>
              <Text style={styles.group}>Nombre : {item.nbr}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  group: {
    color: 'gray',
  },
});
