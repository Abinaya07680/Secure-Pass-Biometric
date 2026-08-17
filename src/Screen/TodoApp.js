import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [editingIndex, setEditingIndex] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem('todos')
      .then(data => {
        if (data) {
          setTodos(JSON.parse(data));
        }
      })
      .catch(error => {
        console.log('Error retrieving data:', error);
      });
  }, []);

  const handleAddTodo = () => {
    if (text.trim()) {
      if (editingIndex !== null) {
        // Editing an existing todo
        const updatedTodos = [...todos];
        updatedTodos[editingIndex] = text;
        setTodos(updatedTodos);
        setEditingIndex(null);
      } else {
        // Adding a new todo
        setTodos([...todos, text]);
      }
      setText('');
      AsyncStorage.setItem('todos', JSON.stringify([...todos, text])).catch(
        error => {
          console.log('Error saving data:', error);
        },
      );
    }
  };

  const handleEditTodo = index => {
    setText(todos[index]);
    setEditingIndex(index);
  };

  const handleDeleteTodo = index => {
    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to delete this todo?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: () => {
            const updatedTodos = todos.filter((todo, i) => i !== index);
            setTodos(updatedTodos);
            AsyncStorage.setItem('todos', JSON.stringify(updatedTodos)).catch(
              error => {
                console.log('Error saving data:', error);
              },
            );
          },
          style: 'destructive',
        },
      ],
      {cancelable: false},
    );
  };

  const renderItem = ({item, index}) => (
    <View style={styles.todoItem}>
      <Text style={styles.todoText}>{item}</Text>
      <TouchableOpacity
        style={styles.editButton}
        onPress={() => handleEditTodo(index)}>
        <Text>Edit</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteTodo(index)}>
        <Text>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Enter todo item"
        style={styles.input}
      />
      <TouchableOpacity style={styles.addButton} onPress={handleAddTodo}>
        <Text style={{fontWeight: 'bold', color: 'black'}}>Add Your Task</Text>
      </TouchableOpacity>
      <FlatList
        data={todos}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        style={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  addButton: {
    backgroundColor: 'pink',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
    width: '70%',
    alignItems: 'center',
  },
  list: {
    width: '100%',
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  todoText: {
    flex: 1,
  },
  editButton: {
    marginLeft: 10,
  },
  deleteButton: {
    marginLeft: 10,
  },
});

export default TodoApp;
