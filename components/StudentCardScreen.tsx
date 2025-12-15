import { View, Text, FlatList, StyleSheet, Image } from 'react-native';

export default function Student() {
  const Students = [
    { id: '1', nom: 'aaa', prenom: 'aaa', photo: require('../assets/student2.png'), group: '1' },
    { id: '2', nom: 'bbb', prenom: 'aaa', photo: require('../assets/student2.png'), group: '1' },
    { id: '3', nom: 'ccc', prenom: 'aaa', photo: require('../assets/student2.png'), group: '1' },
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={Students}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={item.photo} style={styles.photo} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.nom} {item.prenom}</Text>
              <Text style={styles.group}>Groupe : {item.group}</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  photo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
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
