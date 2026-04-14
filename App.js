
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { TextInput } from 'react-native-web';
import { useState } from 'react';

export default function App() {

  const[task,setTask] = useState("");

  const [tarefas,setTarefas] = useState([
    {id:"1",titulo:"Aprender Git"},
    {id:"2",titulo:"Aprender fazer commit"},
    {id:"3",titulo:"Aprender utilizar o GitHub"},
    
  ])

  

  function addTarefas(){

    const novaTarefa = {
      id: String(Date.now()),
      titulo : task
    };

    setTarefas([...tarefas,novaTarefa]);
    setTask("")
   
  }
 
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de tarefas</Text>
      <FlatList 
      data={tarefas}
      keyExtractor={(item)=>item.id}
      renderItem={({item})=>(
         <Text style={styles.item}>{item.titulo}</Text>
      )}
      />

      <TextInput
      style={styles.input}
      value={task}
      onChangeText={ (texto)=> setTask(texto) }
      placeholder="Digite uma tarefa"
      textAlign='center'
      />

     
<TouchableOpacity onPress={addTarefas} style ={styles.btnAdicionar}><Text>Adicionar Tarefa</Text></TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'blue',
  
  },
  titulo:{
    fontSize:40,
    color:'white'
  },
  item:{
    padding:15,
    marginTop:10,
    backgroundColor: 'white',
    borderRadius:5
  },
  btnAdicionar:{
    width:"90%",
    backgroundColor:"pink",
    margin:15,
    height:40,
    borderRadius:5,
    justifyContent:'center',
    alignItems:'center'
  },
  input: {
    borderWidth: 1,
    width:"90%",
    margin:15,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: 'white',
    textAlign: 'center',
  },

  
});
