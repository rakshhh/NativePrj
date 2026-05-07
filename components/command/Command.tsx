import React, { useState } from 'react'
import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native'
import { Entypo } from '@expo/vector-icons'

const clients: any[] =[
    {
        id:'1',
        image: require('../../assets/person1.jpg'),
        title:'Integer id erat porta convallis tortor',
        para:'Donec laoreet eu purus eu viverra. Vestibulum sed convallis massa, eu aliquet massa. Suspendisse lacinia rutrum tincidunt. Integer id erat porta, convallis tortor a, ullamcorper magna.',
        name:'John Peter'
    },
    {
        id:'2',
        image: require('../../assets/person1.jpg'),
        title:'Integer id erat porta convallis tortor',
        para:'Donec laoreet eu purus eu viverra. Vestibulum sed convallis massa, eu aliquet massa. Suspendisse lacinia rutrum tincidunt. Integer id erat porta, convallis tortor a, ullamcorper magna.',
        name:'Mark paul'
    },
    {
        id:'3',
        image: require('../../assets/person1.jpg'),
        title:'Integer id erat porta convallis tortor',
        para:'Donec laoreet eu purus eu viverra. Vestibulum sed convallis massa, eu aliquet massa. Suspendisse lacinia rutrum tincidunt. Integer id erat porta, convallis tortor a, ullamcorper magna.',
        name:'Michael'
    }
]

export default function Commands() {

     const [index, setIndex] = useState<number>(0)

     const next = ()=>{
        setIndex(index === clients.length -1 ? 0 : index + 1);
     };

     const prev = ()=>{
        setIndex(index ===0 ? clients.length -1 : index -1)
     };

     const current = clients[index];

  return (
        <View style={styles.container}>
            <Text style={styles.title}>OUR CLIENT SAYS</Text>
            <View style={styles.body}>
                <TouchableOpacity style={styles.left} onPress={prev}>
                    <Text ><Entypo name="arrow-left" size={24} color="black" /></Text>
                </TouchableOpacity>

                <View style={styles.content}>
                    <Image style={styles.img} source={current.image}/>
                    <Text numberOfLines={2} style={styles.text}>{current.title}</Text>
                    <Text style={styles.para}>{current.para}</Text>
                
                
                    <View style={styles.footer}>
                        <Text style={styles.name}>{current.name}</Text>
                        <Text style={styles.client}>Client</Text>
                    </View>
                </View>
                <TouchableOpacity onPress={next} style={styles.right}>
                    <Text ><Entypo name="arrow-bold-right" size={24} color="black" /></Text>
                </TouchableOpacity>
            </View>
        </View>
    );
    }

const styles = StyleSheet.create({
    container:{
        marginTop:40,
        alignItems:'center'
    },
    title:{
        fontSize:32,
        marginBottom:55,
        fontWeight:'bold'
    },
    body:{
        width:'90%',
        alignItems:'center',
        marginVertical:30
    },
    content:{
        backgroundColor:'#dad1d1',
        paddingTop:90,
        padding:20,
        alignItems:'center',
        width:'75%',
    },
    img:{
        width: 150,
        height:150,
        borderRadius:100,
        position:'absolute',
        top:-60,
        resizeMode:'cover'
    },
    text:{
        fontSize:23,
        fontWeight:'bold',
        marginBottom:10,
        paddingVertical:20,
        textAlign:'center'
    },
    para:{
        color:'gray',
        textAlign:'center',
    },
    footer:{
        marginTop:20,
        alignItems:'center',
    },
    name:{
        color:'purple',
        fontWeight:'bold'
    },
    client:{
        color:'gray'
    },
    left:{
        position:'absolute',
        left:0,
        top:120,
        backgroundColor:'green',
        padding: 15,
    },
    right:{
        position:'absolute',
        right:0,
        top:120,
        backgroundColor:'green',
        padding: 15
    },
})