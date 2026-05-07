import React from 'react'
import  Entypo from '@expo/vector-icons/Entypo'
import { AntDesign } from '@expo/vector-icons'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

const socialIcons = [
  {
    type: 'entypo' , 
    name:'facebook'
  },
  {
    type: 'entypo' , 
    name:'twitter-with-circle'
  },
  {
    type: 'ant' , 
    name:'google-plus'
  },
  {
    type: 'entypo' , 
    name:'linkedin-with-circle'
  }
]

const pages = ['signup', 'signin','info@example.com'];


export default function Header() {
  return (
    <View>
        <View style={styles.container}>
          <View style={styles.Header}>
            {socialIcons.map((icon, index)=>icon.type === 'ant' ? (
              <AntDesign key={index} name={icon.name as any } size={24} color='white'/>
            ):(
              <Entypo key={index} name={icon.name as any} size={24} color='white' />
            )
            )}
          </View>
          <Text style={styles.Text}>Trendy Designs</Text>
          <View style={styles.pages}>
            {pages.map((item, index)=>(
              <TouchableOpacity>
                <Text style={styles.pagetext}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        </View>
  )
}

const styles = StyleSheet.create({
  container:{
    backgroundColor:'black',
    paddingTop: 60,
    paddingBottom:30,
    paddingHorizontal:15,
    width:'100%'
  },
  Header:{
    flexDirection:"row",
    justifyContent:'center',
    gap: 30,
    alignItems:"center",
    marginBottom:25
  }, 
  Text:{
    color:'white',
    fontWeight:'bold',
    textAlign:'center',
    letterSpacing:2,
    marginBottom:35
  },
  pages:{
    flexDirection:'row',
    justifyContent:'center',
    gap:28,
    alignItems:'center',
  },
  pagetext:{
    color:'white',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  }
})