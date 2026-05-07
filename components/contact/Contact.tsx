import React from 'react'
import { TextInput, View,StyleSheet, Text, TouchableOpacity } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function ContactUs() {
  return (
    <View style={styles.container}>
        <Text style={styles.title}>CONTACT US</Text>
        <TextInput placeholder='Name' placeholderTextColor="#ccc" style={styles.input}/>
        <TextInput placeholder='Email' placeholderTextColor="#ccc" style={styles.input}/>
        <TextInput placeholder='Message' placeholderTextColor="#ccc" style={styles.textarea}/>
        <TouchableOpacity style={styles.button}>
            <Text style={styles.buttontext}>SEND</Text>
        </TouchableOpacity>
    </View>
  )}
const styles = StyleSheet.create({
    container:{
        backgroundColor:'#262323',
        padding:10,
        borderRadius:10,
        margin:20
    },
    title:{
        color:'#7b61ff',
        fontSize:32,
        textAlign:'center',
        marginBottom:20
    },
    input:{
        borderBottomWidth:1,
        borderBottomColor:'white',
        color:'#fff',
        marginBottom:20,
        paddingVertical:8
    },
    textarea:{
        borderBottomWidth:1,
        borderBottomColor:'white',
        color:'#fff',
        marginBottom:20,
        height:150,
        textAlignVertical:'top'
    },
    button:{
        borderWidth:1,
        borderColor:"white",
        padding:10,
        alignItems:'center',
        width: 120,
        alignSelf:'center',
        marginTop:30
    },
    buttontext:{
        color:'white',
        fontSize:20,
        fontWeight:'bold',
        padding:10,
    }
})