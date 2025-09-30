import { StyleSheet, Text, View, Image, ScrollView, FlatList, SectionList } from 'react-native';

const Cell = props => {
  const randomNumber = Math.floor(Math.random() * 100 + 50);
  return(
    <View style = {styles.profContainer}>
      <Image
      style = {styles.profImage}
      source={{uri: `https://picsum.photos/${randomNumber}`, width:100, height:100}}/>
      <Text> Hello I am {props.name} </Text>
    </View>
  );
}

const Header = (props) => {
  return(
    <Text style = {styles.header}> {props.name} </Text>
  );
}

const DATA = [
  {
    title:'Profesores',
    data:
    [
    {id:1, name: "Mariana C"},
    {id:2, name: "Mariana I"},
    {id:3, name: "Regina"}
    ]
  },
  {
    title:'Alumnos',
    data:
    [
  {id:4, name: "Zuleyca"},
  {id:5, name: "Elizabeth"},
  {id:6, name: "Yaeko"},
  {id:7, name: "Amparo"},
  {id:8, name: "Monserrath"},
  {id:9, name: "Diana"},
  {id:10, name: "Antolin"},
    ]
  }
]

 //investigar View
export default App = () => {
  return (
    <SectionList
      sections = {DATA}
      renderItem = {({item}) => <Cell name={item.name}/>}
      renderSectionHeader={({section: {title}}) =>
          <Header name={title}/>}
          keyExtractor = {item => item.id}
    />
  );
};

const styles = StyleSheet.create({
  profContainer: {
    flexDirection: 'row',
    padding: 10,
    margin: 10,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 1.41
  },
  profImage: {
    width: 50,
    height: 50,
    borderRadius: 25
  },
  header:{
    fontSize: 24,
    fontWeight: 'bold',
    padding: 10
  }
})