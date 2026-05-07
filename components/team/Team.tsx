import React from 'react'
import { Text, View, StyleSheet, Image } from 'react-native'
import { EvilIcons, AntDesign, Entypo } from '@expo/vector-icons'

const team =[
  {
    name:'Thomas',
    role:'Neque porro',
    image: require('../../assets/person1.jpg')
  },
  {
    name:'Federica',
    role:'Neque porro',
    image: require('../../assets/person2.jpg')
  },
  {
    name:'Albert',
    role:'Neque porro',
    image: require('../../assets/person3.jpg')
  },
  {
    name:'Patrick',
    role:'Neque porro',
    image: require('../../assets/person4.jpg')
  },
]

const icons =[
  {
    type: EvilIcons,
    name:'sc-facebook'
  },
  {
    type: AntDesign,
    name:'twitter'
  },
  {
    type: AntDesign,
    name:'google-plus'
  },
  {
    type: EvilIcons,
    name:'linkedin'
  }
]

export default function Team() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>OUR TEAM</Text>
      <View style={styles.images}>
        {team.map((item,index)=>(
          <View key={index} style={styles.image}>
            <Image style={styles.img} source={item.image}/>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.para}>{item.role}</Text>
            <View style={styles.icons}>
              {icons.map((icon, i)=>{
                const Icon =icon.type;

                return(
                  <Icon key={i} style={styles.icon} name={icon.name as any} size={24} color='black'/>
                )
              })}
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    backgroundColor:'#898ab8d3',
    paddingTop: 30,
    marginTop: 30
  },
  title:{
    color:'white',
    textAlign:'center',
    fontSize:32,
    marginTop:10,
    fontWeight:'bold'
  },
  images:{
    flexDirection:'row',
    flexWrap:'wrap',
    justifyContent:'space-between',
    alignItems:'center',
    padding:20
  },
  image:{
      width:'48%',
      alignItems:'center',
      marginBottom:45,
      backgroundColor:'white',
      height:350
  },
  img:{
    width: '100%',
    height: 200
  },
  name:{
    color:'green',
    fontSize: 25,
    textAlign:'center',
    padding:10
  },
  para:{
    color:'gray',
    textAlign:'center'
  },
  icons:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    padding:10
  },
  icon:{
    padding: 4
  }
})