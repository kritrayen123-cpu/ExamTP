import { View, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Button
        title="Page Students"
        onPress={() => navigation.navigate('Student')}
      />
      <View style={styles.space} />
      <Button
        title="Page Groups"
        onPress={() => navigation.navigate('Group')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  space: {
    height: 20,
  },
});
