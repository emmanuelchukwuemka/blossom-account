import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';

export default function Category() {
  const [todo, setTodo] = useState('');

  const handleAdd = () => {
    if (todo.trim()) {
      Alert.alert('Todo Added', `"${todo}"`);
      setTodo('');
    } else {
      Alert.alert('Error', 'Please enter a todo');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>New TodoXXX:</Text>
      <TextInput
        value={todo}
        onChangeText={setTodo}
        placeholder="Enter todo"
        style={styles.input}
      />
      <Button title="Add Todo" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { fontSize: 18, marginBottom: 10 },
  input: {
    borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 20, borderRadius: 5
  },
});
