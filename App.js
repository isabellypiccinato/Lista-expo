
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { TextInput } from 'react-native-web';
import { useState } from 'react';

export default function App() {

  const [tarefas,setTarefas] = useState([
    {id:"1",titulo:"Aprender Git"},
    {id:"2",titulo:"Aprender fazer commit"},
    {id:"3",titulo:"Aprender utilizar o GitHub"},
    {id:"4",titulo:"Criar um novo commit"},
  ])

  const[novaTarefa,setnovaTarefa] = useState('');

  function addTarefa(){

    const task = [{
      id: String(Date.now()),
      titulo : novaTarefa
    }]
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
      value={novaTarefa}
      onChangeText={ (texto)=> setnovaTarefa(texto) }
      placeholder="Digite uma tarefa"
      textAlign='center'
      />

     
<TouchableOpacity style ={styles.btnAdicionar}><Text>Adicionar Tarefa</Text></TouchableOpacity>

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
