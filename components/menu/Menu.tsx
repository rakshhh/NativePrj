import React, { useState } from 'react'
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native'
import { Entypo , Feather} from '@expo/vector-icons'
import { TextInput } from 'react-native'

const menuItem = ['Home', 'About', 'services', 'Team', 'Gallery', 'Contact']

export default function Menu() {
  const [open, setOpen] = useState(false)
  return (
    <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={()=>{setOpen(!open)}}>
            <Text>
              <Entypo name="menu" size={50} color="black" />
            </Text>
          </TouchableOpacity>
          <View style={styles.input}>
            <TextInput placeholder='Type Text here'/>
            <Text style={{padding: 12}}>
            <Feather name="search" size={20} color="black" />
            </Text>
        </View>
        </View>
        {open && (
          <View style={styles.menu}>
            {menuItem.map((item,index)=>(
              <TouchableOpacity key={index}>
                <Text style={styles.menutext}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    marginTop: 12,
    backgroundColor:'white',
    position:'relative',
    zIndex:999

  },
  header:{
    padding:12, 
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center'
  },
  menu:{
    position:'absolute',
    top:75,
    left:0,
    right:0,
    backgroundColor:'white',
    alignItems:'center',
    paddingVertical:20,
    elevation:10,
    zIndex:999
  },
  menutext:{
    width:'55%',
    paddingVertical:20,
    fontSize:25,
    fontWeight:'bold',
    color:'#9b98b8'
  },
  input:{
    flexDirection:'row',
    alignItems:'center',
    paddingHorizontal: 10,
    borderBottomWidth:1,
    borderColor:'gray'
  }
})